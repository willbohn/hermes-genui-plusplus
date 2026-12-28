"""Feed the same valid and damaged sources through the native and standalone board routes."""

import importlib
import io
import json
import zipfile
from hashlib import sha256
from pathlib import Path

import pytest
from conftest import ROOT, load_plugin_package
from fastapi import FastAPI
from fastapi.testclient import TestClient
from test_export_chrome import CDP, CHROME, wait_file, wait_js
from test_standalone_accessibility import native_bundle
from test_standalone_accessibility import renderer as renderer
from test_standalone_browser import run_responsive_probe
from test_standalone_navigation import policy_meta, restricted_policy

load_plugin_package()
reports = importlib.import_module("hermes_genui.core.dependency_report")
cases = json.loads((ROOT / "tests/fixtures/graphs.json").read_bytes())
GRAPH_WARNING = "**Incomplete report: saved fallback only. The original graph is not included.**"


@pytest.mark.parametrize("case", ["sankey", "closed"])
def test_native_portable_download(tmp_path: Path, monkeypatch: pytest.MonkeyPatch, case: str) -> None:
    """Bridge real route answers through the test SDK, then read the shipped plugin's browser download."""
    renderer = native_bundle()
    api = importlib.import_module("hermes_genui.dashboard.plugin_api")
    root = tmp_path / "blocks"
    monkeypatch.setattr(api.store, "default_root", lambda: root)
    monkeypatch.setattr(api.store, "profile_stores", lambda: [])
    last = "日" * 510 + " FINAL QUALIFICATION"
    if case == "closed":
        table = {"type": "table", "columns": ["Record", "Notes"],
                 "rows": [[str(i), "ok"] for i in range(1, 30)] + [["30", last]]}
        key = api.store.save([{"type": "section", "title": "Results", "collapsed": True,
                               "children": [table]}], root=root)
    else:
        key = reports.publish(root, cases[case])
    app = FastAPI()
    app.include_router(api.router)
    load = f"/blocks/{key}?portable=1"
    with TestClient(app) as http:
        board = http.get(load).json()
        download = f"/blocks/{key}/portable?version=1&ref={board['portable_ref']}"
        routes = {load: board, download: http.get(download).json()}
    script = (f'window.reportId="{key}";window.reportRequests=[];window.reportRoutes='
              + json.dumps(routes).replace("<", "\\u003c") + ";" + renderer)
    page = tmp_path / "probe.html"
    page.write_text('<!doctype html><meta charset="utf-8">' + policy_meta(restricted_policy(script))
                    + '<div id="hb-standalone-root"></div><output hidden id="probe-result">{}</output>'
                    + f'<script>{script}</script>', encoding="utf-8")

    def verify(cdp: CDP) -> None:
        cdp.call("Browser.setDownloadBehavior", behavior="allow", downloadPath=str(tmp_path))
        cdp.call("Emulation.setDeviceMetricsOverride", width=375, height=812, deviceScaleFactor=1, mobile=False)
        wait_js(cdp, "!!document.querySelector('.hb-export')")
        assert cdp.js("innerWidth === 375 && innerHeight === 812")
        if case == "closed":
            assert cdp.js("document.querySelector('.hb-section-toggle')?.ariaExpanded") == "false"
            assert not cdp.js("!!document.querySelector('.hb-section-body')")
        cdp.key("Tab", "Tab", 9)
        cdp.key("Tab", "Tab", 9)
        assert cdp.js("document.activeElement.matches('.hb-export')")
        cdp.key(" ", "Space", 32)
        wait_js(cdp, "document.activeElement.getAttribute('role') === 'menuitem'")
        cdp.key("End", "End", 35)
        assert "Portable report (.zip)" in cdp.js("document.activeElement.textContent")
        assert cdp.js("document.documentElement.scrollWidth <= innerWidth + 1")
        assert cdp.js("window.reportRequests") == [load]
        cdp.key(" ", "Space", 32)
        raw = wait_file(tmp_path, f"board-{key}-v1.zip")
        assert cdp.js("window.reportRequests") == [load, download]
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            assert archive.testzip() is None
            text = archive.read("report.md").decode()
            if case == "closed":
                assert archive.namelist() == ["report.md"] and f"| 30 | {last} |" in text
            else:
                assert "(assets/graph.svg)" in text and b"A to wash: 35 L" in archive.read("assets/graph.svg")
                assert json.loads(text.split("~~~json\n")[1].split("\n~~~")[0]) == cases[case]

    run_responsive_probe(str(CHROME), page, tmp_path, after_probe=verify)


@pytest.mark.parametrize("case", ["valid", "malformed", "unknown"])
def test_graph_routes(tmp_path: Path, monkeypatch: pytest.MonkeyPatch, case: str) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["valid"])
    board = root / f"{addr}.json"
    path = root.parent / "plusplus" / addr / "1.json"
    stored = json.loads(board.read_bytes())
    if case != "valid":
        # A well-bound but unsupported source, not just a bad checksum.
        record = json.loads(path.read_bytes())
        record["payload"]["graph"] = cases[case]
        record["sha256"] = sha256(json.dumps(record["payload"], sort_keys=True).encode()).hexdigest()
        stored["blocks"][0]["pp_source"] = "1:" + record["sha256"]
        path.write_text(json.dumps(record))
        board.write_text(json.dumps(stored))
    before = {p: p.read_bytes() for p in (board, path)}
    api = importlib.import_module("hermes_genui.dashboard.plugin_api")
    monkeypatch.setattr(api.store, "default_root", lambda: root)
    monkeypatch.setattr(api.store, "profile_stores", lambda: [])
    app = FastAPI()
    app.include_router(api.router)
    with TestClient(app) as http:
        url = f"/blocks/{addr}"
        native = http.get(url).json()
        standalone = http.get(url + "/page").text
        markdown = http.get(url + "/markdown").json()["markdown"]
        pinned = http.get(url + "/markdown?version=1").json()["markdown"]
    data = json.loads(standalone.split('id="hb-standalone-data" type="application/json">')[1].split('</script>')[0])
    assert native["stored"] == stored and native["blocks"] == data["blocks"] == stored["blocks"]
    # Even when the board can read the separate graph, neither Markdown file embeds it.
    assert pinned == markdown == "\n\n".join([GRAPH_WARNING, *cases["fallback"]])
    for response in (native, data):
        if case == "valid":
            assert response["pp_graph"] == cases[case]
        else:
            assert "pp_graph" not in response
            assert reports.read(root, addr, revision=1).warning
    assert all(p.read_bytes() == raw for p, raw in before.items())


def test_ambiguous_or_inline_source(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["valid"])
    board = root / f"{addr}.json"
    raw = board.read_bytes()
    api = importlib.import_module("hermes_genui.dashboard.plugin_api")
    monkeypatch.setattr(api.store, "default_root", lambda: root)
    monkeypatch.setattr(api.store, "profile_stores", lambda: [])
    app = FastAPI()
    app.include_router(api.router)
    with TestClient(app) as http:
        url = f"/blocks/{addr}"
        assert "pp_graph" not in http.get(url + "?version=1").json()
        board.write_bytes(b'{"blocks": [], ' + raw[1:])
        assert "pp_graph" not in http.get(url).json()
        board.write_text(json.dumps({**json.loads(raw), "pp_graph": cases["series"]}))
        assert "pp_graph" not in http.get(url).json()
        page = http.get(url + "/page")
        assert page.status_code == 200 and '"pp_graph":' not in page.text


@pytest.mark.parametrize("width,size,scheme", [(375, 28, "dark"), (1280, 14, "light")])
@pytest.mark.parametrize("case", ["impact", "sequence", "multiples", "gantt", "order", "violin", "sankey"])
def test_graph_board(renderer: str, tmp_path: Path, monkeypatch: pytest.MonkeyPatch,
                      width: int, size: int, scheme: str, case: str) -> None:
    fixture = json.loads((ROOT / "tests/fixtures/gantt.json").read_bytes()) if case == "gantt" else cases
    graph, expected = fixture[case], fixture[case + "Text"]
    if case == "gantt":
        monkeypatch.setenv("TZ", "Asia/Tokyo" if size == 14 else "Pacific/Honolulu")
    root = tmp_path / "blocks"
    api = importlib.import_module("hermes_genui.dashboard.plugin_api")
    for store in (reports.store, api.store):
        monkeypatch.setattr(store, "default_root", lambda: root)
        monkeypatch.setattr(store, "profile_stores", lambda: [])
    tool = importlib.import_module("hermes_genui.tools.show_blocks")
    result = tool.show_blocks({"blocks": [{"type": "graph", "graph": graph}]})
    assert 'id="' in result, result
    addr = result.split('id="')[1][:8]
    app = FastAPI()
    app.include_router(api.router)
    with TestClient(app) as http:
        url = f"/blocks/{addr}"
        native = http.get(url).json()
        page_html = http.get(url + "/page").text
        expected_markdown = "\n\n".join([GRAPH_WARNING, *expected])
        assert http.get(url + "/markdown").json()["markdown"] == expected_markdown
        assert http.get(url + "/markdown?version=1").json()["markdown"] == expected_markdown
    data = json.loads(page_html.split('id="hb-standalone-data" type="application/json">')[1].split('</script>')[0])
    assert native["pp_graph"] == data["pp_graph"] == graph
    assert native["blocks"] == data["blocks"]
    payload = data if renderer == (ROOT / "core/assets/standalone.js").read_text(encoding="utf-8") else native
    page = tmp_path / "probe.html"
    page.write_text(
        f'<!doctype html><html class="{scheme}"><meta charset="utf-8">' + policy_meta(restricted_policy(renderer))
        + f'<style>html {{color-scheme:{scheme}; --conversation-text-font-size:{size}px}}</style>'
        '<div id="hb-standalone-root"></div><output hidden id="probe-result">{}</output>'
        '<script type="application/json" id="hb-standalone-data">' + json.dumps(payload).replace("<", "\\u003c")
        + f'</script><script>{renderer}</script></html>', encoding="utf-8",
    )

    def verify(cdp: CDP) -> None:
        cdp.call("Emulation.setDeviceMetricsOverride", width=width, height=900, deviceScaleFactor=1, mobile=False)
        wait_js(cdp, "!!document.querySelector('.hb-blocks .hb-text')")
        lines = "[...document.querySelectorAll('.hb-blocks .hb-text')].map(el => el.innerText)"
        assert cdp.js(lines) == (expected if case == "sankey" else expected[:3])
        if case == "gantt":
            zone = "Asia/Tokyo" if size == 14 else "Pacific/Honolulu"
            assert cdp.js("Intl.DateTimeFormat().resolvedOptions().timeZone") == zone
            check_gantt(cdp, size)
        elif case == "violin":
            check_violin(cdp, size)
        elif case == "sequence":
            # Both clients indent Markdown lists and their individual items.
            cdp.js("""document.head.appendChild(document.createElement('style')).textContent =
              ':root[class] body #hb-standalone-root ol {padding-inline-start:18px}' +
              ':root[class] body #hb-standalone-root li {padding-inline-start:2px}'""")
            check_sequence(cdp, size)
        elif case == "order":
            check_order(cdp, size)
        elif case == "sankey":
            check_sankey(cdp, size)
        elif case == "multiples":
            check_multiples(cdp, size)
        else:
            check_impact(cdp, size)
        toggle = "document.querySelector('.hb-graph-toggle')"
        for _ in range(3):
            cdp.key("Tab", "Tab", 9)
            if cdp.js(f"document.activeElement === {toggle}"):
                break
        assert cdp.js(f"{toggle}.matches(':focus-visible') && {toggle}.ariaExpanded === 'false'")
        cdp.key(" ", "Space", 32)
        wait_js(cdp, f"{toggle}.ariaExpanded === 'true'")
        assert cdp.js(lines) == expected
        assert json.loads(cdp.js("document.querySelector('.hb-graph-data').textContent")) == graph
        assert cdp.js("document.documentElement.scrollWidth <= innerWidth + 1")
        tree = cdp.call("Accessibility.getFullAXTree")["nodes"]
        names = [node.get("name", {}).get("value") for node in tree if not node["ignored"]]
        assert "Full graph data" in names and all(line in names for line in expected)
        if case in ("sequence", "sankey"):
            check_mark_contrast(cdp, scheme)
        if case == "impact" and payload is native:
            check_board_return(cdp)

    run_responsive_probe(str(CHROME), page, tmp_path, after_probe=verify)


def check_board_return(cdp: CDP) -> None:
    # A chat pinned to its last message can move as the fixed board returns to the transcript.
    cdp.key(" ", "Space", 32)
    wait_js(cdp, "!document.querySelector('.hb-graph-data')")
    cdp.js("""(() => {
      const chat = document.querySelector('#hb-standalone-root');
      chat.dataset.slot = 'aui_thread-viewport';
      if (innerWidth > 400) chat.style.setProperty('--composer-measured-height', '140px');
      chat.style.cssText += ';height:400px;overflow:auto';
      const header = document.createElement('div');
      header.style.cssText = 'position:sticky;top:0;height:60px;margin-bottom:500px;z-index:2';
      chat.prepend(header);
      chat.appendChild(document.createElement('div')).style.height = '500px';
      window.expandButton = chat.querySelector('.hb-expand');
      expandButton.focus();
    })()""")
    cdp.key(" ", "Space", 32)
    wait_js(cdp, "document.activeElement.matches('.hb-overlay-close')")
    cdp.key("Tab", "Tab", 9)
    assert cdp.js("document.activeElement.matches('.hb-graph-toggle')")
    assert cdp.js("document.activeElement.getBoundingClientRect().bottom <= innerHeight - 140")
    cdp.key(" ", "Space", 32)
    wait_js(cdp, "!!document.querySelector('.hb-board-overlay .hb-graph-data')")
    # The thread follows new content unless it sees deliberate navigation on the scroll event.
    cdp.js("""(() => {
      const chat = document.querySelector('#hb-standalone-root');
      chat.scrollTop = 550;
      const observer = new MutationObserver(() => {
        if (!chat.querySelector('.hb-board-overlay')) {
          observer.disconnect();
          requestAnimationFrame(() => requestAnimationFrame(() => { chat.scrollTop = chat.scrollHeight; }));
        }
      });
      observer.observe(chat, { subtree: true, childList: true });
      chat.addEventListener('scroll', () => {
        if (!chat.hasAttribute('data-timeline-jumping')) chat.scrollTop = 550;
      });
    })()""")
    cdp.key("Escape", "Escape", 27)
    wait_js(cdp, "!document.querySelector('.hb-board-overlay') && document.activeElement === expandButton")
    cdp.js("""(() => {
      let frames = 6;
      function tick() { if (--frames) requestAnimationFrame(tick); else window.settled = true; }
      requestAnimationFrame(tick);
    })()""")
    wait_js(cdp, "window.settled")
    assert cdp.js("""(() => {
      const r = expandButton.getBoundingClientRect();
      return !expandButton.closest('[data-timeline-jumping]') &&
        expandButton.contains(document.elementFromPoint(r.left + r.width/2, r.top + r.height/2));
    })()""")


def check_mark_contrast(cdp: CDP, scheme: str) -> None:
    # Reproduce host colors, then paint each computed fill at its actual opacity over the chat surface.
    dark = scheme == "dark"
    cdp.js(f"""document.querySelector('.hb-blocks').style.cssText +=
      ';background:{'#06060a' if dark else '#f2f2f2'};color:{'#eee' if dark else '#171719'};'
      + '--hb-accent-ink:{'#9595fd' if dark else '#3131b0'}'""")
    ratios = cdp.js("""[...document.querySelectorAll('.hb-sequence rect, .hb-sankey path')].map(mark => {
      const ctx = document.createElement('canvas').getContext('2d');
      const luminance = () => {
        const rgb = [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255);
        const [r, g, b] = rgb.map(x => x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4);
        return .2126*r + .7152*g + .0722*b + .05;
      };
      ctx.fillStyle = getComputedStyle(mark.closest('.hb-blocks')).backgroundColor;
      ctx.fillRect(0, 0, 1, 1);
      const bg = luminance(), style = getComputedStyle(mark);
      ctx.fillStyle = style.fill;
      ctx.globalAlpha = Number(style.opacity) * Number(style.fillOpacity);
      ctx.fillRect(0, 0, 1, 1);
      const ratio = luminance() / bg;
      return Math.max(ratio, 1/ratio);
    })""")
    assert min(ratios) >= 3


def check_violin(cdp: CDP, size: int) -> None:
    assert cdp.js("getComputedStyle(document.querySelector('.hb-violin strong')).fontSize") == f"{size}px"
    assert cdp.js("[...document.querySelectorAll('.hb-violin strong')].map(el => el.innerText)") == [
        cases["violinText"][i] for i in (3, 6, 9, 11, 12)
    ]
    # A right-to-left host must not swap the axis endpoints while leaving the dots in place.
    cdp.js("document.documentElement.dir = 'rtl'")
    assert cdp.js("""[...document.querySelectorAll('.hb-violin-scale')].map(scale =>
      [...scale.children].sort((a,b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left)
        .map(el => el.textContent))""") == [["20 ms", "80 ms"]] * 4
    cdp.js("document.documentElement.dir = 'ltr'")
    # Recover the 20..80 ms readings from screen coordinates, including repeats and empty groups.
    rows = cdp.js("""[...document.querySelectorAll('.hb-violin section')].map(row => {
      const svg = row.querySelector('svg');
      if (!svg) return [[], []];
      const {left, width} = svg.getBoundingClientRect();
      const points = [...row.querySelectorAll('circle')].map(el => {
        const box = el.getBoundingClientRect(); return [20+60*(box.left+box.width/2-left)/width, box.top];
      });
      const shape = svg.querySelector('polygon');
      if (!shape) return [points, []];
      const box = shape.getBoundingClientRect();
      const heights = [...shape.points].map(p => Math.abs(p.matrixTransform(shape.getScreenCTM()).y
        - box.top - box.height/2));
      return [points, heights];
    })""")
    for i, ((points, heights), group) in enumerate(zip(rows, cases["violin"]["groups"], strict=True)):
        assert [p[0] for p in points] == pytest.approx(group["values"], abs=0.01)
        assert len(set(map(tuple, points))) == len(points)
        if i >= 2:
            assert not heights
            continue
        assert heights[:101] == pytest.approx(heights[:100:-1], abs=0.01)
        if i == 0:
            assert heights[50] > 2 * max(heights[0], heights[100])
        else:
            assert min(heights[0], heights[100]) > 2 * heights[50]


def check_sankey(cdp: CDP, size: int) -> None:
    assert cdp.js("getComputedStyle(document.querySelector('.hb-sankey')).fontSize") == f"{size}px"
    assert cdp.js("[...document.querySelectorAll('.hb-sankey strong')].map(n => n.textContent)") == [
        "tank", "A", "a", "wash", "cool",
    ]
    # Compare the two horizontal ends of each ribbon to the actual node columns and one shared scale.
    ribbons = cdp.js("""[...document.querySelectorAll('.hb-sankey svg')].flatMap(svg => {
      const id = (row, x) => [...row.children].find(node => {
        const r = node.getBoundingClientRect(); return r.left < x && x < r.right;
      })?.textContent;
      return [...svg.querySelectorAll('path')].map(path => {
        const at = length => path.getPointAtLength(length).matrixTransform(path.getScreenCTM());
        const start = at(0), end = at(path.getTotalLength()/2);
        const half = path.getTotalLength()/2;
        if (!(start.y < end.y && at(1).x > start.x && at(half+1).x < end.x)) return 'bad direction';
        // Find the point where the horizontal edge starts turning down (or back up).
        const span = (offset, origin) => {
          let lo = 0, hi = half;
          for (let i = 0; i < 20; i++) {
            const mid = (lo + hi)/2;
            if (Math.abs(at(offset + mid).y - origin.y) < .001) lo = mid; else hi = mid;
          }
          return at(offset + lo).x - origin.x;
        };
        const dx = span(0, start), back = span(half, end);
        return [id(svg.previousElementSibling, start.x + dx/2), id(svg.nextElementSibling, end.x + back/2),
                dx, back, end.y - start.y];
      });
    })""")
    assert [row[:2] for row in ribbons] == [["tank", "A"], ["tank", "a"], ["A", "wash"], ["A", "cool"], ["a", "cool"]]
    scale = ribbons[0][2] / 60
    assert scale > 0
    for (_, _, start, end, height), value in zip(ribbons, [60, 40, 35, 15, 50], strict=True):
        assert height > 0
        assert [start, end] == pytest.approx([scale * value, -scale * value], abs=.05)


def check_impact(cdp: CDP, size: int) -> None:
    assert cdp.js("!!document.querySelector('.hb-dependency')")
    assert cdp.js("[...document.querySelectorAll('.hb-job')].map(el => el.textContent)") == [
        "Build (b)Failed", "Test (t1)Downstream", "Test (t2)Downstream · Cycle", "Release (ship)Downstream",
        "Review (audit)Downstream · Cycle", "Docs (docs)No path from b",
    ]
    assert cdp.js("getComputedStyle(document.querySelector('.hb-job')).fontSize") == f"{size}px"
    assert cdp.js("""[...document.querySelectorAll('.hb-branch')].flatMap(row =>
      [...row.querySelectorAll('.hb-dependent')].map(target => {
        const source = row.querySelector('.hb-job');
        const arrow = target.querySelector('svg').getBoundingClientRect();
        const path = target.querySelector('path');
        const at = n => path.getPointAtLength(n).matrixTransform(path.getScreenCTM());
        const tip = at(path.getTotalLength() - Math.hypot(7, 7));
        const wing = at(path.getTotalLength());
        if (!(wing.x < tip.x && tip.x <= arrow.right && arrow.left <= wing.x)) return 'wrong arrow';
        const label = target.querySelector('span');
        if (source.getBoundingClientRect().right > arrow.left || arrow.right > label.getBoundingClientRect().left)
          return 'misplaced';
        return [source.querySelector('strong').textContent, label.textContent];
      }))""") == [["Build (b)", "Test (t1)"], ["Build (b)", "Test (t2)"], ["Test (t1)", "Release (ship)"],
                  ["Test (t2)", "Release (ship)"], ["Test (t2)", "Review (audit)"], ["Review (audit)", "Test (t2)"]]


def check_order(cdp: CDP, size: int) -> None:
    assert cdp.js("getComputedStyle(document.querySelector('.hb-state-diagram strong')).fontSize") == f"{size}px"
    assert cdp.js("[...document.querySelectorAll('.hb-state-diagram h4')].map(el => el.textContent)") == [
        "Review (check) · Initial", "Approved (ready)", "Shipped (sent) · Terminal", "Cancelled (void) · Terminal",
    ]
    # Read labelled arrows, not the source payload or the disclosure.
    assert cdp.js("""[...document.querySelectorAll('.hb-state-diagram section')].flatMap(row =>
      [...row.querySelectorAll('li')].map(edge => {
        const condition = edge.querySelector('span');
        const target = edge.querySelector('b');
        const arrow = edge.querySelector('svg').getBoundingClientRect();
        if (!(condition.getBoundingClientRect().right <= arrow.left && arrow.width > 0 &&
              arrow.right <= target.getBoundingClientRect().left)) return 'misplaced';
        const path = edge.querySelector('path');
        const at = n => path.getPointAtLength(n).matrixTransform(path.getScreenCTM());
        if (at(path.getTotalLength()).x >= at(path.getTotalLength() - Math.hypot(7, 7)).x) return 'reversed';
        return [row.querySelector('h4').textContent, condition.textContent, target.textContent];
      }))""") == [
        ["Review (check) · Initial", "Evidence pending", "Stay in Review (check)"],
        ["Review (check) · Initial", "Checks passed", "Go to Approved (ready)"],
        ["Review (check) · Initial", "Rejected", "Go to Cancelled (void)"],
        ["Approved (ready)", "Address changed", "Go to Review (check)"],
        ["Approved (ready)", "Quantity changed", "Go to Review (check)"],
        ["Approved (ready)", "Carrier collected", "Go to Shipped (sent)"],
    ]


def check_gantt(cdp: CDP, size: int) -> None:
    # 14 civil days, not elapsed hours. The spring clock change falls in the last two days.
    assert cdp.js("getComputedStyle(document.querySelector('.hb-gantt')).fontSize") == f"{size}px"
    assert cdp.js("document.querySelector('.hb-gantt').innerText.includes('America/New_York')")
    assert cdp.js("[...document.querySelectorAll('.hb-gantt-row strong')].map(el => el.textContent)") == [
        "Trial (a)", "Trial (b)", "Inspection (check)", "Calibration (c)", "Weekend run (d)", "Sign-off (done)",
    ]
    assert cdp.js("[...document.querySelectorAll('.hb-gantt-row')].map(el => el.innerText.split('\\n').slice(1))") == [
        ["2028-02-28 to 2028-03-01", "Overlaps: b"], ["2028-02-29 to 2028-03-02", "Overlaps: a"],
        ["Milestone · 2028-03-01"], ["2028-03-02 to 2028-03-03", "No overlaps"],
        ["2028-03-11 to 2028-03-13", "No overlaps"], ["Milestone · 2028-03-13"],
    ]
    marks = cdp.js("""[...document.querySelectorAll('.hb-gantt-track')].map(track => {
      const axis = track.getBoundingClientRect(), mark = track.firstElementChild;
      const { left, right, width, height } = mark.getBoundingClientRect();
      if (!width || !height || !mark.checkVisibility()) return null;
      const day = x => (x - axis.left) * 14 / axis.width;
      return mark.classList.contains('hb-gantt-milestone') ? [day((left+right)/2)] : [day(left), day(right)];
    })""")
    assert len(marks) == 6
    for mark, days in zip(marks, [[0, 2], [1, 3], [2], [3, 4], [12, 14], [14]], strict=True):
        assert mark == pytest.approx(days, abs=0.01)


def check_sequence(cdp: CDP, size: int) -> None:
    # Measure the actual shaft and arrowhead against actor columns, not data attributes.
    assert cdp.js("[...document.querySelectorAll('.hb-actors strong')].map(el => el.textContent)") == [
        "Client (ui)", "API (A)", "API (a)",
    ]
    assert cdp.js("getComputedStyle(document.querySelector('.hb-actors strong')).fontSize") == f"{size}px"
    assert cdp.js("""[...document.querySelectorAll('.hb-sequence li')].map(row => {
      const centers = [...document.querySelectorAll('.hb-actors strong')].map(el => {
        const rect = el.getBoundingClientRect(); return rect.left + rect.width/2;
      });
      const lane = x => centers.findIndex(c => Math.abs(c-x) < 1);
      const shaft = row.querySelector('line');
      const point = n => shaft.getPointAtLength(n).matrixTransform(shaft.getScreenCTM());
      const from = point(0), to = point(shaft.getTotalLength());
      const head = row.querySelector('path').getBoundingClientRect();
      const tip = from.x < to.x ? head.right : head.left;
      if (!head.width || Math.abs(to.x-tip) > 1 || !(head.top < to.y && head.bottom > to.y)) return 'bad tip';
      return [lane(from.x), lane(to.x), row.querySelector('span').textContent];
    })""") == [[a, b, line] for (a, b), line in zip(
        [(0, 1), (1, 2), (1, 2), (2, 1), (2, 1), (1, 0)], cases["sequenceText"][6:], strict=True,
    )]


def check_multiples(cdp: CDP, size: int) -> None:
    panels = "[...document.querySelectorAll('.hb-multiple')]"
    assert cdp.js(f"{panels}.map(p => p.querySelector('strong').textContent)") == [
        "web · 4/4 readings", "api · 2/4 readings · Warning: missing readings",
    ]
    assert cdp.js(f"getComputedStyle({panels}[0]).fontSize") == f"{size}px"
    assert cdp.js(f"{panels}.map(p => p.querySelector('.hb-range').textContent)") == ["0 to 60 ms"] * 2
    assert cdp.js(f"{panels}.map(p => [...p.querySelectorAll('li')].map(el => el.textContent))") == [
        ["before: 10 ms", "one: 15 ms", "two: 20 ms", "after: 30 ms"],
        ["before: 0 ms", "one: missing", "two: missing", "after: 60 ms"],
    ]
    # Compare physical plot coordinates, not the input attributes or a screenshot.
    plots = cdp.js(panels + """.map(p => {
      const svg = p.querySelector('svg');
      const {width, height, left, bottom} = svg.getBoundingClientRect();
      const dots = [...svg.querySelectorAll('circle')].map(dot => {
        const box = dot.getBoundingClientRect();
        return [(box.left + box.right) / 2 - left, bottom - (box.top + box.bottom) / 2];
      });
      return {width, height, left, bottom, dots, segments: svg.querySelectorAll('line').length};
    })""")
    web, api = plots
    assert web["width"] > 100 and abs(web["width"] - api["width"]) < 1
    assert web["height"] == api["height"] > 0
    if abs(web["left"] - api["left"]) >= 1:
        assert web["bottom"] == api["bottom"]
    assert web["segments"] == 3 and api["segments"] == 0
    for panel, values in zip(plots, ([10, 15, 20, 30], [0, None, None, 60]), strict=True):
        expected = [(panel["width"] * (i + .5) / 4, panel["height"] * value / 60)
                    for i, value in enumerate(values) if value is not None]
        for point, position in zip(panel["dots"], expected, strict=True):
            assert point == pytest.approx(position, abs=.1)


def test_graph_text_in_both_renderers(renderer: str, tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["valid"])
    blocks = reports.store.load(addr, root)["blocks"]
    page = tmp_path / "probe.html"
    page.write_text(
        '<!doctype html><meta charset="utf-8">' + policy_meta(restricted_policy(renderer))
        + '<div id="hb-standalone-root"></div><output hidden id="probe-result">{}</output>'
        '<script type="application/json" id="hb-standalone-data">' + json.dumps(blocks).replace("<", "\\u003c")
        + f'</script><script>{renderer}</script>', encoding="utf-8",
    )

    def verify(cdp: CDP) -> None:
        wait_js(cdp, "!!document.querySelector('.hb-blocks .hb-text')")
        lines = cdp.js("[...document.querySelectorAll('.hb-blocks .hb-text')].map(el => el.innerText)")
        assert lines == cases["fallback"]

    run_responsive_probe(str(CHROME), page, tmp_path, after_probe=verify)

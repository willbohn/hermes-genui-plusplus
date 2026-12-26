"""Opt-in offline measurements. Future graph examples are fixed specimens, not new source kinds."""

import importlib
import io
import json
import os
import re
from pathlib import Path
from typing import TYPE_CHECKING

import pytest
from conftest import ROOT, load_plugin_package
from test_export_chrome import CHROME
from test_standalone_accessibility import renderer as renderer

if TYPE_CHECKING:
    from playwright.sync_api import Page

load_plugin_package()
reports = importlib.import_module("hermes_genui.core.dependency_report")
visual = importlib.import_module("hermes_genui.core.graph_visual")
CASES = json.loads((ROOT / "tests/fixtures/graphs.json").read_bytes())

# Compare the default export with the rejected diagram on the same four jobs.
LOOPS = {
    "isolated": ([["t1", "t1"]], ["n2", "n2"], "  n2 --> n2"),
    "connected": (
        [["b", "b"], ["b", "t1"], ["b", "t2"], ["b", "end"]],
        ["n1", "n1", "n1", "n2", "n1", "n3", "n1", "n4"],
        "  n1 --> n1\n  n1 --> n2\n  n1 --> n3\n  n1 --> n4",
    ),
}

# Labels and marks share a 320 px drawing. These are hand-drawn format controls, not layout engines.
SAMPLES = {
    "sequence": (
        ["A to B: 1 call", "A to B: 2 retry", "B to A: 3 reply"],
        "M188 18h96l-8 -5m8 5l-8 5M188 52h96l-8 -5m8 5l-8 5M284 86h-96l8 -5m-8 5l8 5",
        "sequenceDiagram\nA->>B: 1 call\nA->>B: 2 retry\nB-->>A: 3 reply",
    ),
    "gantt": (
        ["UTC Feb 2028", "A [28, Mar 1)", "B [29, Mar 1)", "Ship Mar 1"],
        "M164 52h120M224 86h60M284 114l6 6 -6 6 -6 -6Z",
        None,
    ),
    "state": (
        ["Review to Hold: no", "Hold to Review: fix"],
        "M218 18h70l-8 -5m8 5l-8 5M288 52h-70l8 -5m-8 5l8 5M292 18v34M214 52V18",
        "stateDiagram-v2\nReview --> Hold: no\nHold --> Review: fix",
    ),
    "bands": (
        ["95% CI (ms)", "1: 4 [2,6]", "2: missing", "3: 5 [3,7]"],
        "M200 52h80m-40 -5v10M220 120h80m-40 -5v10",
        None,
    ),
    "multiples": (
        ["Both 0 to 10 ms", "A: 2, 8", "B: 4, 4"],
        "M180 60l100 -18M180 89h100",
        None,
    ),
    "violin": (
        ["Raw ms, n=3 each", "A: 1, 5, 9", "B: 4, 5, 6"],
        "M176 48v8M232 48v8M288 48v8M218 82v8M232 82v8M246 82v8",
        None,
    ),
    "sankey": (
        ["In: 10 kg", "To B: 7 kg", "Unmatched: 3 kg"],
        "M180 18H230L290 52v14l-60 -34h-50ZM180 32h50l60 54v6l-60 -54h-50Z",
        None,
    ),
}


def specimen(labels: list[str], marks: str) -> bytes:
    # Only the constants above enter this test document.
    text = ''.join(f'<text x="12" y="{24 + i * 34}">{s}</text>' for i, s in enumerate(labels))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="320" height="148" font-size="16" '
            f'font-family="monospace" fill="#142c43"><rect width="320" height="148" fill="white"/>'
            f'{text}<path d="{marks}" fill="none" stroke="#142c43" stroke-width="2"/></svg>').encode()


def check_labels(page: "Page", expected: list[str]) -> float:
    labels = page.locator("#sample svg text").filter(has_text=re.compile(r"\S"))
    size = labels.evaluate_all("""ns => Math.min(...ns.map(n =>
        parseFloat(getComputedStyle(n).fontSize) * n.getScreenCTM().a))""")
    print(f"{size:.2f}px", end=" ")
    assert sorted(labels.all_text_contents()) == sorted(expected)
    assert labels.evaluate_all("""nodes => {
        const boxes = nodes.map(n => n.getBoundingClientRect());
        const svg = nodes[0].ownerSVGElement.getBoundingClientRect();
        return svg.width <= 320.1 && nodes.every((n, i) => {
            const b = boxes[i];
            return b.width > 0 && b.height > 0 && b.left >= svg.left && b.right <= svg.right &&
                b.top >= svg.top && b.bottom <= svg.bottom &&
                n.checkVisibility() &&
                boxes.slice(i+1).every(c => c.top >= b.bottom || c.bottom <= b.top ||
                    c.left >= b.right || c.right <= b.left);
        });
    }""")
    return size


def measure(page: "Page", case: str, tmp_path: Path, renderer: str) -> None:
    from PIL import Image

    report = chosen = None
    if case not in SAMPLES:
        root = tmp_path / "blocks"
        graph = CASES["valid"] if case in LOOPS else CASES[case]
        if case in LOOPS:
            graph = {**graph, "nodes": [*graph["nodes"], {"id": "end", "label": "%% click"}], "edges": LOOPS[case][0]}
        report = reports.read(root, reports.publish(root, graph), revision=1)
        blocks = report.source.blocks
        chosen = visual.select(report)
        key = ["n1 = Job b: Build", "n2 = Job t1: Test", "n3 = Job t2: Test"]
        if case == "valid":
            assert chosen.format == "mermaid"
            diagram = chosen.data.decode()
            svg = visual.select(report, mermaid=False).data
            labels = [*key, "n1", "n2", "n1", "n3", "n3", "n1"]
        else:
            assert chosen.format == "svg" and not chosen.warning
            svg = chosen.data
            if case in LOOPS:
                diagram = "flowchart TD\n  n1\n  n2\n  n3\n  n4\n" + LOOPS[case][2]
                labels = [*key, "n4 = Job end: %% click", *LOOPS[case][1]]
            else:
                diagram = None
                labels = ["2028-02-29T23:59:59Z", "0 ms", "2028-03-01T00:00:00Z", "missing (ms)"]
    else:
        labels, marks, diagram = SAMPLES[case]
        blocks = [{"type": "text", "text": s} for s in labels]
        svg = specimen(labels, marks)

    # Only synthetic blocks, fixed specimens and the local strict renderer enter this offline page.
    page.set_content('<!doctype html><div id="sample" style="width:320px"></div><div id="hb-standalone-root"></div>'
                     '<script id="hb-standalone-data" type="application/json">' + json.dumps(blocks) + '</script>')
    page.add_script_tag(content=renderer)
    lines = page.locator(".hb-blocks .hb-text")
    lines.first.wait_for(timeout=5000)
    assert lines.all_inner_texts() == [b["text"] for b in blocks]
    assert lines.evaluate_all("els => els.every(e => e.scrollWidth <= e.clientWidth + 1)")
    if diagram:
        page.add_script_tag(path=os.environ["VISUAL_MERMAID_JS"])
        page.evaluate("""async code => {
            mermaid.initialize({startOnLoad:false, securityLevel:'strict', htmlLabels:false});
            document.querySelector('#sample').innerHTML = (await mermaid.render('control', code)).svg;
        }""", diagram)
        expected = {"valid": ["n1", "n2", "n3"], "state": ["Review", "Hold", "no", "fix"],
                    "sequence": ["A", "B", "A", "B", "1 call", "2 retry", "3 reply"]}
        size = check_labels(page, ["n1", "n2", "n3", "n4"] if case in LOOPS else expected[case])
        if case == "sequence" or case in LOOPS:
            assert size < 13  # Reject this default layout at phone width.
        else:
            assert size >= 13
        if case == "valid":
            assert page.locator("#sample .flowchart-link[marker-end]").count() == 3
    page.locator("#sample").evaluate("(el, xml) => el.innerHTML = xml", svg.decode())
    assert check_labels(page, labels) >= 16
    with Image.open(io.BytesIO(page.locator("#sample svg").screenshot())) as shot:
        pixels = shot.convert("RGB")
    assert pixels.width == 320 and min(pixels.getchannel("R").tobytes()) < 40

    def encode(source: bytes, codec: str) -> bytes:
        assert source == svg
        buf = io.BytesIO()
        pixels.save(buf, format=codec, lossless=True, method=6, compress_level=9)
        with Image.open(buf) as decoded:
            assert decoded.format == codec.upper() and decoded.size == pixels.size
            assert decoded.convert("RGB").tobytes() == pixels.tobytes()
        return buf.getvalue()

    webp, png = encode(svg, "webp"), encode(svg, "png")
    if case not in SAMPLES:
        assert report and chosen
        raster = visual.select(report, mermaid=False, svg=False, encode=encode)
        assert raster.format == "webp" and raster.data == webp and raster.text == chosen.text
        last = visual.select(report, mermaid=False, svg=False,
                             encode=lambda raw, fmt: encode(raw, fmt) if fmt == "png" else None)
        assert last.format == "png" and last.data == png and last.warning and last.text == chosen.text
    print(case, len(labels), len((diagram or "").encode()), len(svg), len(webp), len(png))


@pytest.mark.skipif(not os.getenv("VISUAL_MERMAID_JS"), reason="opt-in offline codec and diagram check")
def test_formats(renderer: str, tmp_path: Path) -> None:
    from playwright.sync_api import sync_playwright

    assert CHROME
    with sync_playwright() as runtime:
        browser = runtime.chromium.launch(executable_path=CHROME)
        requests: list[str] = []
        for case in ("valid", "series", *LOOPS, *SAMPLES):
            page = browser.new_page(offline=True, viewport={"width": 375, "height": 812})
            page.on("request", lambda request: requests.append(request.url))
            measure(page, case, tmp_path, renderer)
            page.close()
        browser.close()
        assert requests == []

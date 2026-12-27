"""Move only the exported directory. The saved graph and the reader are both optional afterwards."""

import importlib
import json
import os
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import pytest
from conftest import ROOT, load_plugin_package

load_plugin_package()
reports = importlib.import_module("hermes_genui.core.dependency_report")
portable = importlib.import_module("hermes_genui.core.portable")
fixtures = ROOT / "tests/fixtures"
cases = json.loads((fixtures / "graphs.json").read_bytes())


def command(root: Path, key: str, dest: Path, *options: str) -> subprocess.CompletedProcess[str]:
    args = [sys.executable, "-B", "-m", f"{ROOT.name}.core.portable", str(root), key, str(dest), *options]
    return subprocess.run(args, cwd=ROOT.parent, text=True, capture_output=True, timeout=20)


def test_move_without_mermaid(tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    key = reports.publish(root, cases["valid"])
    dest = tmp_path / "export"
    run = command(root, key, dest, "--no-mermaid")
    assert run.returncode == 0, run.stderr
    moved = dest.rename(tmp_path / "Moved #1 京都")
    text = (moved / "report.md").read_text(encoding="utf-8")
    assert "~~~mermaid" not in text and "![Job dependencies](assets/graph.svg)" in text
    assert "blocked" in text and "n3 = Job t2: Test" in text
    assert all(line in text for line in cases["fallback"])
    assert json.loads(text.split("~~~json\n")[1].split("\n~~~")[0]) == cases["valid"]
    # Only the writer's generated SVG from our synthetic fixtures goes through the XML parser.
    svg = ET.parse(moved / "assets/graph.svg")
    assert [e.text for e in svg.findall("{*}text")][-6:] == ["n1", "n2", "n1", "n3", "n3", "n1"]
    assert str(tmp_path) not in text and "pp_source" not in text
    second = tmp_path / "diagram"
    assert command(root, key, second).returncode == 0
    diagram = (second / "report.md").read_text(encoding="utf-8")
    assert "~~~mermaid\nflowchart TD" in diagram and "n3 --> n1" in diagram
    assert diagram.index("t2 must finish before b") < diagram.index("~~~mermaid")
    assert "Mermaid" in diagram and "![" not in diagram


note = "detail " * 80 + "FINAL QUALIFICATION"
table = {"type": "table", "columns": ["Record", "Note"],
         "rows": [[f"row-{i}", "ok"] for i in range(1, 30)] + [["row-30", note]]}


def test_reviewed_report(tmp_path: Path) -> None:
    root, dest = tmp_path / "blocks", tmp_path / "out"
    graph = {"schema": 1, "kind": "dependency", "edges": [["build", "test"], ["build", "docs"]]}
    blocks = [{"type": "text", "text": "Hold release. Timing unknown."},
              {"type": "checklist", "items": ["Inspect logs"]}, {"type": "text", "text": "Old note"}, table]
    key = reports.publish(root, graph, blocks, reviewed_note="Caveat: Logs missing.")
    assert not portable.export(root, key, dest)
    text = (dest / "report.md").read_text(encoding="utf-8")
    assert "Caveat: Logs missing." in text and "Old note" not in text and "Inspect logs" in text
    assert "Hold release. Timing unknown." in text and "n1 -> n3" in text
    assert f"| row-30 | {note} |" in text and "pp_source" not in text
    assert "(assets/graph.svg)" in text and (dest / "assets/graph.svg").is_file()
    assert "~~~mermaid" in text


def test_closed_tables_and_literal_content(tmp_path: Path) -> None:
    root, dest = tmp_path / "blocks", tmp_path / "out"
    mixed = json.loads((fixtures / "table.corpus.json").read_bytes())[0]["block"]
    unusual = "~~~\n~~~mermaid\nflowchart LR\n~~~\n![photo](https://example.invalid/x)\n<img src=x>"
    blocks = [{"type": "text", "text": unusual}, {"type": "section", "title": "All records", "collapsed": True,
              "children": [table, mixed, {"type": "table", "columns": ["A"], "rows": [[0], [None], [unusual]]}]}]
    key = reports.store.save(blocks, root=root)
    assert not portable.export(root, key, dest)
    text = (dest / "report.md").read_text(encoding="utf-8")
    assert f"| row-30 | {note} |" in text and "$3,000" in text
    assert json.loads(text.split("~~~json\n")[1].split("\n~~~")[0]) == blocks
    assert not (dest / "assets").exists()


def test_no_unverified_graph_or_silent_partial(tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    key = reports.publish(root, cases["valid"])
    (tmp_path / "plusplus" / key / "1.json").unlink()
    for address in (key, reports.store.save([{**table, "incomplete": True}], root=root),
                    reports.store.save([{"type": "image", "url": "https://example.invalid/x"}], root=root)):
        dest = tmp_path / address
        result = command(root, address, dest)
        assert result.returncode == 2 and "Degraded export" in result.stderr
        text = (dest / "report.md").read_text(encoding="utf-8")
        assert "Degraded export" in text and "![" not in text and "pp_source" not in text
        if address == key:
            assert "original" in text.lower() and "t2 must finish before b" in text
    assert command(root, "ffffffff", tmp_path / "missing").returncode == 1
    assert not (tmp_path / "missing").exists()


def test_write_failure(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root, dest = tmp_path / "blocks", tmp_path / "out"
    key = reports.publish(root, cases["series"])
    link = Path.hardlink_to

    def fail(path: Path, target: str) -> None:
        if path.suffix == ".svg":
            raise OSError("private error")
        link(path, target)

    monkeypatch.setattr(Path, "hardlink_to", fail)
    warnings = portable.export(root, key, dest)
    text = (dest / "report.md").read_text(encoding="utf-8")
    assert warnings and "Degraded export" in text and "private" not in text and "![" not in text
    assert "0 ms" in text and "missing (ms)" in text
    with pytest.raises(FileExistsError):
        portable.export(root, key, dest)
    assert (dest / "report.md").read_text(encoding="utf-8") == text

    def full(path: Path, target: str) -> None:
        if path.suffix == ".md":
            raise OSError("disk full")
        link(path, target)

    monkeypatch.setattr(Path, "hardlink_to", full)
    with pytest.raises(OSError):
        portable.export(root, key, tmp_path / "failed")
    assert not (tmp_path / "failed").exists()


def test_structured_precision_and_missing_data(tmp_path: Path) -> None:
    root, dest = tmp_path / "blocks", tmp_path / "out"
    blocks = [{"type": "table", "columns": [{"id": "v", "label": "Seconds", "kind": "number"}],
               "rows": [{"v": 1.2345678901234567}, {"v": 0}, {"v": None}]}]
    key = reports.store.save(blocks, root=root)
    assert not portable.export(root, key, dest)
    text = (dest / "report.md").read_text(encoding="utf-8")
    assert "| 1.2345678901234567 |\n| 0 |\n| null |" in text


@pytest.mark.parametrize(("case", "marks"), [
    ("impact", {"path": 6}), ("sequence", {"path": 6}), ("order", {"path": 6}),
    ("multiples", {"circle": 6}), ("sankey", {"polygon": 5}), ("violin", {"circle": 39, "polygon": 2}),
    ("gantt", {"polygon": 2}), ("uncertainty", {"circle": 4, "line": 3}),
])
def test_local_graphs(tmp_path: Path, case: str, marks: dict[str, int]) -> None:
    data = cases
    if case in ("gantt", "uncertainty"):
        data = json.loads((fixtures / f"{case}.json").read_bytes())
    graph = data["valid" if case == "uncertainty" else case]
    lines = data["fallback" if case == "uncertainty" else case + "Text"]
    root, dest = tmp_path / "blocks", tmp_path / "out"
    key = reports.publish(root, graph)
    assert not portable.export(root, key, dest)
    text = (dest / "report.md").read_text(encoding="utf-8")
    assert all(line in text for line in lines)
    assert json.loads(text.split("~~~json\n")[1].split("\n~~~")[0]) == graph
    assert "(assets/graph.svg)" in text and "blocked" in text
    image = ET.parse(dest / "assets/graph.svg")
    for tag, count in marks.items():
        assert len(image.findall("{*}" + tag)) == count
    labels = [el.text for el in image.findall("{*}text")]
    if case == "sankey":
        assert "A to wash: 35 L" in labels and "a to cool: 50 L" in labels
    if case == "sequence":
        assert labels.index("response to again: Found") < labels.index("response to first: Busy")
    if case == "order":
        assert "Address changed" in labels and "Quantity changed" in labels
    if case == "multiples":
        assert labels.count("missing") == 2


def test_unmeasured_labels(tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    graph = {**cases["sequence"], "actors": [{"id": "ui", "label": "京都"}, *cases["sequence"]["actors"][1:]]}
    key = reports.publish(root, graph)
    dest = tmp_path / "out"
    assert portable.export(root, key, dest)
    text = (dest / "report.md").read_text(encoding="utf-8")
    assert "Degraded export" in text and "京都" in text and "![" not in text


def test_relocated_reader(tmp_path: Path) -> None:
    bundle = os.environ.get("REPORT_MERMAID_JS")
    if not bundle:
        pytest.skip("Set REPORT_MERMAID_JS for the offline reader check")
    from playwright.sync_api import sync_playwright

    root = tmp_path / "blocks"
    unusual = "~~~\n~~~mermaid\nflowchart LR\n~~~\n![photo](https://example.invalid/x)\n<img src=x>"
    blocks = [{"type": "text", "text": "Logs missing."}, {"type": "checklist", "items": ["Wait"]},
              {"type": "text", "text": unusual}, table]
    key = reports.publish(root, {"schema": 1, "kind": "dependency", "edges": [["a", "b"]]}, blocks)
    dest = tmp_path / "out"
    assert not portable.export(root, key, dest)
    moved = dest.rename(tmp_path / "moved #2 京都")
    # Don't let Pandoc's HTML pretty-printer insert newlines into the DOM text being compared.
    html = subprocess.run(["pandoc", "-f", "gfm", "-t", "html5", "--wrap=none", "--syntax-highlighting=none",
                           "report.md"],
                          cwd=moved, check=True, capture_output=True, timeout=10).stdout
    image = moved / "assets/graph.svg"
    page_file = moved / "index.html"
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page(offline=True, service_workers="block")
        requests: list[str] = []
        page.on("request", lambda request: requests.append(request.url))
        for mode in ("normal", "blocked", "missing"):
            csp = b"<meta http-equiv=Content-Security-Policy content=\"img-src 'none'\">" if mode == "blocked" else b""
            page_file.write_bytes(b'<meta charset="utf-8">' + csp + html)
            if mode == "missing":
                image.unlink()
            page.goto(page_file.as_uri())
            assert page.locator("img").count() == 1
            assert page.locator("img").evaluate("el => el.naturalWidth > 0") == (mode == "normal")
            assert page.locator("a, script, iframe").count() == 0
            assert page.locator("pre.mermaid").count() == 1
            assert "Logs missing." in page.inner_text("body") and "n1 -> n2" in page.inner_text("body")
            assert page.locator("tbody tr").count() == 30
            assert page.locator("tbody tr:last-child td:last-child").text_content() == note
            assert json.loads(page.inner_text("pre.json"))["blocks"] == blocks
        page.add_script_tag(path=bundle)
        page.evaluate("mermaid.initialize({startOnLoad: false, securityLevel: 'strict', htmlLabels: false})")
        page.evaluate("mermaid.run({querySelector: 'pre.mermaid code'})")
        assert page.locator("svg .flowchart-link").count() == 1
        assert set(requests) == {page_file.as_uri(), image.as_uri()}
        browser.close()

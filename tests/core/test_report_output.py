"""Output contract for the original dependency graph, not its legacy preview."""

import csv
import importlib
import io
import json
import os
import shutil
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path

import pytest

from conftest import load_plugin_package

load_plugin_package()
output = importlib.import_module("hermes_genui.core.report_output")
reports = importlib.import_module("hermes_genui.core.dependency_report")
LABEL = '<b title="x">京都  市 &amp;</b> | ![sample](https://example.invalid/a) `code`'
OTHER = 'Test"]\n~~~~\n```\n%% comment\nA --> B\r\n\t\\end\u202e'
EDGES = [[LABEL, OTHER], [OTHER, LABEL], [LABEL, LABEL]]
FINDING = "Waiting on <build>. " + "detail " * 80 + "FINAL CAVEAT"


@pytest.fixture
def saved(tmp_path: Path) -> reports.Report:
    blocks = [
        {"type": "text", "text": FINDING},
        {"type": "checklist", "items": ["Review"]},
        {"type": "text", "text": "Separate note"},
        {"type": "table", "columns": ["Name"], "rows": [["Test"]]},
    ]
    root = tmp_path / "blocks"
    address = reports.publish(root, {"schema": 1, "kind": "dependency", "edges": EDGES}, blocks)
    return reports.read(root, address, revision=1)


def test_literal_text_and_markdown(saved: reports.Report) -> None:
    result = output.dependency_appendix(saved)
    assert result.text.splitlines() == [
        f'Finding: "{FINDING}"', f'n1: {json.dumps(LABEL, ensure_ascii=False)}',
        f'n2: {json.dumps(OTHER)}', 'n1 -> n2', 'n2 -> n1', 'n1 -> n1',
    ]
    assert f"\n~~~text\n{result.text}\n~~~\n" in result.markdown
    assert saved.source.graph["edges"] == EDGES
    with pytest.raises(ValueError, match="original"):
        output.dependency_appendix(reports.Report(saved.board, None, "missing"))


def test_only_generated_ids_in_mermaid(saved: reports.Report) -> None:
    result = output.dependency_appendix(saved)
    assert result.mermaid == "flowchart LR\n  n1 --> n2\n  n2 --> n1\n  n1 --> n1"
    assert result.markdown.count("~~~mermaid\n") == 1
    assert f"\n~~~mermaid\n{result.mermaid}\n~~~\n" in result.markdown


def test_csv_quotes_and_guards_each_field(saved: reports.Report) -> None:
    result = output.dependency_appendix(saved)
    assert list(csv.reader(io.StringIO(result.csv, newline=""))) == [["From", "To"], *EDGES]
    risks = ["=2", "+3", "-42", "@name", "\tstart", "\rline", "\nline", " \ufeff=2", "\u200b-1", "＝4", "'word"]
    data = output.report_csv([risks, ['a,"b"\r\nc', "京都", "0", "", "a;=b"]])
    assert data.endswith("\r\n")
    assert list(csv.reader(io.StringIO(data, newline=""), strict=True)) == [
        ["'" + value for value in risks], ['a,"b"\r\nc', "京都", "0", "", "a;=b"],
    ]


def test_local_svg_only_contains_fixed_shapes_and_text(saved: reports.Report) -> None:
    result = output.dependency_appendix(saved)
    assert result.markdown.endswith("![Directed edges and node key](dependencies.svg)\n")
    svg = ET.fromstring(result.svg)
    ns = "{http://www.w3.org/2000/svg}"
    assert svg.tag == ns + "svg" and set(svg.attrib) == {
        "width", "height", "viewBox", "{http://www.w3.org/XML/1998/namespace}space",
    }
    assert all(e.tag == ns + "text" and not len(e) and set(e.attrib) == {"x", "y"} for e in svg)
    assert svg.get("{http://www.w3.org/XML/1998/namespace}space") == "preserve"
    assert [e.text for e in svg] == result.text.splitlines()[1:]
    assert b"<!" not in result.svg and b"<?" not in result.svg


def test_large_graph_omits_visuals_not_data(saved: reports.Report) -> None:
    for edges in ([["one", "x" * 1024]], [["one", "two"]] * 501):
        saved.source.graph["edges"] = edges
        result = output.dependency_appendix(saved)
        assert result.svg is result.mermaid is None
        assert result.markdown == f"## Dependencies\n\n~~~text\n{result.text}\n~~~\n"
        assert result.text.count("n1 -> n2") == len(edges)
        assert json.dumps(edges[0][1]) in result.text
        assert list(csv.reader(io.StringIO(result.csv)))[1:] == edges


def test_offline_reader(saved: reports.Report, tmp_path: Path) -> None:
    """Opt in with a local Mermaid bundle. No CDN, host session or server."""
    bundle = os.environ.get("REPORT_MERMAID_JS")
    if not bundle:
        pytest.skip("Set REPORT_MERMAID_JS for the offline reader check")
    from playwright.sync_api import sync_playwright

    result = output.dependency_appendix(saved)
    folder = tmp_path / "portable"
    folder.mkdir()
    svg = folder / "dependencies.svg"
    svg.write_bytes(result.svg)
    page_file = folder / "index.html"
    html = subprocess.run(["pandoc", "-f", "gfm", "-t", "html5", "--syntax-highlighting=none"], input=result.markdown,
                          capture_output=True, text=True, check=True, timeout=10).stdout
    page_file.write_text('<meta charset="utf-8">' + html, encoding="utf-8")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page(offline=True, service_workers="block")
        requests: list[str] = []
        page.on("request", lambda request: requests.append(request.url))
        page.on("websocket", lambda socket: requests.append(socket.url))
        page.goto(page_file.as_uri())
        assert page.locator("pre.text code").text_content() == result.text
        assert page.locator("pre.text code *, a, script, iframe").count() == 0
        assert page.locator("img").evaluate("el => el.complete && el.naturalWidth > 0")
        assert requests == [page_file.as_uri(), svg.as_uri()]
        page.add_script_tag(path=bundle)
        page.evaluate("mermaid.initialize({startOnLoad: false, securityLevel: 'strict', htmlLabels: false})")
        page.evaluate("mermaid.run({querySelector: 'pre.mermaid code'})")
        assert sorted(page.locator("svg g.node").all_text_contents()) == ["n1", "n2"]
        assert page.locator("svg .flowchart-link").count() == len(EDGES)
        page.goto(svg.as_uri())
        assert page.locator("svg text").all_text_contents() == result.text.splitlines()[1:]
        assert requests == [page_file.as_uri(), svg.as_uri(), svg.as_uri()]
        svg.unlink()
        page.goto(page_file.as_uri())
        assert page.locator("img").evaluate("el => el.complete && el.naturalWidth === 0")
        assert page.locator("pre.text code").text_content() == result.text
        assert requests[3:] == [page_file.as_uri(), svg.as_uri()]
        browser.close()

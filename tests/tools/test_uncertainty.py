"""Check exact observations through the registered tool, text-only reply and export selector."""

import importlib
import json
from pathlib import Path

import pytest
from conftest import ROOT, load_plugin_package
from test_show_blocks import stored_id

load_plugin_package()
tools = importlib.import_module("hermes_genui.tools")
show = next(tool.handler for tool in tools.TOOLS if tool.name == "show_blocks")
reports = importlib.import_module("hermes_genui.core.dependency_report")
cases = json.loads((ROOT / "tests/fixtures/uncertainty.json").read_bytes())
valid = cases["valid"]


def test_forecast(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / "blocks"
    monkeypatch.setattr(reports.store, "default_root", lambda: root)
    monkeypatch.setattr(reports.store, "profile_stores", lambda: [])
    request = {"blocks": [{"type": "graph", "graph": valid}]}
    addr = stored_id(show(request))
    report = reports.read(root, addr, revision=1)
    assert report.source.graph == valid
    text = importlib.import_module("hermes_genui.hooks.text_fallback").blocks_as_text
    assert text(report.board["blocks"]) == "\n\n".join(cases["fallback"])
    export = importlib.import_module("hermes_genui.core.graph_visual").select(report)
    assert export.text.splitlines() == cases["fallback"] and export.warning and export.data is None
    monkeypatch.setattr(tools.show_blocks.surface, "can_draw", lambda **kwargs: False)
    assert show(request) == text(report.board["blocks"])
    assert list(root.iterdir()) == [root / f"{addr}.json"]


def test_invalid_forecast_never_publishes(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(reports.store, "default_root", lambda: tmp_path / "blocks")
    point = valid["points"][0]
    many = [{**point, "at": f"2028-02-29T01:{minute:02}:00Z"} for minute in range(37)]
    project = importlib.import_module("hermes_genui.core.graph").project
    assert len(project({**valid, "points": many[:36]})) == 40
    invalid = [cases["inverted"], {**valid, "bounds": " "}, {**valid, "unit": ""},
               {**valid, "points": [point, point]}, {**valid, "points": many}]
    for changes in ({"lower": None}, {"value": None}, {"lower": False}, {"upper": float("inf")},
                    {"value": float("nan")}, {"upper": 2**53}, {"value": 4}, {"at": "2028-02-29T24:00:00Z"},
                    {"unit": "K"}):
        invalid.append({**valid, "points": [{**point, **changes}]})
    for graph in invalid:
        assert show({"blocks": [{"type": "graph", "graph": graph}]}).startswith("Not drawn")
    assert not list(tmp_path.iterdir())

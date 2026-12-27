"""Check the lab schedule through the registered tool and its plain text path."""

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
cases = json.loads((ROOT / "tests/fixtures/gantt.json").read_bytes())
graph = cases["gantt"]


def test_schedule(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / "blocks"
    monkeypatch.setattr(reports.store, "default_root", lambda: root)
    monkeypatch.setattr(reports.store, "profile_stores", lambda: [])
    params = {"blocks": [{"type": "graph", "graph": graph}]}
    monkeypatch.setattr(tools.show_blocks.surface, "can_draw", lambda **kwargs: False)
    assert show(params) == "\n\n".join(cases["ganttText"])
    assert not list(tmp_path.iterdir())
    monkeypatch.setattr(tools.show_blocks.surface, "can_draw", lambda **kwargs: True)
    addr = stored_id(show(params))
    assert reports.read(root, addr, revision=1).source.graph == graph


def test_year_boundary_and_nested_overlap() -> None:
    items = [
        {"id": "z", "label": "One day", "start": "2029-01-01", "end": "2029-01-02"},
        {"id": "Z", "label": "Quarter", "start": "2028-10-02", "end": "2029-01-02"},
        {"id": "m", "label": "Freeze", "at": "2028-10-02"},
    ]
    schedule = {**graph, "zone": "UTC", "items": items}
    project = importlib.import_module("hermes_genui.core.graph").project
    assert [b["text"] for b in project(schedule)][-3:] == [
        "Task z: One day. 2029-01-01 to 2029-01-02. Overlaps: Z.",
        "Task Z: Quarter. 2028-10-02 to 2029-01-02. Overlaps: z.",
        "Milestone m: Freeze. 2028-10-02.",
    ]
    items[2]["at"] = "2028-10-01"
    with pytest.raises(ValueError):
        project(schedule)


def test_bad_schedule_never_publishes(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / "blocks"
    monkeypatch.setattr(reports.store, "default_root", lambda: root)
    items = graph["items"]
    for change in [*cases["invalid"], {"items": [*items, items[0]]}, {"items": [None]},
                   {"zone": "../UTC"}, {"items": [{**items[0], "label": "x" * 300}]}]:
        invalid = {**graph, **change}
        assert show({"blocks": [{"type": "graph", "graph": invalid}]}).startswith("Not drawn")
        with pytest.raises(ValueError):
            reports.publish(root, invalid)
    assert not list(tmp_path.iterdir())

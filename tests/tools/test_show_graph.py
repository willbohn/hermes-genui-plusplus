"""Graph requests go through the registered tool, not a separate report writer."""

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
fallback = importlib.import_module("hermes_genui.hooks.text_fallback")
cases = json.loads((ROOT / "tests/fixtures/graphs.json").read_bytes())
request_block = {"type": "graph", "graph": cases["impact"]}


def test_service_comparison(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / "blocks"
    monkeypatch.setattr(reports.store, "default_root", lambda: root)
    monkeypatch.setattr(reports.store, "profile_stores", lambda: [])
    graph = cases["multiples"]
    request = {"blocks": [{"type": "graph", "graph": graph}]}
    addr = stored_id(show(request))
    assert reports.read(root, addr, revision=1).source.graph == graph
    monkeypatch.setattr(tools.show_blocks.surface, "can_draw", lambda **kwargs: False)
    assert show(request) == "\n\n".join(cases["multiplesText"])


def test_show_graph(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / "blocks"
    monkeypatch.setattr(reports.store, "default_root", lambda: root)
    monkeypatch.setattr(reports.store, "profile_stores", lambda: [])
    result = show({"blocks": [request_block]}, session_id="impact")
    addr = stored_id(result)
    assert tools.show_blocks.drawn.take("impact") == [addr]
    assert reports.read(root, addr, revision=1).source.graph == cases["impact"]
    assert fallback.replace_tags(result.splitlines()[-1]) == "\n\n".join(cases["impactText"])


def test_graph_address_does_not_shadow_a_peer_board(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root, peer = tmp_path / "blocks", tmp_path / "other/blocks"
    peer.mkdir(parents=True)
    (peer / "deadbeef.json").write_text("[]")
    monkeypatch.setattr(reports.store, "default_root", lambda: root)
    monkeypatch.setattr(reports.store, "profile_stores", lambda: [peer])
    choices = iter(["deadbeef", "1234abcd"])
    monkeypatch.setattr(reports.secrets, "token_hex", lambda n: next(choices) if n == 4 else "f" * (2 * n))
    assert stored_id(show({"blocks": [request_block]})) == "1234abcd"


def test_graph_without_drawing(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(reports.store, "default_root", lambda: tmp_path / "blocks")
    monkeypatch.setattr(tools.show_blocks.surface, "can_draw", lambda **kwargs: False)
    assert show({"blocks": [request_block]}) == "\n\n".join(cases["impactText"])
    assert show({"blocks": [{"type": "graph", "graph": cases["order"]}]}) == "\n\n".join(cases["orderText"])
    assert not list(tmp_path.iterdir())


@pytest.mark.parametrize("case", ["sequence", "violin", "sankey"])
def test_graph_round_trip(tmp_path: Path, monkeypatch: pytest.MonkeyPatch, case: str) -> None:
    root = tmp_path / "blocks"
    monkeypatch.setattr(reports.store, "default_root", lambda: root)
    monkeypatch.setattr(reports.store, "profile_stores", lambda: [])
    params = {"blocks": [{"type": "graph", "graph": cases[case]}]}
    expected = "\n\n".join(cases[case + "Text"])
    monkeypatch.setattr(tools.show_blocks.surface, "can_draw", lambda **kwargs: False)
    assert show(params) == expected
    assert not list(tmp_path.iterdir())
    monkeypatch.setattr(tools.show_blocks.surface, "can_draw", lambda **kwargs: True)
    result = show(params)
    assert reports.read(root, stored_id(result), revision=1).source.graph == cases[case]
    assert fallback.replace_tags(result.splitlines()[-1]) == expected


def test_refused_graph(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(reports.store, "default_root", lambda: tmp_path / "blocks")
    for params in [
        {"blocks": [request_block], "target": "12345678"},
        {"blocks": [request_block, request_block]},
        {"blocks": [{**request_block, "extra": 1}]},
        *({"blocks": [{"type": "graph", "graph": cases[key]}]}
          for key in ("series", "malformed", "unknown", "invalidSequence", "terminalExit",
                      "invalidViolin", "invalidSankey")),
    ]:
        assert show(params).startswith("Not drawn")
    assert not list(tmp_path.iterdir())

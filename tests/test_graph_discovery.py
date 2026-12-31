"""Drive plugin registration, the public guides and the existing graph publication path offline."""

import importlib
import json
from pathlib import Path

import pytest
from conftest import ROOT, load_plugin_package
from disabled_cost import Host

plugin = load_plugin_package()
reports = importlib.import_module("hermes_genui.core.dependency_report")
show_blocks = importlib.import_module("hermes_genui.tools.show_blocks")

GRAPHS = json.loads((ROOT / "tests/fixtures/graphs.json").read_bytes())
GANTT = json.loads((ROOT / "tests/fixtures/gantt.json").read_bytes())
UNCERTAINTY = json.loads((ROOT / "tests/fixtures/uncertainty.json").read_bytes())
EXAMPLES = [
    (GRAPHS, "impact", "impactText"),
    (GRAPHS, "sequence", "sequenceText"),
    (GANTT, "gantt", "ganttText"),
    (GRAPHS, "order", "orderText"),
    (UNCERTAINTY, "valid", "fallback"),
    (GRAPHS, "multiples", "multiplesText"),
    (GRAPHS, "violin", "violinText"),
    (GRAPHS, "sankey", "sankeyText"),
]
KINDS = [cases[key]["kind"] for cases, key, _ in EXAMPLES]
QUESTIONS = [
    "Show me which release jobs are blocked by the failed build.",
    "Show me who called whom, and which lookup attempt each reply belongs to.",
    "Show me which days the trials will need a second rig.",
    "Show me when an approved order has to go back to review.",
    "Plot the temperature estimates and their reported bounds. Where could it freeze?",
    "Compare the services' delays on the same scale without hiding missed probes.",
    "Compare the samples; both groups have the same median, but which goes over budget?",
    "Show me where the water went and whether each meter balances.",
]


@pytest.fixture
def host(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Host:
    monkeypatch.setattr(reports.store, "default_root", lambda: tmp_path / "blocks")
    monkeypatch.setattr(reports.store, "profile_stores", lambda: [])
    host = Host(False)
    plugin.register(host)
    return host


def test_registered_menu_points_to_the_eight_guides_without_inlining_them(host: Host) -> None:
    description = next(schema["description"] for _, name, schema in host.context if name == "show_blocks")
    assert len(description) <= 3250
    line, = [line for line in description.splitlines() if line.startswith("- Graphs:")]
    assert all(kind in line for kind in KINDS)
    assert "block_guide" in line and "blocks" in line
    assert "Example:" not in description
    assert "single reading" in description and "unsuitable data" in description
    assert len(show_blocks.schema("menu")["description"]) <= 3250  # also with advanced rendering on


@pytest.mark.parametrize("cases,key,text_key", EXAMPLES, ids=KINDS)
def test_registered_graph_guide_example_round_trips(host: Host, tmp_path: Path, cases, key, text_key) -> None:
    graph = cases[key]
    kind = graph["kind"]
    expected = "\n\n".join(cases[text_key])
    desktop = {"platform": "desktop", "session_id": "graph-example"}
    reminder = host.hooks["pre_llm_call"](user_message=QUESTIONS[KINDS.index(kind)], **desktop)
    assert reminder and "block_guide" in reminder
    guide = host.tools["block_guide"]({"blocks": [kind]}, **desktop)
    assert guide.startswith(f"{kind} (graph):") and len(guide) <= 1500
    assert guide.count("\nExample: ") == 1
    assert not any(f"{other} (graph):" in guide for other in KINDS if other != kind)
    assert "one graph" in guide and "no other" in guide and "answer in text" in guide
    params = json.loads(guide.split("\nExample: ", 1)[1])
    assert params == {"blocks": [{"type": "graph", "graph": graph}]}

    cli = {"platform": "cli", "session_id": "graph-text"}
    assert host.hooks["pre_llm_call"](user_message="Write the graph data in text.", **cli) is None
    assert host.tools["show_blocks"](params, **cli) == expected
    assert not list(tmp_path.iterdir())

    response = host.tools["show_blocks"](params, **desktop)
    assert response.startswith("Drawn."), response
    tag = response.splitlines()[-1]
    addr = tag.split('"')[1]
    root = tmp_path / "blocks"
    report = reports.read(root, addr, revision=1)
    assert report.source is not None and report.source.graph == graph
    assert list(root.glob("*.json")) == [root / f"{addr}.json"]
    assert host.hooks["transform_llm_output"](response_text=tag, **cli) == expected


def test_full_schema_provides_the_same_examples_inline(host: Host) -> None:
    description = show_blocks.schema("full")["description"]
    graph_section = description.split("\n\nStandalone graphs: ", 1)[1]
    assert "one graph alone" in graph_section and "block_guide" not in graph_section
    for kind in KINDS:
        reply = host.tools["block_guide"]({"blocks": [kind]})
        first, *_, example = reply.splitlines()
        assert f"{first}\n{example}" in graph_section


def test_drawing_guidance_accepts_user_data_and_does_not_redirect_dependencies(host: Host) -> None:
    rule = importlib.import_module("hermes_genui.hooks.prompt_section").drawing_rule({"platform": "desktop"})
    assert "user or a tool" in rule
    for mode in ("menu", "full"):
        assert "branching" not in show_blocks.schema(mode)["description"].lower()
    guide_schema = next(schema for _, name, schema in host.context if name == "block_guide")
    assert "graph kind" in guide_schema["parameters"]["properties"]["blocks"]["description"]


def test_unknown_guide_requests_do_not_suggest_a_graph(host: Host, tmp_path: Path) -> None:
    for kind in ("graph", "series", "contour"):
        out = host.tools["block_guide"]({"blocks": [kind]})
        assert f'No block named "{kind}"' in out and "Example:" not in out
    assert not list(tmp_path.iterdir())


def test_mixed_guide_request_does_not_suggest_combining_boards(host: Host) -> None:
    reply = host.tools["block_guide"]({"blocks": ["table", "gantt", "gantt"]})
    assert reply.startswith("table: write") and reply.count("gantt (graph):") == 1
    assert "one graph alone" in reply and "with all your blocks" not in reply


@pytest.mark.parametrize("kind", ["gantt", "chart"])
def test_disabled_widget_topics_do_not_hide_regular_guidance(host: Host, kind: str) -> None:
    guide = host.tools["block_guide"]
    expected = guide({"blocks": [kind]})
    reply = guide({"blocks": [kind], "topics": ["widget.layout", "widget.state"]})
    assert expected.split("\nExample: ", 1)[0] in reply
    assert "\nExample: " in reply
    assert "widget.layout:\n" not in reply and "widget.state:\n" not in reply
    assert "off" in reply.lower()


def test_graph_request_misuse_leaves_saved_board_untouched(host: Host, tmp_path: Path) -> None:
    show = host.tools["show_blocks"]
    saved = {"type": "text", "text": "Saved evidence: 0 ms (synthetic)."}
    response = show({"blocks": [saved]})
    assert response.startswith("Drawn."), response
    target = response.split('"')[1]
    board_path = tmp_path / "blocks" / f"{target}.json"
    original = board_path.read_bytes()
    graph = {"type": "graph", "graph": GRAPHS["impact"]}
    for params in (
        {"blocks": [graph], "target": target},
        {"blocks": [graph], "align": "center"},
        {"blocks": [graph, saved]},
        {"blocks": [{"type": "section", "title": "Nested", "children": [graph]}]},
        {"blocks": [{**graph, "graph": GRAPHS["mixedUnits"]}]},
        {"blocks": [{**graph, "graph": GRAPHS["series"]}]},
    ):
        assert show(params).startswith("Not drawn"), params
    assert board_path.read_bytes() == original
    assert {p for p in tmp_path.rglob("*.json")} == {board_path}

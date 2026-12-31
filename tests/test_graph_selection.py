"""Drive the registered turn hooks and tool with synthetic reports, not a model or a live profile."""

import importlib
from copy import deepcopy
from pathlib import Path

import pytest
from conftest import load_plugin_package
from disabled_cost import Host

plugin = load_plugin_package()
store = importlib.import_module("hermes_genui.core.store")
check = importlib.import_module("hermes_genui.core.check")

DATE = {"id": "x", "label": "Day", "kind": "date"}
SERVICE = {"id": "x", "label": "Service", "kind": "text"}
LOAD = {"id": "x", "label": "Load", "kind": "number", "unit": "rps"}
TIME = {"id": "y", "label": "Latency", "kind": "number", "unit": "ms"}
DAYS = [f"2028-03-{i:02}" for i in range(1, 31)]
FINDING = "Latency peaked on the last day."
CAVEAT = "Test traffic only."
SOURCE = "Synthetic log"


def report(axis: dict[str, str], xs: list, ys: list, finding: str = FINDING) -> list[dict]:
    return [
        {"type": "text", "text": finding}, {"type": "callout", "tone": "warn", "text": CAVEAT},
        {"type": "table", "columns": [axis.copy(), TIME.copy()],
         "rows": [{"x": x, "y": y} for x, y in zip(xs, ys, strict=True)]},
        {"type": "source", "text": SOURCE},
    ]


@pytest.fixture
def host(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Host:
    monkeypatch.setattr(store, "default_root", lambda: tmp_path / "blocks")
    monkeypatch.setattr(store, "profile_stores", lambda: [])
    host = Host(False)
    plugin.register(host)
    return host


def ask(host: Host, question: str, blocks: list[dict], session: str = "sample") -> tuple[str, list[dict]]:
    turn = {"platform": "desktop", "session_id": session}
    host.hooks["pre_llm_call"](user_message=question, **turn)
    original = deepcopy(blocks)
    result = host.tools["show_blocks"]({"blocks": blocks}, **turn)
    assert original == blocks and result.startswith("Drawn."), result
    tag = result.splitlines()[-1]
    reply = host.hooks["transform_llm_output"](response_text=tag, **turn) or tag
    return reply, store.load(tag.split('"')[1])


@pytest.mark.parametrize("question,axis,xs,ys,finding,kind", [
    ("How did latency change over time?", DATE, DAYS[:4], [0, None, 3, 9], FINDING, "line"),
    ("Any outliers in these runs?", SERVICE, ["a", "b", "c", "d"], [3, 4, 30, 5], "C took 30 ms.", "bar"),
    ("How does latency relate to load?", LOAD, [4, 1, 2], [9, 2, 4], "Higher load coincided with delay.", "scatter"),
    ("Compare service latency.", SERVICE, ["api", "web"], [0, 20], "Web took 20 ms.", "bar"),
])
def test_select_without_graph_request(host: Host, question: str, axis: dict[str, str], xs: list, ys: list,
                                      finding: str, kind: str) -> None:
    original = report(axis, xs, ys, finding)
    tag, saved = ask(host, question, original)
    assert not check.check_blocks(saved)
    assert saved[:2] == original[:2]
    assert [b["type"] for b in saved] == ["text", "callout", "chart", "section", "source"]
    chart = saved[2]
    assert chart["kind"] == kind and chart["unit"] == "ms"
    if kind == "scatter":
        assert chart["xLabel"] == "Load (rps)"
        assert chart["series"][0]["points"] == [{"x": x, "y": y} for x, y in zip(xs, ys, strict=True)]
    else:
        assert chart["x"] == xs and chart["series"][0]["data"] == ys
    assert saved[3] == {"type": "section", "title": "Full data", "collapsed": True, "children": [original[2]]}
    assert saved[4] == original[3]
    text = host.hooks["transform_llm_output"](response_text=tag, platform="cli")
    assert text and all(word in text for word in (finding, CAVEAT, SOURCE, "ms", str(xs[-1])))


def test_plain_reading_without_losing_an_explicit_card(host: Host) -> None:
    stat = [{"type": "stat", "label": "Latency", "value": 0, "unit": "ms"}]
    assert ask(host, "What is the latest latency?", stat)[0] == "Latency: 0 ms"
    assert ask(host, "Make a card for the latest latency.", stat)[0].startswith("::blocks")


def test_current_reading_in_a_single_kpi_stays_text(host: Host) -> None:
    question = "The current pressure reading is 104 kPa. What is the current reading? There are no previous samples."
    item = {"label": "Pressure", "value": 104, "unit": "kPa"}
    board = [{"type": "kpis", "items": [item]}]
    reply, saved = ask(host, question, board)
    assert reply == "Pressure: 104 kPa"
    assert saved == board
    assert ask(host, "Show the current pressure as a KPI.", board)[0].startswith("::blocks")
    assert ask(host, question, [{"type": "kpis", "items": [dict(item, value=0)]}])[0] == "Pressure: 0 kPa"


def test_single_reading_keeps_richer_kpi_boards(host: Host) -> None:
    item = {"label": "Pressure", "value": 104, "unit": "kPa"}
    for board in (
        {"type": "kpis", "items": [item, dict(item, label="Other")]},
        {"type": "kpis", "items": [dict(item, previous=105)]},
        {"type": "kpis", "items": [dict(item, trend=[105, 104])]},
        {"type": "kpis", "items": [dict(item, info=[{"type": "text", "text": CAVEAT}])]},
        {"type": "kpis", "items": [item], "info": [{"type": "text", "text": CAVEAT}]},
    ):
        assert ask(host, "What is the current pressure?", [board])[0].startswith("::blocks")


@pytest.mark.parametrize("question,axis,xs,ys", [
    ("How did latency change over time?", DATE, DAYS[:3], [None, 0, None]),
    ("Any outliers?", SERVICE, ["a", "a", "c"], [1, 2, 3]),
    ("Any outliers?", SERVICE, ["a", "b"], [1, 2]),
    ("Compare services.", SERVICE, ["a", "b"], [True, 2]),
    ("Compare services.", SERVICE, ["a", "b"], ["1", 2]),
    ("Compare services.", SERVICE, ["a", "b"], [1, 1]),
    ("Compare services in a table only.", SERVICE, ["a", "b"], [1, 2]),
    ("Compare services without a chart.", SERVICE, ["a", "b"], [1, 2]),
    ("Explain how to compare files.", SERVICE, ["a", "b"], [1, 2]),
    ("What's the latest latency?", DATE, DAYS[:3], [1, 2, 3]),
    ("How did latency change over time?", DATE, DAYS[:3][::-1], [1, 2, 3]),
    ("How did latency change over time?", DATE, [DAYS[0], DAYS[1], DAYS[-1]], [1, 2, 3]),
    ("How does latency relate to load?", LOAD, [1, 1, 1], [1, 2, 3]),
    ("How does latency relate to load?", LOAD, [1, 2, 3], [1, None, 3]),
])
def test_leave_ambiguous_or_unhelpful_tables_alone(host: Host, question: str, axis: dict[str, str],
                                                   xs: list, ys: list) -> None:
    original = report(axis, xs, ys)
    assert ask(host, question, original)[1] == original


def test_nested_pairs_and_no_inference_from_conflicting_cells(host: Host) -> None:
    original = report(LOAD, [4, 1, 2], [9, 2, 4], "Higher load coincided with delay.")
    table = original[2]
    table["rows"] = [{"cells": {k: {"value": v} for k, v in row.items()}} for row in table["rows"]]
    question = "Is there a relationship?"
    saved = ask(host, question, original)[1]
    assert saved[2]["kind"] == "scatter"
    assert saved[3]["children"] == [table]
    original[2]["rows"][0]["y"] = 100
    assert ask(host, question, original)[1] == original


def test_actions_and_existing_layout_are_not_hidden(host: Host) -> None:
    original = report(SERVICE, ["api", "web"], [1, 2])
    for extra in ({"interactive": True}, {"filterable": True}, {"aggregates": [{"column": "y", "op": "sum"}]}):
        board = deepcopy(original)
        board[2].update(extra)
        assert ask(host, "Compare services.", board)[1] == board
    assert ask(host, "Compare services.", original[2:])[1] == original[2:]


def test_selection_is_local_to_the_turn(host: Host) -> None:
    original = report(SERVICE, ["api", "web"], [1, 2])
    turn = {"session_id": "local-report", "platform": "desktop"}
    host.hooks["pre_llm_call"](user_message="Compare services.", **turn)
    assert ask(host, "Give me a table.", original, session="other-report")[1] == original
    result = host.tools["show_blocks"]({"blocks": original}, **turn)
    assert store.load(result.split('"')[1])[2]["kind"] == "bar"
    host.hooks["pre_llm_call"](user_message="Give me a table.", session_id="local-report")
    result = host.tools["show_blocks"]({"blocks": original}, **turn)
    assert store.load(result.split('"')[1]) == original
    assert ask(host, "Give me a table.", original, session="local-report")[1] == original


def test_reading_with_prose_keeps_the_qualification(host: Host) -> None:
    turn = {"session_id": "prose", "platform": "desktop"}
    host.hooks["pre_llm_call"](user_message="What's the latest latency?", **turn)
    stat = {"type": "stat", "label": "Latency", "value": 7, "unit": "ms"}
    result = host.tools["show_blocks"]({"blocks": [stat]}, **turn)
    reply = CAVEAT + "\n" + result.splitlines()[-1]
    assert host.hooks["transform_llm_output"](response_text=reply, **turn) == CAVEAT + "\nLatency: 7 ms"
    assert ask(host, "What's the latest latency?", [{**stat, "previous": 9}])[0].startswith("::blocks")

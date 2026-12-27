"""The same graph must explain itself without a graph-aware renderer or its source file."""

import importlib
import json
from pathlib import Path

import pytest
from conftest import ROOT, load_plugin_package

load_plugin_package()
reports = importlib.import_module("hermes_genui.core.dependency_report")
text = importlib.import_module("hermes_genui.hooks.text_fallback").blocks_as_text
cases = json.loads((ROOT / "tests/fixtures/graphs.json").read_bytes())


def test_order_rules(tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    order = cases["order"]
    edges = order["transitions"]
    for bad in [
        cases["terminalExit"], {**order, "initial": "missing"}, {**order, "terminals": ["sent"]},
        {**order, "terminals": ["sent", "void", "void"]}, {**order, "terminals": ["sent", "void", []]},
        {**order, "nodes": order["nodes"] * 2}, {**order, "transitions": edges * 7},
        *({**order, "transitions": edges + [edge]} for edge in [
            edges[0], ["check", "ready"], ["ready", "absent", "Unknown"], [[], "ready", "Bad id"],
            *(["ready", "sent", condition] for condition in [None, " ", "x" * 300, "**bold**"]),
        ]),
    ]:
        with pytest.raises(ValueError):
            reports.publish(root, bad)
    assert not list(tmp_path.iterdir())
    addr = reports.publish(root, order)
    report = reports.read(root, addr, revision=1)
    assert report.source.graph == order
    assert text(report.board["blocks"]).splitlines()[::2] == cases["orderText"]
    visual = importlib.import_module("hermes_genui.core.graph_visual").select(report)
    assert visual.warning and visual.text.splitlines() == cases["orderText"]


def test_sequence_text_export(tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["sequence"])
    report = reports.read(root, addr, revision=1)
    visual = importlib.import_module("hermes_genui.core.graph_visual").select(report)
    assert visual.warning and visual.text.splitlines() == cases["sequenceText"]


def test_violin_boundaries(tmp_path: Path) -> None:
    groups = [{"label": str(i), "values": values} for i, values in enumerate([
        [0], list(range(9)), [0, 1, 2, 3] * 3, list(range(5)) * 2, [-1.2345678901234567e-300] * 24,
    ])]
    graph = {**cases["violin"], "groups": groups}
    root = tmp_path / "blocks"
    report = reports.read(root, reports.publish(root, graph), revision=1)
    assert report.source.graph == graph
    lines = text(report.board["blocks"]).splitlines()[::2]
    assert [line.rsplit(": ", 1)[1] for line in lines if "(n=" in line] == [
        "Raw points only (small sample)", "Raw points only (small sample)", "Raw points only (few distinct values)",
        "Gaussian density and raw points", "Raw points only (constant)",
    ]


def test_violin_refusals(tmp_path: Path) -> None:
    graph = cases["violin"]
    group = graph["groups"][0]
    invalid = [cases["invalidViolin"], {**graph, "unit": "two units"}, {**graph, "groups": []},
               {**graph, "groups": [group, group]}, {**graph, "groups": [{**group, "count": 12}]}]
    for values in [None, "12", [False], ["0"], [float("nan")], [float("inf")], [2**53], [1] * 25]:
        invalid.append({**graph, "groups": [{**group, "values": values}]})
    for bad in invalid:
        with pytest.raises(ValueError):
            reports.publish(tmp_path / "blocks", bad)
    assert not list(tmp_path.iterdir())


def test_sequence_refusals(tmp_path: Path) -> None:
    graph = cases["sequence"]
    actors, events = graph["actors"], graph["events"]
    invalid = [cases["invalidSequence"], {**graph, "actors": actors + [actors[0]]},
               {**graph, "events": []}, {**graph, "events": events * 7}]
    for index, changes in [
        (0, {"ref": "first"}), (0, {"at": "2027-02-29T23:59:59Z"}), (0, {"at": "2028-02-29T24:00:00Z"}),
        (1, {"sender": "absent"}), (1, {"receiver": "A"}), (1, {"id": "start"}), (1, {"label": "*hidden*"}),
        (2, {"at": events[0]["at"]}), (2, {"ref": "again"}), (2, {"ref": "start"}), (2, {"ref": None}),
        (3, {"ref": "late"}), (4, {"ref": "win"}), (5, {"type": "other"}), (5, {"ref": []}),
    ]:
        changed = events.copy()
        changed[index] = {**changed[index], **changes}
        invalid.append({**graph, "events": changed})
    for bad in invalid:
        with pytest.raises(ValueError):
            reports.publish(tmp_path / "blocks", bad)
    assert not list(tmp_path.iterdir())


def test_only_complete_comparable_services_can_win(tmp_path: Path) -> None:
    sample = cases["multiples"]
    web, api = sample["panels"]
    for comparable, readings, expected in [
        (True, [0, 1, 2, 60], "Largest increase from before to after: api (0 to 60 ms)."),
        (False, [0, 1, 2, 60], "Ranking withheld. The producer has not confirmed comparability."),
        (True, [0, 1, 2, 20], "Ranking withheld. Several services share the largest increase."),
        (True, [None] * 4, "Ranking withheld. Coverage is incomplete or unknown."),
    ]:
        graph = {**sample, "comparable": comparable, "panels": [web, {**api, "values": readings}]}
        assert reports.project(graph)[0]["text"] == "Finding: Queue delay. " + expected

    for bad in [cases["mixedUnits"], {**sample, "finding": "api wins"}, {**sample, "comparable": 1},
                {**sample, "schedule": ["a", "a", "b", "c"]}, {**sample, "panels": [web, web]},
                {**sample, "panels": [web, {**api, "scale": 1}]},
                *({**sample, "panels": [web, {**api, "values": values}]} for values in (
                    [0], [0, 1, 2, True], [0, 1, 2, 2**53], [0, 1, 2, float("nan")], [0, 1, 2, 1e30],
                ))]:
        with pytest.raises(ValueError):
            reports.publish(tmp_path / "blocks", bad)
    assert not list(tmp_path.iterdir())


def test_failure_impact(tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["impact"])
    report = reports.read(root, addr, revision=1)
    assert report.source.graph == cases["impact"]
    assert text(report.board["blocks"]).splitlines()[::2] == cases["impactText"]
    appendix = importlib.import_module("hermes_genui.core.report_output").dependency_appendix(report)
    assert "Failed job: b" in appendix.markdown
    for bad in (None, "Build", "B", ["b"]):
        with pytest.raises(ValueError, match="failed job"):
            reports.publish(root, {**cases["impact"], "failed": bad})


def test_dependency_round_trip(tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["valid"])
    result = reports.read(root, addr, revision=1)
    assert result.source.graph == cases["valid"] and result.warning is None
    blocks = result.board["blocks"]
    assert [b["text"] for b in blocks] == cases["fallback"]
    assert text(blocks).splitlines()[::2] == cases["fallback"]
    assert "edges" not in json.dumps(result.board)
    assert result.board == reports.store.load(addr, root)
    appendix = importlib.import_module("hermes_genui.core.report_output").dependency_appendix(result)
    assert 't1: "Test"' in appendix.text and 't2: "Test"' in appendix.text
    assert 't2 -> b' in appendix.text and "Timing unknown." in appendix.text
    assert "b,Test" not in appendix.csv and '"b","t1"' in appendix.csv
    blocks[1]["text"] = "Corrected after rollback"
    reports.store.update(addr, blocks, root)
    changed = reports.read(root, addr, revision=1)
    assert changed.source is None and changed.warning and changed.board["blocks"] == blocks
    assert reports.original(root, addr, revision=1).graph == cases["valid"]


def test_series_round_trip(tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["series"])
    result = reports.read(root, addr, revision=1)
    assert result.source.graph == cases["series"]
    assert [b["text"] for b in result.board["blocks"]][-2:] == [
        "2028-02-29T23:59:59Z: 0 ms", "2028-03-01T00:00:00Z: missing (ms)",
    ]
    with pytest.raises(ValueError):
        importlib.import_module("hermes_genui.core.report_output").dependency_appendix(result)


@pytest.mark.parametrize("changes", [
    cases["malformed"], cases["unknown"], {"schema": 2.0}, {"schema": True}, {"kind": "other"},
    {"nodes": cases["valid"]["nodes"] * 2}, {"nodes": [{"id": "", "label": "Build"}], "edges": [["", ""]]},
    {"edges": [["b", "t1"], ["b", "t1"]]}, {"edges": [["b", "t1", "t2"]]}, {"edges": [[{}, "b"]]},
    {"source": " "}, {"caveat": "x\u202ey"}, {"finding": "**hidden**"}, {"finding": "x" * 301},
    {"fallback": []}, {"unit": "ms"}, {"edges": []},
])
def test_refuse_before_write(tmp_path: Path, changes: dict[str, object]) -> None:
    with pytest.raises(ValueError):
        reports.publish(tmp_path / "blocks", {**cases["valid"], **changes})
    assert not list(tmp_path.iterdir())


@pytest.mark.parametrize("changes", [
    {"at": "2027-02-29T00:00:00Z"}, {"at": "2028-02-29T23:59:59"}, {"at": "2028-03-01T00:00:00Z"},
    pytest.param({"at": "2028-02-29T24:00:00Z"}, id="midnight-alias"),
    {"at": "2028-03-01T00:00:01Z"}, {"value": True}, {"value": 2**53}, {"value": float("inf")},
    {"value": "0"}, {"unit": "s"},
])
def test_invalid_point(tmp_path: Path, changes: dict[str, object]) -> None:
    first, second = cases["series"]["points"]
    with pytest.raises(ValueError):
        reports.publish(tmp_path / "blocks", {**cases["series"], "points": [{**first, **changes}, second]})
    assert not list(tmp_path.iterdir())


def test_migrate_as_copy(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / "blocks"
    old = {"schema": 1, "kind": "dependency", "edges": [["Build", "Test"], ["Test", "Build"]]}
    blocks = [{"type": "text", "text": "Hold release."}, {"type": "checklist", "items": ["Inspect"]},
              {"type": "text", "text": "Draft"}, {"type": "table", "columns": ["Job"], "rows": [["Test"]]}]
    addr = reports.publish(root, old, blocks, reviewed_note="Still waiting")
    reports.store.save_state(addr, {"k:example": [0]}, root)
    before = {p: p.read_bytes() for p in tmp_path.rglob("*") if p.is_file()}
    link = Path.hardlink_to

    def interrupt(path: Path, target: str) -> None:
        if path.parent == root:
            raise OSError("No space")
        link(path, target)

    with monkeypatch.context() as m:
        m.setattr(Path, "hardlink_to", interrupt)
        with pytest.raises(OSError, match="No space"):
            reports.migrate_graph(root, addr, caveat="Timing unknown.", source="Log")
    assert set(root.iterdir()) == {p for p in before if p.parent == root}
    assert reports.read(root, addr, revision=1).source.graph == old
    new = reports.migrate_graph(root, addr, caveat="Timing unknown.", source="Log")
    assert new != addr and not reports.store.load_state(new, root)
    graph = reports.read(root, new, revision=1).source.graph
    assert graph["schema"] == 2 and graph["finding"] == "Hold release."
    assert graph["nodes"] == [{"id": "n1", "label": "Build"}, {"id": "n2", "label": "Test"}]
    assert graph["edges"] == [["n1", "n2"], ["n2", "n1"]]
    assert all(p.read_bytes() == raw for p, raw in before.items())
    reports.store.update(addr, blocks, root)  # Missing binding, even though the finding still matches.
    with pytest.raises(ValueError):
        reports.migrate_graph(root, addr, caveat="Timing unknown.", source="Log")


def test_sankey_accounts_for_each_gap_without_netting(tmp_path: Path) -> None:
    graph = cases["sankey"]
    flows = graph["flows"]
    assert [b["text"] for b in reports.project(graph)] == cases["sankeyText"]
    for value, received, incoming, outgoing in [(40, 90, 10, 0), (0, 50, 50, 0), (70, 120, 10, 30)]:
        changed = {**graph, "flows": [*flows[:-1], {**flows[-1], "value": value}]}
        projection = reports.project(changed)
        assert projection[3]["text"] == (f"Sent: 100 L. Received: {received} L. "
                                         f"Unmatched inflow: {incoming} L. Unmatched outflow: {outgoing} L.")
        assert projection[-1]["text"] == f"a to cool: {value} L"
    for bad in [cases["invalidSankey"], {**graph, "unit": ""}, {**graph, "flows": flows + flows[:1]},
                {**graph, "stages": graph["stages"] + [[]]}, {**graph, "stages": graph["stages"] * 2},
                *({**graph, "flows": [{**flows[0], **change}, *flows[1:]]} for change in [
                    {"target": "wash"}, {"target": "unknown"}, {"unit": "mL"}, {"source": []},
                    *({"value": v} for v in (True, None, -1, 0.5, "1", 2**53 - 1, float("inf"))),
                ])]:
        with pytest.raises(ValueError):
            reports.publish(tmp_path / "blocks", bad)
    assert not list(tmp_path.iterdir())

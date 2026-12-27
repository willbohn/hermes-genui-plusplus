"""Schema 2 graph sources and their complete legacy text projection. See graph.md."""

import math
import re
from datetime import date, datetime
from typing import Literal, NotRequired, TypedDict, cast

from ..blocks.common import MAX_STRING
from .check import MAX_BLOCKS
from .coverage import MAX_SAFE_INTEGER, comparison


class Header(TypedDict):
    schema: Literal[2]
    finding: str
    caveat: str
    source: str


class Node(TypedDict):
    id: str
    label: str


class DependencyGraph(Header):
    kind: Literal["dependency"]
    nodes: list[Node]
    edges: list[list[str]]
    failed: NotRequired[str]


class Point(TypedDict):
    at: str
    value: int | float | None


class Series(Header):
    kind: Literal["series"]
    unit: str
    points: list[Point]


class Message(TypedDict):
    id: str
    at: str
    sender: str
    receiver: str
    label: str


class Call(Message):
    type: Literal["call"]


class Related(Message):
    type: Literal["retry", "response"]
    ref: str


class SequenceGraph(Header):
    kind: Literal["sequence"]
    actors: list[Node]
    events: list[Call | Related]


class StateGraph(Header):
    kind: Literal["state"]
    nodes: list[Node]
    initial: str
    terminals: list[str]
    transitions: list[list[str]]


class Task(Node):
    start: str
    end: str


class Milestone(Node):
    at: str


class Gantt(Header):
    kind: Literal["gantt"]
    calendar: Literal["all-days"]
    zone: str
    items: list[Task | Milestone]


class Panel(TypedDict):
    service: str
    unit: str
    values: list[int | float | None]


class SmallMultiples(TypedDict):
    schema: Literal[2]
    kind: Literal["small_multiples"]
    metric: str
    comparable: bool
    schedule: list[str]
    panels: list[Panel]
    caveat: str
    source: str


class SampleGroup(TypedDict):
    label: str
    values: list[int | float]


class ViolinGraph(Header):
    kind: Literal["violin"]
    unit: str
    groups: list[SampleGroup]


class Estimate(Point):
    lower: int | float | None
    upper: int | float | None


class Uncertainty(Header):
    kind: Literal["uncertainty"]
    unit: str
    bounds: str
    points: list[Estimate]


class Flow(TypedDict):
    source: str
    target: str
    value: int


class Sankey(Header):
    kind: Literal["sankey"]
    unit: str
    stages: list[list[Node]]
    flows: list[Flow]


Graph = (DependencyGraph | Series | SequenceGraph | SmallMultiples | Uncertainty | Gantt | StateGraph
         | ViolinGraph | Sankey)
Block = dict[str, object]


def _words(value: object) -> str:
    # Legacy text accepts inline formatting. Reject ambiguous input rather than rewriting a label.
    if (not isinstance(value, str) or not 1 <= len(value) <= MAX_STRING or not value.isprintable()
            or " ".join(value.split()) != value or any(c in value for c in "*_`~[]<>\\&|")):
        raise ValueError("Expected short plain text")
    return value


def _node_ids(nodes: list[Node]) -> set[str]:
    ids: set[str] = set()
    for node in nodes:
        if not isinstance(node, dict) or set(node) != {"id", "label"}:
            raise ValueError("Expected a node id and label")
        key = node["id"]
        if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z][A-Za-z0-9-]{0,39}", key) or key in ids:
            raise ValueError("Invalid or duplicate node id")
        ids.add(key)
    return ids


def _states(graph: StateGraph) -> list[str]:
    nodes, edges = graph["nodes"], graph["transitions"]
    if (not isinstance(nodes, list) or not nodes or not isinstance(edges, list) or not edges
            or len(nodes) + len(edges) > MAX_BLOCKS - 3):
        raise ValueError("Expected states and transitions within the board limit")
    ids = _node_ids(nodes)
    initial, terminals = graph["initial"], graph["terminals"]
    if not isinstance(initial, str) or initial not in ids:
        raise ValueError("Expected a known initial state")
    if (not isinstance(terminals, list) or len(terminals) > len(ids)
            or not all(isinstance(key, str) and key in ids for key in terminals)
            or len(set(terminals)) != len(terminals)):
        raise ValueError("Expected distinct terminal state ids")
    seen: set[tuple[str, str, str]] = set()
    for edge in edges:
        if (not isinstance(edge, list) or len(edge) != 3
                or not all(isinstance(key, str) and key in ids for key in edge[:2])):
            raise ValueError("Expected two known state ids and a condition")
        a, b, condition = edge
        # Address and quantity changes can both send the same order back to review.
        transition = (a, b, _words(condition))
        if transition in seen:
            raise ValueError("Duplicate transition")
        seen.add(transition)
    if set(terminals) != ids - {a for a, _, _ in edges}:
        raise ValueError("Terminal ids must match the states without exits")
    lines: list[str] = []
    for node in nodes:
        key = node["id"]
        role = (" (initial)" if key == initial else "") + (" (terminal)" if key in terminals else "")
        lines.append(f"State {key}{role}: {_words(node['label'])}")
    return lines + [f"From {a} to {b} when: {condition}" for a, b, condition in edges]


def _dependencies(graph: DependencyGraph) -> list[str]:
    nodes, edges = graph["nodes"], graph["edges"]
    if (not isinstance(nodes, list) or not nodes or not isinstance(edges, list) or not edges
            or len(nodes) + len(edges) > MAX_BLOCKS - 3):
        raise ValueError("Expected jobs and edges within the board limit")
    ids = _node_ids(nodes)
    failed = graph.get("failed")
    if "failed" in graph and (not isinstance(failed, str) or failed not in ids):
        raise ValueError("Expected a known failed job id")
    seen: set[tuple[str, str]] = set()
    for edge in edges:
        if (not isinstance(edge, list) or len(edge) != 2
                or not all(isinstance(key, str) and key in ids for key in edge)):
            raise ValueError("Expected two known job ids")
        a, b = edge
        if (a, b) in seen:
            raise ValueError("Duplicate dependency")
        seen.add((a, b))
    # Start with nonempty paths: a job reaches itself only on a cycle, not at a shared join.
    paths = {key: {b for a, b in edges if a == key} for key in ids}
    for via in ids:
        for targets in paths.values():
            if via in targets:
                targets.update(paths[via])
    lines: list[str] = []
    for node in nodes:
        key = node["id"]
        status = ""  # Preserve the exact original projection when no failure is supplied.
        if failed:
            impact = "downstream" if key in paths[failed] else f"no path from {failed}"
            status = "failed" if key == failed else impact
            status = f" ({status}{', cycle' if key in paths[key] else ''})"
        lines.append(f"Job {key}{status}: {_words(node['label'])}")
    return lines + [f"{a} must finish before {b}" for a, b in edges]


def _timestamp(at: str) -> None:
    # Some parsers accept 24:00 as the next midnight, which would break string ordering.
    if (not isinstance(at, str) or not re.fullmatch(r"\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):\d\d:\d\dZ", at, re.ASCII)):
        raise ValueError("Expected UTC timestamp")
    datetime.fromisoformat(at)  # Calendar validity, including leap days.


def _sequence(graph: SequenceGraph) -> list[str]:
    actors, events = graph["actors"], graph["events"]
    if (not isinstance(actors, list) or not 2 <= len(actors) <= 8 or not isinstance(events, list)
            or not events or len(actors) + len(events) > MAX_BLOCKS - 3):
        raise ValueError("Expected 2 to 8 actors and events within the board limit")
    ids = _node_ids(actors)
    lines = [f"Actor {actor['id']}: {_words(actor['label'])}" for actor in actors]
    fields = {"id", "at", "sender", "receiver", "type", "label"}
    seen: set[str] = set()
    attempts: dict[str, tuple[str, str]] = {}
    previous = ""
    for number, event in enumerate(events, 1):
        if not isinstance(event, dict) or event.get("type") not in ("call", "retry", "response"):
            raise ValueError("Expected a call, retry or response")
        if set(event) != (fields if event["type"] == "call" else fields | {"ref"}):
            raise ValueError("Invalid event fields")
        key, at = event["id"], event["at"]
        if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z][A-Za-z0-9-]{0,39}", key) or key in seen:
            raise ValueError("Invalid or duplicate event id")
        seen.add(key)
        _timestamp(at)
        if at < previous:
            raise ValueError("Event times cannot go backwards")
        previous = at
        sender, receiver = event["sender"], event["receiver"]
        if not all(isinstance(actor, str) and actor in ids for actor in (sender, receiver)) or sender == receiver:
            raise ValueError("Expected two distinct known actors")
        relation = "call"
        if event["type"] != "call":
            ref = event["ref"]
            retry = event["type"] == "retry"
            expected = (sender, receiver) if retry else (receiver, sender)
            if not isinstance(ref, str) or attempts.get(ref) != expected:
                raise ValueError("Expected an earlier attempt in the correct direction")
            relation = f"retry of {ref}" if retry else f"response to {ref}"
        if event["type"] != "response":
            attempts[key] = (sender, receiver)
        lines.append(f"Event {number} ({key}) {at}: {sender} to {receiver}, {relation}: {_words(event['label'])}")
    return lines


def _check_unit(unit: str) -> None:
    if not isinstance(unit, str) or not re.fullmatch(r"[A-Za-z0-9%°][A-Za-z0-9%°./-]{0,19}", unit):
        raise ValueError("Expected one short unit")


def _violin(graph: ViolinGraph) -> list[str]:
    groups, unit = graph["groups"], graph["unit"]
    _check_unit(unit)
    if not isinstance(groups, list) or not 1 <= len(groups) <= 8:
        raise ValueError("Expected 1 to 8 sample groups")
    labels: set[str] = set()
    lines: list[str] = []
    for group in groups:
        if not isinstance(group, dict) or set(group) != {"label", "values"}:
            raise ValueError("Expected a group label and values")
        label, values = _words(group["label"]), group["values"]
        if label in labels:
            raise ValueError("Duplicate group label")
        labels.add(label)
        if not isinstance(values, list) or len(values) > 24 or any(
            type(v) not in (int, float) or abs(v) > 2**53 - 1 or not math.isfinite(v) for v in values
        ):
            raise ValueError("Expected up to 24 finite, safe samples per group")
        n, distinct = len(values), len(set(values))
        if not n:
            mode = "No samples"
        elif distinct == 1 and n > 1:
            mode = "Raw points only (constant)"
        elif n < 10:
            mode = "Raw points only (small sample)"
        elif distinct < 5:
            mode = "Raw points only (few distinct values)"
        else:
            mode = "Gaussian density and raw points"
        lines.append(f"Group: {label} (n={n}, {unit}): {mode}")
        # Ten binary64 values, including exponents and separators, fit one legacy line.
        for start in range(0, n, 10):
            part = values[start:start + 10]
            lines.append(f"Samples {start + 1}-{start + len(part)}: {', '.join(map(str, part))}")
    return lines


def _reading(value: int | float | None) -> None:
    if value is not None and (
        type(value) not in (int, float) or abs(value) > 2**53 - 1 or not math.isfinite(value)
    ):
        raise ValueError("Expected a finite, safe reading or null")


def _estimate(point: Estimate, unit: str) -> str:
    at, value, lower, upper = point["at"], point["value"], point["lower"], point["upper"]
    _reading(lower)
    _reading(upper)
    estimate = "missing" if value is None else f"{value} {unit}"
    if lower is None and upper is None:
        return f"{at}: estimate {estimate}, bounds missing ({unit})"
    if lower is None or upper is None or value is None or not lower <= value <= upper:
        raise ValueError("Supply lower <= estimate <= upper, or two null bounds")
    return f"{at}: estimate {estimate}, lower {lower} {unit}, upper {upper} {unit}"


def _sankey(graph: Sankey) -> list[str]:
    stages, flows, unit = graph["stages"], graph["flows"], graph["unit"]
    _check_unit(unit)
    if (not isinstance(stages, list) or not 2 <= len(stages) <= MAX_BLOCKS
            or any(not isinstance(stage, list) or not 1 <= len(stage) <= 6 for stage in stages)
            or not isinstance(flows, list) or not flows
            or sum(map(len, stages)) + len(flows) > MAX_BLOCKS - 4):
        raise ValueError("Expected stages of 1 to 6 nodes and flows within the board limit")
    nodes = [node for stage in stages for node in stage]
    ids = _node_ids(nodes)
    column = {n["id"]: i for i, stage in enumerate(stages) for n in stage}
    incoming, outgoing = dict.fromkeys(ids, 0), dict.fromkeys(ids, 0)
    seen: set[tuple[str, str]] = set()
    for flow in flows:
        if not isinstance(flow, dict) or set(flow) != {"source", "target", "value"}:
            raise ValueError("Expected source, target and value")
        a, b, value = flow["source"], flow["target"], flow["value"]
        if (not all(isinstance(key, str) and key in ids for key in (a, b))
                or column[b] != column[a] + 1 or (a, b) in seen):
            raise ValueError("Expected a unique flow to the next stage")
        if type(value) is not int or value < 0:
            raise ValueError("Use nonnegative whole amounts in one common unit")
        seen.add((a, b))
        outgoing[a] += value
        incoming[b] += value
    if sum(outgoing.values()) > MAX_SAFE_INTEGER:
        raise ValueError("Combined flow values exceed the exact integer limit")

    # Only the first and last stages are boundaries. A missing side in between is a gap, not a new source.
    sent = received = unmatched_in = unmatched_out = 0
    lines: list[str] = []
    for node in nodes:
        key = node["id"]
        left, right = incoming[key], outgoing[key]
        if column[key] == 0:
            sent += right
            detail = f"sent {right} {unit}"
        elif column[key] == len(stages) - 1:
            received += left
            detail = f"received {left} {unit}"
        else:
            detail = f"{left} {unit} in, {right} {unit} out."
            if left != right:
                side = "inflow" if left > right else "outflow"
                detail += f" Unmatched {side}: {abs(left - right)} {unit}."
            unmatched_in += max(0, left - right)
            unmatched_out += max(0, right - left)
        lines.append(f"Node {key} ({_words(node['label'])}): {detail}")
    totals = (f"Sent: {sent} {unit}. Received: {received} {unit}. "
              f"Unmatched inflow: {unmatched_in} {unit}. Unmatched outflow: {unmatched_out} {unit}.")
    return [totals, *lines, *(f"{f['source']} to {f['target']}: {f['value']} {unit}" for f in flows)]


def _series(graph: Series | Uncertainty) -> list[str]:
    unit, points = graph["unit"], graph["points"]
    _check_unit(unit)
    lines: list[str] = []
    fields = {"at", "value"}
    if graph["kind"] == "uncertainty":
        fields.update(("lower", "upper"))
        lines.append(f"Bounds ({unit}): {_words(graph['bounds'])}")
    if not isinstance(points, list) or not 1 <= len(points) <= MAX_BLOCKS - 3 - len(lines):
        raise ValueError("Expected readings within the board limit")
    previous = ""
    for point in points:
        if not isinstance(point, dict) or set(point) != fields:
            raise ValueError("Expected reading fields: " + ", ".join(sorted(fields)))
        at, value = point["at"], point["value"]
        _timestamp(at)
        if at <= previous:
            raise ValueError("Expected increasing UTC timestamps")
        previous = at
        _reading(value)
        if graph["kind"] == "uncertainty":
            lines.append(_estimate(cast(Estimate, point), unit))
        else:
            lines.append(f"{at}: missing ({unit})" if value is None else f"{at}: {value} {unit}")
    return lines


def _multiples(graph: SmallMultiples) -> list[str]:
    schedule, panels = graph["schedule"], graph["panels"]
    if (not isinstance(schedule, list) or not 2 <= len(schedule) <= 12
            or not isinstance(panels, list) or not 2 <= len(panels) <= 12
            or not isinstance(graph["comparable"], bool)):
        raise ValueError("Expected 2-12 services, 2-12 scheduled slots and a comparability flag")
    samples: dict[str, list[tuple[str, float | None]]] = {}
    for panel in panels:
        if not isinstance(panel, dict) or set(panel) != {"service", "unit", "values"}:
            raise ValueError("Expected service, unit and values")
        name, unit, values = panel["service"], panel["unit"], panel["values"]
        if not isinstance(name, str) or name in samples:
            raise ValueError("Expected distinct service names")
        if not isinstance(unit, str) or unit != panels[0]["unit"]:
            raise ValueError("Use one common unit for all services")
        if (not isinstance(values, list) or len(values) != len(schedule)
                or any(v is not None and (type(v) not in (int, float) or abs(v) > MAX_SAFE_INTEGER) for v in values)):
            raise ValueError("Expected one safe reading or null per scheduled slot")
        samples[name] = list(zip(schedule, values, strict=True))

    # The coverage helper validates identifiers, schedule and finiteness, and owns the ranking decision.
    finding, *details = comparison(samples, unit=panels[0]["unit"], expected=schedule, comparable=graph["comparable"])
    if len(details) + 3 > MAX_BLOCKS:
        raise ValueError("Comparison exceeds the board limit")
    return [f"Finding: {_words(graph['metric'])}. {finding['text']}", f"Caveat: {_words(graph['caveat'])}",
            f"Source: {_words(graph['source'])}", *(block["text"] for block in details)]


def _day(value: object) -> date:
    if not isinstance(value, str) or not re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", value):
        raise ValueError("Expected a calendar date in YYYY-MM-DD")
    return date.fromisoformat(value)


def _gantt(graph: Gantt) -> list[str]:
    from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

    zone, items = graph["zone"], graph["items"]
    if graph["calendar"] != "all-days":
        raise ValueError("Expected all-days calendar")
    if (not isinstance(zone, str) or len(zone) > 80
            or not re.fullmatch(r"UTC|[A-Z][a-z]+(?:/[A-Za-z0-9_+-]+){1,2}", zone)):
        raise ValueError("Expected UTC or a named time zone")
    if zone != "UTC":
        try:
            ZoneInfo(zone)
        except ZoneInfoNotFoundError as exc:
            raise ValueError("Unknown time zone") from exc
    if not isinstance(items, list) or not 1 <= len(items) <= MAX_BLOCKS - 4:
        raise ValueError("Expected schedule items within the board limit")
    ids: set[str] = set()
    dates: list[date] = []
    tasks: list[Task] = []
    for item in items:
        if not isinstance(item, dict) or set(item) not in ({"id", "label", "at"}, {"id", "label", "start", "end"}):
            raise ValueError("Expected id, label and either at or start and end")
        key = item["id"]
        if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z][A-Za-z0-9-]{0,39}", key) or key in ids:
            raise ValueError("Invalid or duplicate schedule id")
        ids.add(key)
        _words(item["label"])
        if "at" in item:
            dates.append(_day(item["at"]))
        else:
            start, end = _day(item["start"]), _day(item["end"])
            if start >= end:
                raise ValueError("Task end must be after start")
            dates.extend((start, end))
            tasks.append(item)
    if not tasks or (max(dates) - min(dates)).days > 92:
        raise ValueError("Include at least one task and span at most 92 calendar days")

    # The validated zone key may contain underscores. Only the fixed calendar line skips _words.
    lines = [f"Calendar: {zone}. All days count. Start included, end excluded. Milestones take no time."]
    for item in items:
        name = f"{item['id']}: {item['label']}."
        if "at" in item:
            lines.append(_words(f"Milestone {name} {item['at']}."))
        else:
            others = [t["id"] for t in tasks if t["id"] != item["id"]
                      and t["start"] < item["end"] and item["start"] < t["end"]]
            overlaps = f"Overlaps: {', '.join(others)}." if others else "No overlaps."
            lines.append(_words(f"Task {name} {item['start']} to {item['end']}. {overlaps}"))
    return lines


def project(raw: object) -> list[Block]:
    """Validate at publication and recovery. Never accept an independent, possibly stale fallback."""
    if not isinstance(raw, dict) or type(raw.get("schema")) is not int or raw["schema"] != 2:
        raise ValueError("Unsupported graph schema")
    if raw.get("kind") == "small_multiples" and set(raw) == {
        "schema", "kind", "metric", "schedule", "panels", "comparable", "caveat", "source",
    }:
        return [{"type": "text", "text": _words(line)} for line in _multiples(cast(SmallMultiples, raw))]
    common = {"schema", "kind", "finding", "caveat", "source"}
    if raw.get("kind") == "gantt" and set(raw) == common | {"zone", "calendar", "items"}:
        details = _gantt(cast(Gantt, raw))
    elif raw.get("kind") == "dependency" and set(raw) - {"failed"} == common | {"nodes", "edges"}:
        details = [_words(line) for line in _dependencies(cast(DependencyGraph, raw))]
    elif raw.get("kind") == "sequence" and set(raw) == common | {"actors", "events"}:
        details = [_words(line) for line in _sequence(cast(SequenceGraph, raw))]
    elif raw.get("kind") == "state" and set(raw) == common | {"nodes", "initial", "terminals", "transitions"}:
        details = [_words(line) for line in _states(cast(StateGraph, raw))]
    elif raw.get("kind") == "violin" and set(raw) == common | {"unit", "groups"}:
        details = [_words(line) for line in _violin(cast(ViolinGraph, raw))]
    elif raw.get("kind") == "sankey" and set(raw) == common | {"unit", "stages", "flows"}:
        details = [_words(line) for line in _sankey(cast(Sankey, raw))]
    elif raw.get("kind") == "series" and set(raw) == common | {"unit", "points"}:
        details = [_words(line) for line in _series(cast(Series, raw))]
    elif raw.get("kind") == "uncertainty" and set(raw) == common | {"unit", "bounds", "points"}:
        details = [_words(line) for line in _series(cast(Uncertainty, raw))]
    else:
        raise ValueError("Unsupported graph kind or fields")
    lines = [_words(f"{key.title()}: {_words(raw[key])}") for key in ("finding", "caveat", "source")]
    return [{"type": "text", "text": line} for line in lines + details]

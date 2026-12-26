"""Schema 2 graph sources and their complete legacy text projection. See graph.md."""

import math
import re
from datetime import datetime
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


Graph = DependencyGraph | Series | SmallMultiples
Block = dict[str, object]


def _words(value: object) -> str:
    # Legacy text accepts inline formatting. Reject ambiguous input rather than rewriting a label.
    if (not isinstance(value, str) or not 1 <= len(value) <= MAX_STRING or not value.isprintable()
            or " ".join(value.split()) != value or any(c in value for c in "*_`~[]<>\\&|")):
        raise ValueError("Expected short plain text")
    return value


def _dependencies(graph: DependencyGraph) -> list[str]:
    nodes, edges = graph["nodes"], graph["edges"]
    if (not isinstance(nodes, list) or not nodes or not isinstance(edges, list) or not edges
            or len(nodes) + len(edges) > MAX_BLOCKS - 3):
        raise ValueError("Expected jobs and edges within the board limit")
    ids: set[str] = set()
    for node in nodes:
        if not isinstance(node, dict) or set(node) != {"id", "label"}:
            raise ValueError("Expected a job id and label")
        key = node["id"]
        if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z][A-Za-z0-9-]{0,39}", key) or key in ids:
            raise ValueError("Invalid or duplicate job id")
        ids.add(key)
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


def _series(graph: Series) -> list[str]:
    unit, points = graph["unit"], graph["points"]
    if not isinstance(unit, str) or not re.fullmatch(r"[A-Za-z0-9%°][A-Za-z0-9%°./-]{0,19}", unit):
        raise ValueError("Expected one short unit")
    if not isinstance(points, list) or not 1 <= len(points) <= MAX_BLOCKS - 3:
        raise ValueError("Expected readings within the board limit")
    previous = ""
    lines: list[str] = []
    for point in points:
        if not isinstance(point, dict) or set(point) != {"at", "value"}:
            raise ValueError("Expected time and value")
        at, value = point["at"], point["value"]
        # Some parsers accept 24:00 as the next midnight, which would break string ordering.
        if (not isinstance(at, str) or not re.fullmatch(r"\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):\d\d:\d\dZ", at, re.ASCII)
                or at <= previous):
            raise ValueError("Expected increasing UTC timestamps")
        datetime.fromisoformat(at)  # Calendar validity, including leap days.
        previous = at
        if value is not None and (
            type(value) not in (int, float) or abs(value) > 2**53 - 1 or not math.isfinite(value)
        ):
            raise ValueError("Expected a finite, safe reading or null")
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


def project(raw: object) -> list[Block]:
    """Validate at publication and recovery. Never accept an independent, possibly stale fallback."""
    if not isinstance(raw, dict) or type(raw.get("schema")) is not int or raw["schema"] != 2:
        raise ValueError("Unsupported graph schema")
    if raw.get("kind") == "small_multiples" and set(raw) == {
        "schema", "kind", "metric", "schedule", "panels", "comparable", "caveat", "source",
    }:
        return [{"type": "text", "text": _words(line)} for line in _multiples(cast(SmallMultiples, raw))]
    common = {"schema", "kind", "finding", "caveat", "source"}
    if raw.get("kind") == "dependency" and set(raw) - {"failed"} == common | {"nodes", "edges"}:
        details = _dependencies(cast(DependencyGraph, raw))
    elif raw.get("kind") == "series" and set(raw) == common | {"unit", "points"}:
        details = _series(cast(Series, raw))
    else:
        raise ValueError("Unsupported graph kind or fields")
    lines = [f"{key.title()}: {_words(raw[key])}" for key in ("finding", "caveat", "source")]
    return [{"type": "text", "text": _words(line)} for line in lines + details]

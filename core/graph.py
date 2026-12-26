"""Schema 2 graph sources and their complete legacy text projection. See graph.md."""

import math
import re
from datetime import datetime
from typing import Literal, TypedDict, cast

from ..blocks.common import MAX_STRING
from .check import MAX_BLOCKS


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


class Point(TypedDict):
    at: str
    value: int | float | None


class Series(Header):
    kind: Literal["series"]
    unit: str
    points: list[Point]


Graph = DependencyGraph | Series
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
    lines: list[str] = []
    for node in nodes:
        if not isinstance(node, dict) or set(node) != {"id", "label"}:
            raise ValueError("Expected a job id and label")
        key = node["id"]
        if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z][A-Za-z0-9-]{0,39}", key) or key in ids:
            raise ValueError("Invalid or duplicate job id")
        ids.add(key)
        lines.append(f"Job {key}: {_words(node['label'])}")
    seen: set[tuple[str, str]] = set()
    for edge in edges:
        if (not isinstance(edge, list) or len(edge) != 2
                or not all(isinstance(key, str) and key in ids for key in edge)):
            raise ValueError("Expected two known job ids")
        a, b = edge
        if (a, b) in seen:
            raise ValueError("Duplicate dependency")
        seen.add((a, b))
        lines.append(f"{a} must finish before {b}")
    return lines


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


def project(raw: object) -> list[Block]:
    """Validate at publication and recovery. Never accept an independent, possibly stale fallback."""
    if not isinstance(raw, dict) or type(raw.get("schema")) is not int or raw["schema"] != 2:
        raise ValueError("Unsupported graph schema")
    common = {"schema", "kind", "finding", "caveat", "source"}
    if raw.get("kind") == "dependency" and set(raw) == common | {"nodes", "edges"}:
        details = _dependencies(cast(DependencyGraph, raw))
    elif raw.get("kind") == "series" and set(raw) == common | {"unit", "points"}:
        details = _series(cast(Series, raw))
    else:
        raise ValueError("Unsupported graph kind or fields")
    lines = [f"{key.title()}: {_words(raw[key])}" for key in ("finding", "caveat", "source")]
    return [{"type": "text", "text": _words(line)} for line in lines + details]

"""Portable graph appendix for a verified dependency report. No file or network access."""

import csv
import io
import json
import xml.etree.ElementTree as ET
from collections.abc import Iterable
from dataclasses import dataclass

from .dependency_report import Report


@dataclass(frozen=True)
class Appendix:
    text: str
    markdown: str
    csv: str
    mermaid: str | None = None
    svg: bytes | None = None


def _csv_field(value: str) -> str:
    # Some importers trim whitespace or ignore a leading format mark before inferring types.
    for c in value:
        if c in "'=+-@＝＋－＠\t\r\n":
            return "'" + value
        if c.isprintable() and not c.isspace():
            break
    return value


def report_csv(rows: Iterable[Iterable[str]]) -> str:
    """Comma-separated text. Remove one leading apostrophe after parsing to recover a guarded field."""
    stream = io.StringIO(newline="")
    writer = csv.writer(stream, quoting=csv.QUOTE_ALL)
    for row in rows:
        writer.writerow(_csv_field(value) for value in row)
    return stream.getvalue()


def _literal(value: str) -> str:
    # Keep each JSON string on one physical line, including in Unicode-aware readers.
    return "".join(json.dumps(c)[1:-1] if not c.isprintable() else c for c in json.dumps(value, ensure_ascii=False))


def _edge_key(lines: list[str]) -> bytes:
    width = 24 + 18 * max(map(len, lines))
    height = 16 + 24 * len(lines)
    svg = ET.Element("svg", xmlns="http://www.w3.org/2000/svg", width=str(width), height=str(height),
                     viewBox=f"0 0 {width} {height}")
    svg.set("xml:space", "preserve")
    for i, line in enumerate(lines, 1):
        ET.SubElement(svg, "text", x="12", y=str(24 * i)).text = line
    return ET.tostring(svg, encoding="utf-8")


def dependency_appendix(report: Report) -> Appendix:
    """Render the original finding and directed edges, never a live preview or a detached source."""
    if report.source is None or report.warning is not None:
        raise ValueError("Verified original required")
    graph = report.source.graph
    if graph["kind"] != "dependency":
        raise ValueError("Dependency graph required")
    edges = graph["edges"]
    if graph["schema"] == 1:
        finding = report.source.blocks[0]["text"]
        if not isinstance(finding, str):
            raise ValueError("Missing finding")
        ids: dict[str, str] = {}
        for edge in edges:
            for label in edge:
                ids.setdefault(label, f"n{len(ids) + 1}")
        lines = [f"Finding: {_literal(finding)}"]
        lines.extend(f"{key}: {_literal(label)}" for label, key in ids.items())
        lines.extend(f"{ids[a]} -> {ids[b]}" for a, b in edges)
    else:
        lines = [f"Finding: {_literal(graph['finding'])}", f"Caveat: {_literal(graph['caveat'])}",
                 f"Source: {_literal(graph['source'])}"]
        if "failed" in graph:
            lines.append(f"Failed job: {graph['failed']}")
        lines.extend(f"{node['id']}: {_literal(node['label'])}" for node in graph["nodes"])
        lines.extend(f"{a} -> {b}" for a, b in edges)
        # The schema 1 visual key is label-based and cannot represent isolated jobs or repeated labels.
        text = "\n".join(lines)
        return Appendix(text, f"## Dependencies\n\n~~~text\n{text}\n~~~\n", report_csv([["From", "To"], *edges]))
    text = "\n".join(lines)
    # Only our prefixes start lines, so even a label containing a fence cannot close this block.
    markdown = f"## Dependencies\n\n~~~text\n{text}\n~~~\n"
    table = report_csv([["From", "To"], *edges])
    # Bound layout and image dimensions independently of the storage byte limit.
    key = lines[1:]
    if len(key) > 96 or any(len(line) > 160 for line in key):
        return Appendix(text, markdown, table)
    # Labels live only in the adjacent key, not in a second parser's grammar.
    mermaid = "flowchart LR\n" + "\n".join(f"  {ids[a]} --> {ids[b]}" for a, b in edges)
    markdown += f"\n~~~mermaid\n{mermaid}\n~~~\n"
    markdown += "\n![Directed edges and node key](dependencies.svg)\n"
    return Appendix(text, markdown, table, mermaid, _edge_key(key))

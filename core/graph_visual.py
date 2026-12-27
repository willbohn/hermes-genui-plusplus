"""One optional visual alongside complete, reader-independent schema 2 text. No I/O."""

import xml.etree.ElementTree as ET
from collections.abc import Callable
from dataclasses import dataclass
from typing import Literal

from .dependency_report import Report
from .graph import DependencyGraph, Series, project

Codec = Literal["webp", "png"]
Encoder = Callable[[bytes, Codec], bytes | None]


@dataclass(frozen=True)
class Visual:
    text: str
    format: Literal["mermaid", "svg", "webp", "png"] | None = None
    data: bytes | None = None
    warning: str | None = None


def _svg(graph: DependencyGraph | Series, key: list[str], edges: list[tuple[str, str]]) -> bytes | None:
    # One arrow per row keeps cycles and shared endpoints unambiguous without a layout engine.
    # Stack each timestamp above its value. Row spacing never encodes elapsed time.
    rows = len(key) + len(edges) if graph["kind"] == "dependency" else 2 * len(graph["points"])
    height = 12 + 26 * rows
    root = ET.Element("svg", xmlns="http://www.w3.org/2000/svg", width="320", height=str(height),
                      viewBox=f"0 0 320 {height}", fill="#142c43",
                      attrib={"font-family": "monospace", "font-size": "16"})
    ET.SubElement(root, "rect", width="320", height=str(height), fill="white")

    def label(x: int, y: int, text: str) -> None:
        ET.SubElement(root, "text", x=str(x), y=str(y)).text = text

    if graph["kind"] == "dependency":
        for i, line in enumerate(key):
            if not line.isascii() or len(line) > 28:
                return None  # Unmeasured glyphs or wrapping: keep the full text instead of clipping.
            label(12, 24 + 26 * i, line)
        for i, (a, b) in enumerate(edges, len(key)):
            y = 24 + 26 * i
            label(12, y, a)
            ET.SubElement(root, "path", {"stroke-width": "2"}, d=f"M56 {y-6}h80l-8 -5v10l8 -5", stroke="#142c43")
            label(150, y, b)
    else:
        for i, point in enumerate(graph["points"]):
            y = 24 + 52 * i
            v, unit = point["value"], graph["unit"]
            reading = f"missing ({unit})" if v is None else f"{v} {unit}"
            if len(reading) > 28:
                return None
            label(12, y, point["at"])
            label(12, y + 23, reading)
            ET.SubElement(root, "path", d=f"M12 {y+32}h296", stroke="#42617c")
    return ET.tostring(root, encoding="utf-8")


def select(report: Report, *, mermaid: bool = True, svg: bool = True, encode: Encoder | None = None) -> Visual:
    """Pass an unmodified read result and target capabilities, never a preview or supplied markup.

    A trusted local encoder must verify the decoded pixels and return None or raise on failure.
    SVG support here means the destination accepts SVG, not that it can generate it.
    """
    if report.warning is not None or report.source is None or report.source.graph["schema"] != 2:
        raise ValueError("Verified schema 2 source required")
    graph = report.source.graph
    blocks = project(graph)
    if blocks != report.source.blocks:
        raise ValueError("Graph and fallback disagree")
    lines = [str(b["text"]) for b in blocks]
    if graph["kind"] != "dependency" and graph["kind"] != "series":
        return Visual("\n".join(lines), warning="No portable drawing for this graph. See the full text.")
    key: list[str] = []
    edges: list[tuple[str, str]] = []
    if graph["kind"] == "dependency":
        # Avoid even case-only collisions between diagram aliases and source IDs.
        taken = {node["id"].lower() for node in graph["nodes"]}
        aliases = (f"n{i}" for i in range(1, 2 * len(graph["nodes"]) + 1) if f"n{i}" not in taken)
        ids = {node["id"]: next(aliases) for node in graph["nodes"]}
        edges = [(ids[a], ids[b]) for a, b in graph["edges"]]
        key = [f"{alias} = {line}" for alias, line in zip(ids.values(), lines[3:3 + len(ids)], strict=True)]
        lines[3:3 + len(ids)] = key
        # At 320 px a self-loop can shrink four jobs below 13 px, even in a connected graph.
        job_limit = 3 if any(a == b for a, b in edges) else 4
        # Keep every declaration, including isolated jobs. No user strings in the grammar.
        if mermaid and len(ids) <= job_limit and len(edges) <= 4:
            diagram = ["flowchart TD", *(f"  {name}" for name in ids.values()), *(f"  {a} --> {b}" for a, b in edges)]
            return Visual("\n".join(lines), "mermaid", "\n".join(diagram).encode())
    text = "\n".join(lines)
    image = _svg(graph, key, edges)
    if image is None:
        return Visual(text, warning="Visual omitted. Labels may not fit. See the full text.")
    if svg:
        return Visual(text, "svg", image)
    if encode is not None:
        for codec in ("webp", "png"):
            try:
                data = encode(image, codec)
            except Exception:
                continue  # Optional codec boundary. Never include local errors or partial output in a report.
            if not isinstance(data, bytes) or not 32 <= len(data) <= 1_048_576:
                continue
            if (codec == "webp" and data.startswith(b"RIFF") and data[8:16] == b"WEBPVP8L"
                    and int.from_bytes(data[4:8], "little") == len(data) - 8):
                return Visual(text, codec, data)
            if codec == "png" and data.startswith(b"\x89PNG\r\n\x1a\n") and data.endswith(b"IEND\xaeB`\x82"):
                return Visual(text, codec, data, "WebP unavailable. Using PNG.")
    return Visual(text, warning="No usable image encoder. See the full text.")

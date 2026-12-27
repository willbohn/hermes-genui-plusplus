"""Narrow offline diagrams for validated graphs that don't fit the compact visual selector."""

import math
import xml.etree.ElementTree as ET
from datetime import date
from textwrap import wrap

from .graph import Graph, Sankey, ViolinGraph

INK = "#142c43"
BLUE = "#105b93"


class _Page:
    """One column of labels and marks. Reserve a separate row before drawing each mark."""

    def __init__(self) -> None:
        self.root = ET.Element("svg", xmlns="http://www.w3.org/2000/svg", width="320", fill=INK,
                               attrib={"font-family": "monospace", "font-size": "16"})
        ET.SubElement(self.root, "rect", width="320", height="100%", fill="white")
        self.y = 8

    def row(self, height: int = 24) -> int:
        self.y += height
        return self.y - height // 2

    def label(self, value: str) -> None:
        for line in wrap(value, width=28, break_on_hyphens=False):
            ET.SubElement(self.root, "text", x="12", y=str(self.row() + 5)).text = line

    def edge(self, left: str, right: str) -> None:
        y = self.row()
        ET.SubElement(self.root, "text", x="12", y=str(y + 5)).text = left
        ET.SubElement(self.root, "path", d=f"M126 {y}h62l-8 -5v10l8 -5", stroke=INK, attrib={"stroke-width": "2"})
        ET.SubElement(self.root, "text", x="198", y=str(y + 5)).text = right

    def dot(self, x: float, y: float) -> None:
        ET.SubElement(self.root, "circle", cx=str(x), cy=str(y), r="4")

    def bytes(self) -> bytes:
        height = self.y + 8
        self.root.set("height", str(height))
        self.root.set("viewBox", f"0 0 320 {height}")
        return ET.tostring(self.root, encoding="utf-8")


def _x(value: float, low: float, high: float) -> float:
    return 160 if low == high else 16 + 288 * ((value - low) / (high - low))


def _violin(page: _Page, graph: ViolinGraph) -> None:
    samples = [v for group in graph["groups"] for v in group["values"]]
    low, high = min(samples, default=0), max(samples, default=0)
    if samples:
        page.label(f"{low} to {high} {graph['unit']}")
        page.label("Density relative to each group's peak. Dots are samples.")
    for group in graph["groups"]:
        values = group["values"]
        page.label(f"{group['label']} (n={len(values)})")
        if not values:
            continue
        # Same kernel, eligibility and range as web/src/graphs/Violin.tsx.
        if len(values) >= 10 and len(set(values)) >= 5:
            a, b = min(values), max(values)
            fractions = [(v - a) / (b - a) for v in values]
            heights = [sum(math.exp(-0.5 * ((i / 100 - f) / 0.1) ** 2) for f in fractions) for i in range(101)]
            start, end = _x(a, low, high), _x(b, low, high)
            y, peak = page.row(76), max(heights)
            points = [f"{start + (end-start)*i/100:.2f},{y + sign*34*heights[i]/peak:.2f}"
                      for sign in (-1, 1) for i in (range(101) if sign == -1 else reversed(range(101)))]
            ET.SubElement(page.root, "polygon", points=" ".join(points), fill=BLUE)
        lanes: list[list[float]] = []
        for v in values:
            x = _x(v, low, high)
            lane = next((i for i, row in enumerate(lanes) if all(abs(x - other) >= 10 for other in row)), len(lanes))
            if lane == len(lanes):
                lanes.append([])
            lanes[lane].append(x)
        for row in lanes:
            y = page.row(12)
            for x in row:
                page.dot(x, y)
        page.row(8)


def _flows(page: _Page, graph: Sankey) -> bool:
    stages, flows = graph["stages"], graph["flows"]
    ids = [[node["id"] for node in stage] for stage in stages]
    incoming = {k: sum(f["value"] for f in flows if f["target"] == k) for stage in ids for k in stage}
    outgoing = {k: sum(f["value"] for f in flows if f["source"] == k) for stage in ids for k in stage}
    scale = 270 / max(1, *(len(stage) * max(incoming[k], outgoing[k]) for stage in ids for k in stage))
    page.label(f"Top to bottom ({graph['unit']}). Width shows amount.")
    for i, stage in enumerate(ids):
        y = page.row()
        for j, key in enumerate(stage):
            if len(key) * 11 > 300 / len(stage):
                return False
            ET.SubElement(page.root, "text", x=str((j + .5) * 320 / len(stage)), y=str(y + 5),
                          attrib={"text-anchor": "middle"}).text = key
        if i == len(ids) - 1:
            break
        below = ids[i + 1]
        ends = [(j + .5) * 320 / len(below) - incoming[k] * scale / 2 for j, k in enumerate(below)]
        amounts = {(f["source"], f["target"]): f["value"] for f in flows}
        y = page.y
        for j, key in enumerate(stage):
            x = (j + .5) * 320 / len(stage) - outgoing[key] * scale / 2
            for k, target in enumerate(below):
                width = amounts.get((key, target), 0) * scale
                if not width:
                    continue
                if width < 1:
                    return False
                end = ends[k]
                points = f"{x},{y} {x+width},{y} {end+width},{y+80} {end},{y+80}"
                ET.SubElement(page.root, "polygon", points=points, fill=BLUE, opacity="0.65", stroke="white",
                              attrib={"stroke-width": "0.5"})
                x += width
                ends[k] += width
        page.row(80)
    for flow in flows:
        page.label(f"{flow['source']} to {flow['target']}: {flow['value']} {graph['unit']}")
    return True


def draw(graph: Graph, text: str) -> bytes | None:
    """Use the verified projection for keys. Never substitute a sample drawing for real data."""
    details = text.splitlines()[3:]
    if any(not line.replace("°", "").isascii() for line in details):
        return None
    page = _Page()
    if graph["kind"] == "dependency":
        key = details[:len(graph["nodes"])]
        for line in key:
            page.label(line)
        aliases = {node["id"]: line.split(" = ")[0] for node, line in zip(graph["nodes"], key, strict=True)}
        for a, b in graph["edges"]:
            page.edge(aliases[a], aliases[b])
    elif graph["kind"] == "sequence":
        for line in details[:len(graph["actors"])]:
            page.label(line)
        for i, event in enumerate(graph["events"], 1):
            if max(len(event["sender"]), len(event["receiver"])) > 10:
                return None
            page.label(f"{i}. {event['id']} {event['at']}")
            page.edge(event["sender"], event["receiver"])
            relation = "call" if event["type"] == "call" else (
                "retry of " if event["type"] == "retry" else "response to ") + event["ref"]
            page.label(f"{relation}: {event['label']}")
            page.row(12)
    elif graph["kind"] == "state":
        for line in details[:len(graph["nodes"])]:
            page.label(line)
        for a, b, condition in graph["transitions"]:
            if max(len(a), len(b)) > 10:
                return None
            page.edge(a, b)
            page.label(condition)
            page.row(10)
    elif graph["kind"] == "gantt":
        page.label(details[0])
        dates = [date.fromisoformat(at).toordinal() for task in graph["items"]
                 for at in ([task["at"]] if "at" in task else [task["start"], task["end"]])]

        def day(at: str) -> float:
            return _x(date.fromisoformat(at).toordinal(), min(dates), max(dates))

        for task in graph["items"]:
            page.label(f"{task['id']}: {task['label']}")
            if "at" in task:
                page.label(task["at"])
                x, y = day(task["at"]), page.row()
                points = f"{x-7},{y} {x},{y-7} {x+7},{y} {x},{y+7}"
                ET.SubElement(page.root, "polygon", points=points)
            else:
                page.label(f"{task['start']} to {task['end']}")
                start = day(task["start"])
                ET.SubElement(page.root, "rect", x=str(start), width=str(day(task["end"]) - start),
                              y=str(page.row() - 6), height="12", fill=BLUE)
    elif graph["kind"] == "uncertainty":
        page.label(details[0])
        values = [v for p in graph["points"] for v in (p["value"], p["lower"], p["upper"]) if v is not None]
        if values:
            page.label(f"{min(values)} to {max(values)} {graph['unit']}")
        for point, line in zip(graph["points"], details[1:], strict=True):
            page.label(line)
            lo, hi = point["lower"], point["upper"]
            y = page.row()
            if lo is not None and hi is not None:
                ET.SubElement(page.root, "line", x1=str(_x(lo, min(values), max(values))), y1=str(y),
                              x2=str(_x(hi, min(values), max(values))), y2=str(y), stroke="#77bada",
                              attrib={"stroke-width": "10"})
            if point["value"] is not None:
                page.dot(_x(point["value"], min(values), max(values)), y)
    elif graph["kind"] == "small_multiples":
        readings = [v for panel in graph["panels"] for v in panel["values"] if v is not None]
        low, high = min([0, *readings]), max([0, *readings])
        for panel in graph["panels"]:
            page.label(f"{panel['service']} ({panel['unit']})")
            if readings:
                page.label(f"{low} to {high}")
            for slot, value in zip(graph["schedule"], panel["values"], strict=True):
                page.label(slot)
                if value is None:
                    page.label("missing")
                else:
                    page.dot(_x(value, low, high), page.row())
    elif graph["kind"] == "violin":
        _violin(page, graph)
    elif graph["kind"] == "sankey":
        if not _flows(page, graph):
            return None
    else:
        return None
    return page.bytes()

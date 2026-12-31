"""Choose an existing chart for a simple, sourced measurement report. Never infer facts from prose."""

import re
from datetime import date
from typing import Literal, TypeGuard

from .coverage import MAX_SAFE_INTEGER

Intent = Literal["trend", "comparison", "outlier", "relationship", "reading"]
Block = dict[str, object]


def intent(text: str) -> Intent | None:
    """Keep only the question category for this turn. Explicit formats and instructions take precedence."""
    if len(text) > 1000:
        return None
    words = " ".join(text.lower().split())
    if re.search(r"\b(tables?|charts?|graphs?|plots?|cards?|boards?|dashboards?|kpis?|visual\w*|text|markdown|"
                 r"csv|json|list|only|how to|how (do|can) i|instructions?|steps?|define|don't|do not)\b", words):
        return None
    if re.search(r"\b(outliers?|spikes?|anomalies|anomaly|stands? out)\b", words):
        return "outlier"
    if re.search(r"\b(relationships?|related?|correlat\w*|vary with)\b", words):
        return "relationship"
    if re.search(r"\b(trends?|over time|changed?|evolved?|day by day)\b", words):
        return "trend"
    if re.search(r"\b(compare|comparison|versus|vs|which .{1,80} "
                 r"(slowed down|fastest|slowest|highest|lowest))\b", words):
        return "comparison"
    if re.search(r"\b(what is|what's|how much|how many|latest|current)\b", words):
        return "reading"
    return None


def _number(value: object) -> TypeGuard[int | float]:
    return (type(value) is int or type(value) is float) and abs(value) <= MAX_SAFE_INTEGER


def _label(value: object) -> TypeGuard[str]:
    return (isinstance(value, str) and bool(re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9. :/-]{0,23}", value))
            and not value.endswith(" ") and "  " not in value)


def plain_reading(board: object) -> str | None:
    """Only replace a lone stat or KPI, never a trend, change, action or board update."""
    if not isinstance(board, list) or len(board) != 1 or not isinstance(board[0], dict):
        return None
    block = board[0]
    if block.get("type") == "kpis" and block.keys() == {"type", "items"}:
        items = block["items"]
        if not isinstance(items, list) or len(items) != 1 or not isinstance(items[0], dict):
            return None
        item = items[0]
    elif block.get("type") == "stat":
        item = {k: v for k, v in block.items() if k != "type"}
    else:
        return None
    if item.keys() - {"label", "value", "unit"}:
        return None
    value, label, unit = item.get("value"), item.get("label"), item.get("unit", "")
    if (not _number(value) or not _label(label) or not isinstance(unit, str)
            or not re.fullmatch(r"[A-Za-z0-9%°./-]{0,12}", unit)):
        return None
    return f"{label}: {value} {unit}".rstrip()


def _axis(column: dict) -> str | None:
    label, unit = column.get("label"), column.get("unit")
    if not _label(label):
        return None
    if column.get("kind") == "number":
        if not isinstance(unit, str) or not re.fullmatch(r"[A-Za-z0-9%°./-]{1,12}", unit):
            return None
        return f"{label} ({unit})"
    return label if "unit" not in column else None


def _regular(xs: list[object]) -> bool:
    if not all(isinstance(x, str) and re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", x) for x in xs):
        return False
    try:
        days = [date.fromisoformat(str(x)) for x in xs]
    except ValueError:
        return False
    return days[0] < days[1] and len({b - a for a, b in zip(days, days[1:])}) == 1


def _chart(table: Block, question: Intent) -> Block | None:
    # Avoid hiding actions, filters, totals or row details. Never guess at aliases or silently drop a row.
    columns, rows = table.get("columns"), table.get("rows")
    if (table.keys() - {"type", "columns", "rows"} or not isinstance(columns, list) or len(columns) != 2
            or not isinstance(rows, list) or not 2 <= len(rows) <= 30):
        return None
    if not all(isinstance(c, dict) and _label(c.get("id")) and c.keys() <= {"id", "label", "kind", "unit"}
               for c in columns):
        return None
    x, y = columns
    xlabel, ylabel = _axis(x), _axis(y)
    if not xlabel or not ylabel or y.get("kind") != "number" or x["label"] == y["label"]:
        return None
    keys = {x["id"], y["id"]}
    if (not all(re.fullmatch(r"[a-z][a-z0-9-]*", k) for k in keys) or len(keys) != 2
            or keys & {"cells", "sources", "info"} or x["label"] == y["id"] or y["label"] == x["id"]):
        return None
    xs: list[object] = []
    ys: list[float | None] = []
    for row in rows:
        if isinstance(row, dict) and row.keys() == {"cells"}:
            row = row["cells"]
        if not isinstance(row, dict) or row.keys() != keys:
            return None
        a, b = row[x["id"]], row[y["id"]]
        field = "value" if x.get("kind") == "number" else "text"
        if isinstance(a, dict) and a.keys() == {field}:
            a = a[field]
        if isinstance(b, dict) and b.keys() == {"value"}:
            b = b["value"]
        if b is not None and not _number(b):
            return None
        xs.append(a)
        ys.append(b)
    observed = [v for v in ys if v is not None]
    if len(observed) < (2 if question == "comparison" else 3) or min(observed) == max(observed):
        return None
    chart: Block = {"type": "chart", "title": ylabel, "unit": y["unit"], "figure": False,
                    "xLabel": xlabel, "yLabel": ylabel}
    if question == "relationship" and x.get("kind") == "number":
        if None in ys or not all(_number(a) for a in xs) or len(set(xs)) < 2:
            return None
        points = [{"x": a, "y": b} for a, b in zip(xs, ys, strict=True)]
        return {**chart, "title": f"{ylabel} against {xlabel}", "kind": "scatter", "series": [{"points": points}]}
    if question in ("trend", "outlier") and x.get("kind") == "date" and _regular(xs):
        kind = "line"
    elif (question in ("comparison", "outlier") and x.get("kind") == "text" and None not in ys
          and all(_label(a) for a in xs) and len(set(xs)) == len(xs)):
        kind = "bar"
    else:
        return None
    if None in ys:
        chart["caveat"] = f"{len(observed)}/{len(ys)} rows have readings. Gaps are not zero."
    return {**chart, "kind": kind, "x": xs, "series": [{"name": y["label"], "data": ys}]}


def prefer_chart(blocks: list[Block], question: Intent | None) -> list[Block]:
    """Keep the finding and qualification open. The original table remains the sole full-data view."""
    if question in (None, "reading") or [b.get("type") for b in blocks] != ["text", "callout", "table", "source"]:
        return blocks
    finding, caveat, table, source = blocks
    chart = _chart(table, question)
    if not chart:
        return blocks
    full = {"type": "section", "title": "Full data", "collapsed": True, "children": [table]}
    return [finding, caveat, chart, full, source]

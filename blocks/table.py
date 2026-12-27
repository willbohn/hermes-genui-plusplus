"""table: columns and rows, sortable on Hermes Desktop."""

import re
from collections import Counter
from contextvars import ContextVar
from decimal import Decimal
from typing import Literal

from .common import CONTROL, MAX_STRING, has_text, md_escape, md_table, safe_text, table_cell
from .info_text import info_words

MAX_TABLE_ROWS = 12
COLUMN_KINDS = {"text", "number", "currency", "percent", "date", "badge", "link", "bar", "sources"}
AGGREGATE_OPS = {"sum": "Total", "avg": "Average", "min": "Minimum", "max": "Maximum", "count": "Count"}
NUMERIC = ("currency", "number", "percent", "bar")
Amount = Decimal | Literal["missing", "null", "unreadable", "conflict"]

# Portable Markdown fences the board's prose. Keep only writer-built table rows outside that fence.
export_tables: ContextVar[list[str] | None] = ContextVar("export_tables", default=None)


def _rows(header: list[str], rows: list[list[str]], full: bool) -> list[str]:
    lines = md_table(header, rows)
    tables = export_tables.get() if full else None
    if tables is None:
        return lines
    tables.append("\n".join(lines))
    return [f"See table {len(tables)} below."]


def column_id(raw: object) -> str:
    return re.sub(r"[^A-Za-z0-9_-]+", "-", raw.strip()).lower() if isinstance(raw, str) else ""


def is_structured(block: dict) -> bool:
    columns = block.get("columns")
    return (
        (isinstance(columns, list) and any(isinstance(c, dict) for c in columns))
        or block.get("filterable") is True
        or "page" in block
        or isinstance(block.get("aggregates"), list)
    )


def info_is_a_column(block: dict) -> bool:
    """Whether a structured table names one of its (first 8) columns "info", with the id read the way the web reader
    reads it (web/src/blocks/table/read.ts readStructuredColumns): `id` (else `key`) trimmed, each run of
    other characters made "-", lower case. A row's `info` is then that column's cell, not details.

    [{"id": "shop"}, {"id": "Info"}] → True;  [{"id": "info notes"}] → False ("info-notes")
    """
    columns = block.get("columns")
    if not isinstance(columns, list):
        return False
    for column in columns[:8]:
        if not isinstance(column, dict):
            continue
        raw = column.get("id") if column.get("id") is not None else column.get("key")
        if column_id(raw) == "info":
            return True
    return False


def check_structured(block: dict, path: str) -> list[tuple[str, str]]:
    columns, rows = block.get("columns"), block.get("rows")
    if not isinstance(columns, list) or not columns or len(columns) > 8:
        return [(path, "a structured table needs 1-8 columns")]
    if not isinstance(rows, list) or not rows or len(rows) > 30:
        return [(path, "a structured table needs 1-30 rows")]
    ids = set()
    problems = []
    for i, column in enumerate(columns):
        if not isinstance(column, dict):
            problems.append((f"{path}.columns.{i}", "column needs id and label"))
            continue
        cid = column_id(column.get("id"))
        if not cid or cid in ids:
            problems.append((f"{path}.columns.{i}", "column id is missing or used twice"))
        else:
            ids.add(cid)
        if column.get("kind") is not None and column["kind"] not in COLUMN_KINDS:
            problems.append((f"{path}.columns.{i}", "unknown column kind"))
    if "page" in block:
        page = block["page"]
        if not (isinstance(page, int) and 1 <= page <= 10):
            problems.append((path, "page must be 1 to 10"))
    for i, aggregate in enumerate(block.get("aggregates") or []):
        if not isinstance(aggregate, dict) or aggregate.get("op") not in AGGREGATE_OPS:
            problems.append((f"{path}.aggregates.{i}", "aggregate op is sum, avg, min, max or count"))
    return problems


def check_table(block: dict, path: str) -> list[tuple[str, str]]:
    """Columns (up to 8) and rows (up to 30), no row wider than the columns; rows may also be objects keyed by
    column name.

    columns = ["A", "B"], rows[1] = ["1", "2", "3"] → [("0.rows.1", "row has 3 cells, table has 2 columns")]

    `interactive` is a word of the structured form. A plain table that carries it is checked as the plain table it
    is, exactly as the web reader reads it (which drops the word), so the check never refuses what the reader draws.
    """
    if is_structured(block):
        return check_structured(block, path)
    columns = block.get("columns")
    rows = block.get("rows")
    if not isinstance(columns, list) or not columns:
        return [(path, "table needs columns")]
    if len(columns) > 8:
        return [(path, "a table holds at most 8 columns")]
    if not isinstance(rows, list) or not rows:
        return [(path, "table needs rows")]
    if len(rows) > 30:
        return [(path, "a table holds at most 30 rows")]
    problems = []
    for i, row in enumerate(rows):
        if isinstance(row, dict):
            continue
        if not isinstance(row, list):
            problems.append((f"{path}.rows.{i}", "row must be a list of cells"))
        elif len(row) > len(columns):
            problems.append((f"{path}.rows.{i}", f"row has {len(row)} cells, table has {len(columns)} columns"))
    return problems


def _amount(raw: object) -> Amount:
    if raw is None:
        return "null"
    if isinstance(raw, str):
        raw = raw.strip(" \t\r\n")
        if not re.fullmatch(r"[+-]?(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]+)?", raw):
            return "unreadable"
        raw = raw.replace(",", "")
    elif isinstance(raw, bool) or not isinstance(raw, (int, float)):
        return "unreadable"
    value = Decimal(str(raw))
    return value if value.is_finite() and value.copy_abs() <= 2**53 - 1 else "unreadable"


def _resolve(candidates: list[object], *, malformed: bool) -> Amount:
    """Read all aliases before choosing. A nested null can coexist with a flat amount, not override it."""
    if not candidates:
        return "unreadable" if malformed else "missing"
    amounts: set[Amount] = {"unreadable"} if malformed else set()
    for cell in candidates:
        fields = [cell[k] for k in ("value", "number") if k in cell] if isinstance(cell, dict) else []
        amounts.update(_amount(v) for v in fields or [cell])
    amounts.discard("null")
    if not amounts:
        return "null"
    return amounts.pop() if len(amounts) == 1 else "conflict"


def _cell(value: object, full: bool) -> str:
    """Keep one physical line per record without flattening whitespace or interpreting cell markup."""
    if not full:
        return table_cell(value)
    if isinstance(value, bool):
        return "Yes" if value else "No"
    if isinstance(value, float) and Decimal(str(value)).is_finite():
        return str(value)
    if not isinstance(value, str):
        return table_cell(value)
    text = md_escape(value).replace("&", "&amp;").replace("|", "\\|")
    text = re.sub(r"([*`~_])", r"\\\1", text)
    return CONTROL.sub("", text.replace("\r", "&#13;").replace("\n", "&#10;").replace("\t", "&#9;"))


def _display(value: Amount, column: dict, full: bool) -> str:
    if isinstance(value, str):
        return value
    unit = _cell(column.get("unit"), full)
    digits = f"{value.copy_abs():,.12f}".rstrip("0").rstrip(".")
    if full and Decimal(digits.replace(",", "")) != value.copy_abs():
        digits = str(value.copy_abs())
    elif value and digits == "0":
        digits = str(value.copy_abs().normalize())
    sign = "-" if value < 0 else ""
    if unit and unit[0] in "$₹€£¥":
        suffix = " Cr" if unit[1:] == "Cr" else unit[1:]
        return f"{sign}{unit[0]}{digits}{suffix}"
    if not unit and column.get("kind") == "percent":
        unit = "%"
    return f"{sign}{digits}" + (unit if unit in ("", "%") else f" {unit}")


def _cell_field(cell: dict, *keys: str) -> object:
    """Match the board's first nonblank string without trimming it. Keep 0 and False as fallbacks."""
    values = [cell.get(k) for k in keys]
    for value in values:
        if has_text(value):
            return value
    return next((v for v in values if isinstance(v, int | float)), None)


def _text_cell(row: dict, column: dict, candidates: list[object], full: bool) -> str:
    cell = next((v for v in candidates if v is not None), None)
    if column.get("kind") == "sources":
        metadata = row.get("sources")
        if metadata is None:
            metadata = row.get("sourceIds")
        sources = list(metadata) if isinstance(metadata, list) else []
        for value in candidates:
            if isinstance(value, list) and value is metadata:
                continue  # A column named sources can match the row's own list.
            sources.extend(value if isinstance(value, list) else [value])
        labels = (_cell(_cell_field(s, "label", "name", "title") if isinstance(s, dict) else s, full)
                  for s in sources)
        return ", ".join(label for label in labels if label)
    if isinstance(cell, dict):
        cell = _cell_field(cell, "text", "label", "value", "number")
    return _cell(cell, full)


def _with_notes(shown: str, candidates: list[object], *, gap: bool) -> str:
    """Match Expand/Copy for gaps. A readable amount only needs its explicit annotation."""
    keys = ("text", "label", "value", "number") if gap else ("text", "label")
    words = [shown]
    for item in candidates:
        if isinstance(item, dict):
            text = next((item[k] for k in keys if has_text(item.get(k))), None)
        elif gap:
            text = item
        else:
            continue
        if has_text(text) and (note := _cell(text, full=True)):
            words.append(note)
    return " · ".join(dict.fromkeys(words))


def _footer(column: dict, cells: list[Amount], aggregate: dict, full: bool) -> str:
    op = aggregate["op"]
    values = [v for v in cells if isinstance(v, Decimal)]
    gaps = Counter(v for v in cells if isinstance(v, str))
    name = _cell(column.get("label") or column["id"], full)
    label = AGGREGATE_OPS[op]
    scope = "All rows"
    if gaps:
        reasons = ", ".join(f"{n} {reason}" for reason, n in gaps.items())
        scope += f"; {len(values)} of {len(cells)}, {gaps.total()} omitted ({reasons})"
        status = "Withheld" if not values or "conflict" in gaps else "Subtotal"
        label = status if op == "sum" else f"{status} · {label}"
    else:
        custom = safe_text(aggregate.get("label"), None if full else 40)
        if custom and custom not in (name, label):
            label = f"{custom} · {label}"
    if op == "count":
        label += f": {len(values)}"
    elif values and "conflict" not in gaps:
        total = sum(values, Decimal(0))
        value = {"sum": total, "avg": total / len(values), "min": min(values), "max": max(values)}[op]
        label += f": {_display(value, column, full)}"
    elif op == "sum":
        label += " · Sum"
    return f"_{name} · {label} ({scope})_"


def text_structured(block: dict, *, full: bool = False) -> str:
    columns = [c for c in block.get("columns", []) if isinstance(c, dict)]
    rows = block.get("rows", [])
    ids = [column_id(c.get("id")) for c in columns]
    if not columns or not rows or not all(ids) or len(set(ids)) != len(ids):
        return ""
    aggregates = [a for a in block.get("aggregates") or [] if isinstance(a, dict) and a.get("op") in AGGREGATE_OPS]
    targets = {column_id(a.get("column")) for a in aggregates}
    amounts: dict[str, list[Amount]] = {cid: [] for cid in ids}
    cells: list[list[str]] = []
    for raw in rows:
        row = raw if isinstance(raw, dict) else {}
        nested = row.get("cells", {})
        candidates: dict[str, list[object]] = {cid: [] for cid in ids}
        conflicts = set()
        if isinstance(raw, list):
            for cid, item in zip(ids, raw, strict=False):
                candidates[cid].append(item)
        # A malformed container affects amounts, but isn't a cell that can hide a flat label.
        malformed = not isinstance(nested, dict)
        for source in (row,) if malformed else (nested, row):
            for key, item in source.items():
                if source is row and key == "cells":
                    continue
                owners = [cid for cid, col in zip(ids, columns, strict=True)
                          if column_id(key) == cid or key == col.get("label")]
                if len(owners) > 1:
                    conflicts.update(owners)
                for cid in owners:
                    candidates[cid].append(item)
        line = []
        for cid, column in zip(ids, columns, strict=True):
            numeric = column.get("kind") in NUMERIC
            if numeric or cid in targets:
                amount = "conflict" if cid in conflicts else _resolve(candidates[cid], malformed=malformed)
                amounts[cid].append(amount)
                if numeric:
                    shown = _display(amount, column, full)
                    if full:
                        shown = _with_notes(shown, candidates[cid], gap=isinstance(amount, str))
                    line.append(shown)
                    continue
            line.append(_text_cell(row, column, candidates[cid], full))
        cells.append(line)
    names = [_cell(c.get("label") or c.get("id"), full) for c in columns]
    caption = safe_text(block.get("caption") or block.get("title"), None if full else MAX_STRING)
    shown = cells if full else cells[:MAX_TABLE_ROWS]
    lines = ([f"**{caption}**"] if caption else []) + _rows(names, shown, full)
    if not info_is_a_column(block):
        for i, line in enumerate(shown):
            if isinstance(rows[i], dict) and (details := info_words(rows[i])):
                label = line[0] or f"Row {i + 1}"
                lines.append(f"\n{label}:{details}" if full else f"  - {label}: {details}")
    if len(rows) > len(shown):
        lines.append(f"_({len(rows) - len(shown)} more rows)_")
    for aggregate in aggregates:
        cid = column_id(aggregate.get("column"))
        if cid in ids:
            lines.append(_footer(columns[ids.index(cid)], amounts[cid], aggregate, full))
        else:
            lines.append("_Withheld (unknown column)_")
    return "\n".join(lines)


def text_table(block: dict, *, full: bool = False) -> str:
    """Only chat previews stop at 12 rows. Downloads use every saved row.

    rows may be cell lists or objects keyed by column name: {"A": 1, "B": 2.5} → "| 1 | 2.5 |". A cell written as
    null is a value nobody knows and prints a dash; a column an object row doesn't carry prints blank.
    """
    if is_structured(block):
        return text_structured(block, full=full)
    names, rows = block.get("columns"), block.get("rows")
    if not isinstance(names, list) or not names or not isinstance(rows, list) or not rows:
        return ""
    names = names[:8]
    columns = [_cell(c, full) for c in names]

    def value(v: object) -> str:
        return "–" if v is None else _cell(v, full)

    cells = []
    ambiguous = False
    headers = [name for name in names if isinstance(name, str)]
    for row in rows if full else rows[:MAX_TABLE_ROWS]:
        if isinstance(row, dict):
            # Exact keys own their columns, even when the value is null. Only unique aliases can fill gaps.
            resolved = dict(row)
            counts = Counter(k.lower() for k in row if isinstance(k, str))
            for key in row:
                if not isinstance(key, str) or key in headers:
                    continue
                matches = [name for name in headers if name.lower() == key.lower()]
                if not matches:
                    continue
                if len(matches) == 1 and counts[key.lower()] == 1:
                    resolved[matches[0]] = row[key]
                else:
                    ambiguous = True
            cells.append([value(resolved[c]) if isinstance(c, str) and c in resolved else "" for c in names])
        elif isinstance(row, list):
            cells.append([value(v) for v in row])
    caption = safe_text(block.get("caption") or block.get("title"), None if full else MAX_STRING)
    lines = ([f"**{caption}**"] if caption else []) + _rows(columns, cells, full)
    if full and ambiguous:
        lines.insert(0, "**Incomplete Markdown: ambiguous table keys. Check the saved JSON.**\n")
    if not full and len(rows) > MAX_TABLE_ROWS:
        lines.append(f"_({len(rows) - MAX_TABLE_ROWS} more rows)_")
    return "\n".join(lines)

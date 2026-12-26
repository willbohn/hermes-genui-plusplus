"""Check the hand-written table answers against the raw examples, independently of either renderer."""

import json
import re
from decimal import Decimal
from pathlib import Path
from typing import Literal, NotRequired, TypedDict

import pytest


class Column(TypedDict):
    id: str
    label: str
    kind: str
    unit: NotRequired[str]


class Table(TypedDict):
    type: str
    columns: list[Column]
    rows: list[dict[str, object]]
    aggregates: list[dict[str, str]]
    filterable: NotRequired[bool]


class Scope(TypedDict):
    query: str
    indices: list[int]
    expected: dict[str, object]


class Case(TypedDict):
    name: str
    block: Table
    cells: list[Decimal | int | str]
    all: dict[str, object]
    filters: NotRequired[list[Scope]]


CORPUS = Path(__file__).parents[1] / "fixtures" / "table.corpus.json"
CASES: list[Case] = json.loads(CORPUS.read_text(encoding="utf-8"), parse_float=Decimal)
Gap = Literal["missing", "null", "unreadable", "conflict"]


def column_id(key: str) -> str:
    return re.sub(r"[^A-Za-z0-9_-]+", "-", key.strip()).lower()


def amount(raw: object) -> Decimal | Gap:
    if raw is None:
        return "null"
    if isinstance(raw, bool) or not isinstance(raw, (int, Decimal, str)):
        return "unreadable"
    if isinstance(raw, str):
        raw = raw.strip(" \t\r\n")
        if not re.fullmatch(r"[+-]?(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]+)?", raw):
            return "unreadable"
        raw = raw.replace(",", "")
    value = Decimal(raw)
    return value if value.is_finite() and value.copy_abs() <= 2**53 - 1 else "unreadable"


def resolve(row: dict[str, object], columns: list[Column], target: str) -> Decimal | Gap:
    nested = row.get("cells", {})
    candidates: set[Decimal | Gap] = set()
    if not isinstance(nested, dict):
        candidates.add("unreadable")
        nested = {}
    for source in (row, nested):
        for key, raw in source.items():
            if source is row and key == "cells":
                continue
            owners = [c for c in columns if column_id(key) == column_id(c["id"]) or key == c["label"]]
            if not any(column_id(c["id"]) == target for c in owners):
                continue
            if len(owners) != 1:
                return "conflict"
            if isinstance(raw, dict):
                fields = [raw[k] for k in ("value", "number") if k in raw]
                candidates.update(amount(v) for v in fields or [raw])
            else:
                candidates.add(amount(raw))
    if not candidates:
        return "missing"
    candidates.discard("null")
    if not candidates:
        return "null"
    return candidates.pop() if len(candidates) == 1 else "conflict"


def summary(cells: list[Decimal | Gap]) -> dict[str, object]:
    numbers = [x for x in cells if isinstance(x, Decimal)]
    omitted = len(cells) - len(numbers)
    if not numbers or "conflict" in cells:
        return dict(status="withheld", omitted=omitted, count=len(numbers), sum=None, avg=None, min=None, max=None)
    total = sum(numbers)
    return dict(status="subtotal" if omitted else "total", omitted=omitted, count=len(numbers),
                sum=total, avg=total / len(numbers), min=min(numbers), max=max(numbers))


@pytest.mark.parametrize("case", CASES, ids=[case["name"] for case in CASES])
def test_table_answers(case: Case) -> None:
    table = case["block"]
    assert table["type"] == "table"
    aggregate, = table["aggregates"]
    assert aggregate["op"] == "sum"
    target = column_id(aggregate["column"])
    column, = [c for c in table["columns"] if column_id(c["id"]) == target]
    assert column["kind"] == "currency" and column["label"] and column.get("unit")
    cells: list[Decimal | Gap] = [resolve(row, table["columns"], target) for row in table["rows"]]
    assert not any(isinstance(x, bool) for x in case["cells"])
    assert cells == case["cells"]
    assert summary(cells) == case["all"]
    for scope in case.get("filters", []):
        assert table.get("filterable") is True
        indices = [i for i, row in enumerate(table["rows"]) if scope["query"] in str(row["shop"])]
        assert indices == scope["indices"]
        assert summary([cells[i] for i in indices]) == scope["expected"]


def test_mixed_spend_anchor() -> None:
    mixed = next(case for case in CASES if case["name"] == "mixed")
    assert mixed["block"]["rows"] == [{"cells": {"spend": {"value": 1200}}}, {"spend": 1800}]
    assert mixed["cells"] == [1200, 1800]
    assert mixed["all"]["status"] == "total"
    assert mixed["all"]["sum"] == 3000

"""Coverage for report producers. Only an explicit schedule identifies absent slots."""

import math
import re
from collections import Counter
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from fractions import Fraction
from typing import Literal

from ..blocks.common import MAX_STRING
from .check import MAX_BLOCKS

MAX_SAFE_INTEGER = 2**53 - 1


@dataclass(frozen=True)
class Slot:
    key: str
    value: float | None
    state: Literal["observed", "null", "absent", "duplicate"]


@dataclass(frozen=True)
class Coverage:
    slots: tuple[Slot, ...]
    expected: int | None

    @property
    def observed(self) -> int:
        return sum(s.state == "observed" for s in self.slots)

    @property
    def complete(self) -> bool:
        return self.observed > 0 and self.observed == self.expected


def _identifier(key: str) -> None:
    # Short literal identifiers keep the warning and its subject together even in the chat fallback.
    if not isinstance(key, str) or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9.:-]{0,39}", key):
        raise ValueError("Expected a short service or slot identifier")


def measure(samples: Sequence[tuple[str, float | None]], *, expected: Sequence[str] | int | None = None) -> Coverage:
    """Count unambiguous readings. No schedule means no alignment, even with a denominator."""
    by_key: dict[str, Slot] = {}
    for key, value in samples:
        _identifier(key)
        if value is not None and not (
            type(value) is int and abs(value) <= MAX_SAFE_INTEGER or type(value) is float and math.isfinite(value)
        ):
            raise ValueError("Expected a finite measurement or null")
        if key in by_key:
            by_key[key] = Slot(key, None, "duplicate")
        else:
            by_key[key] = Slot(key, value, "null" if value is None else "observed")

    if isinstance(expected, (tuple, list)):
        for key in expected:
            _identifier(key)
        keys = set(expected)
        if len(keys) != len(expected) or not keys.issuperset(by_key):
            raise ValueError("Repeated schedule key or observation outside the schedule")
        slots = tuple(by_key.get(key, Slot(key, None, "absent")) for key in expected)
        return Coverage(slots, len(expected))
    if expected is not None and (type(expected) is not int or not len(by_key) <= expected <= MAX_SAFE_INTEGER):
        raise ValueError("Expected a safe integer at least as large as the number of distinct slots")
    return Coverage(tuple(by_key.values()), expected)


def _summary(name: str, result: Coverage) -> str:
    n, total = result.observed, result.expected
    counts = Counter(s.state for s in result.slots)
    unplaced = total - len(result.slots) if total else 0
    counts["absent"] += unplaced
    gaps = [f"{counts[state]} {state}" for state in ("null", "duplicate", "absent") if counts[state]]
    if unplaced:
        gaps.append("positions unknown")
    if total is None:
        noun = "reading" if n == 1 else "readings"
        text = f"{name}: {n} {noun}. Warning: coverage unknown"
    elif not total:
        return f"{name}: no readings expected."
    else:
        # The fraction is authoritative. Never round a gap away to 100%.
        percent, remainder = divmod(100 * n, total)
        text = f"{name}: {n}/{total} expected readings"
        if not remainder:
            text += f" ({percent}%)"
        if gaps:
            text += ". Warning: " + ", ".join(gaps)
        return text + "."
    return text + (", " + ", ".join(gaps) if gaps else "") + "."


def _finding(results: dict[str, Coverage], scheduled: bool, comparable: bool, unit: str) -> str:
    if not results:
        return "Ranking withheld. No services supplied."
    if not all(r.complete for r in results.values()):
        return "Ranking withheld. Coverage is incomplete or unknown."
    if not scheduled or len(results) < 2 or any(len(r.slots) < 2 for r in results.values()):
        return "Ranking withheld. Need two services and a shared schedule with at least two slots."
    if comparable is not True:
        return "Ranking withheld. The producer has not confirmed comparability."

    changes: dict[str, Fraction] = {}
    for name, result in results.items():
        first, last = result.slots[0], result.slots[-1]
        # Compare the displayed decimal values without float subtraction changing a tie.
        changes[name] = Fraction(str(last.value)) - Fraction(str(first.value))
    largest = max(changes.values())
    if largest <= 0:
        return "No service increased from the first to the last scheduled reading."
    winners = [name for name, change in changes.items() if change == largest]
    if len(winners) != 1:
        return "Ranking withheld. Several services share the largest increase."
    name = winners[0]
    slots = results[name].slots
    return (
        f"Largest increase from {slots[0].key} to {slots[-1].key}: {name} "
        f"({slots[0].value} to {slots[-1].value} {unit})."
    )


def comparison(
    panels: Mapping[str, Sequence[tuple[str, float | None]]],
    *,
    unit: str,
    expected: Sequence[str] | int | None = None,
    comparable: bool = False,
) -> list[dict[str, str]]:
    """Produce ordinary visible text blocks. A producer may veto a comparison, never override gaps."""
    _identifier(unit)
    results: dict[str, Coverage] = {}
    for name, samples in panels.items():
        _identifier(name)
        results[name] = measure(samples, expected=expected)
    lines = [_finding(results, isinstance(expected, (tuple, list)), comparable, unit)]
    for name in sorted(results, key=lambda name: results[name].complete):
        lines.append(_summary(name, results[name]))
    for name, result in results.items():
        prefix = f"{name} ({unit}): "
        line = prefix
        for slot in result.slots:
            item = f"{slot.key} {slot.state if slot.value is None else slot.value}"
            if len(line) + len(item) + 2 > MAX_STRING:
                lines.append(line)
                line = prefix
            line += (", " if line != prefix else "") + item
        if line != prefix:
            lines.append(line)
    if len(lines) > MAX_BLOCKS:
        raise ValueError("Comparison exceeds the board limit")
    return [{"type": "text", "text": line} for line in lines]

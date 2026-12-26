# Measurement coverage in a service comparison

The API service went from 0 to 12 ms. Can we rank it against the web service? Not in this sample.
Only two of its four scheduled readings are usable. The report opens with these two lines:

> Ranking withheld. Coverage is incomplete or unknown.
>
> api: 2/4 expected readings (50%). Warning: 1 null, 1 absent.

The internal Python helper in [coverage.py](coverage.py) builds ordinary `text` blocks. It does not change
existing boards, register a tool, or check claims in arbitrary prose. The same blocks carry the finding,
coverage warnings, and labeled values into the board and chat fallback. No expansion is needed.

```python
from hermes_genui.core.coverage import comparison

blocks = comparison(
    {
        "api": [("before", 0), ("one", None), ("after", 12)],
        "web": [("before", 3), ("one", 4), ("two", 5), ("after", 6)],
    },
    expected=["before", "one", "two", "after"], unit="ms", comparable=True,
)
```

## What the producer supplies

Include every service in scope, even one with an empty list. Use pairs, not a dictionary of readings:
repeated keys matter. Keep the original rows for audit. The projection marks ambiguous slots rather than
choosing a value. Use short identifiers for service, slot, and unit (1 to 40 ASCII letters or digits,
with dots, colons, or hyphens allowed after the first character).

The producer chooses the metric, common unit, time window, and schedule order. Set `comparable=True` only
if the series measure the same thing under comparable conditions and the first-to-last difference answers
the question. Leave it off if a change in sampling method, population, or other limitation makes the
comparison misleading. The renderer cannot establish that judgment from the numbers.

## What the report computes

`measure(samples, expected=...)` returns the usable count, expected count, and slots for one service.
A single finite number counts, including zero. A reported `None` is `null`. A repeated key is one
`duplicate` slot, even for identical values. Neither counts. Both break a series, as does an `absent` slot.
Never connect observations across a gap.

| Expected input | Result |
| --- | --- |
| Ordered list or tuple of unique keys | Follow that order. Mark every omitted key absent, even if no readings arrived. |
| Positive integer | Count absent slots but do not invent their positions. Keep input order. |
| Omitted or `None` | Coverage unknown. No inferred cadence, absent count, or percentage. |
| Empty schedule or zero | No readings expected. No percentage or ranking. |

Coverage is usable slots divided by expected slots. Only exact whole percentages accompany the fraction.
An inconsistent baseline, an unknown scheduled key, or an invalid value raises `ValueError`. Integers must
be within the exact JavaScript range (absolute value at most 2^53 minus 1). Booleans are not numbers.

`comparison` requires at least two complete services on the same explicit schedule of at least two slots
and the producer's confirmation before naming a unique largest positive increase. It compares the displayed
decimal endpoints, not relative growth or statistical significance. Ties never select a winner. The finding
does not attribute a cause. Warnings come before complete summaries and values. A report over 40 blocks
raises `ValueError`. Long chat previews can still omit later blocks.

Run the [synthetic cases](../tests/core/test_coverage.py) with the [Python checks](../CONTRIBUTING.md#checks)
by replacing the final `tests` argument with `tests/core/test_coverage.py`.

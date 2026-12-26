"""Coverage facts and the ordinary blocks shared by visual and text reports."""

import importlib

import pytest

from conftest import load_plugin_package

load_plugin_package()
coverage = importlib.import_module("hermes_genui.core.coverage")
fallback = importlib.import_module("hermes_genui.hooks.text_fallback")
check = importlib.import_module("hermes_genui.core.check")

SCHEDULE = ("before", "one", "two", "after")


def test_scheduled_gaps_are_not_zeros_or_interpolated() -> None:
    result = coverage.measure((("after", 12), ("one", None), ("before", 0)), expected=SCHEDULE)
    assert result.observed == 2 and result.expected == 4
    assert [(s.key, s.value, s.state) for s in result.slots] == [
        ("before", 0, "observed"),
        ("one", None, "null"),
        ("two", None, "absent"),
        ("after", 12, "observed"),
    ]
    assert not result.complete


def test_repeats_are_ambiguous_even_if_values_agree() -> None:
    for repeat in (4, 5, None):
        result = coverage.measure((("one", 4), ("one", repeat), ("two", 0)), expected=("one", "two"))
        assert result.slots[0] == coverage.Slot("one", None, "duplicate")
        assert result.observed == 1 and not result.complete


def test_no_schedule_means_no_invented_slots() -> None:
    rows = (("Monday", 7), ("Friday", None))
    unknown = coverage.measure(rows)
    counted = coverage.measure(rows, expected=4)
    assert unknown.expected is None and not unknown.complete
    assert counted.expected == 4 and counted.observed == 1 and not counted.complete
    assert counted.slots == unknown.slots and len(counted.slots) == 2
    assert coverage.measure((), expected=0).complete is False
    assert coverage.measure((), expected=()).complete is False
    assert [s.state for s in coverage.measure((), expected=SCHEDULE).slots] == ["absent"] * 4


@pytest.mark.parametrize("expected", [True, -1, 0, 1.0, "a", ("a", "a"), ("b",), ("",)])
def test_reject_contradictory_baselines(expected: object) -> None:
    with pytest.raises(ValueError):
        coverage.measure((("a", 8),), expected=expected)


@pytest.mark.parametrize("value", [True, "0", float("nan"), float("inf")])
def test_bad_values_cannot_make_a_series_complete(value: object) -> None:
    with pytest.raises(ValueError):
        coverage.measure((("a", value),), expected=1)


def test_half_coverage_blocks_a_winner_in_board_and_chat() -> None:
    panels = {
        "api": (("before", 0), ("one", None), ("after", 12)),
        "web": tuple(zip(SCHEDULE, (3, 4, 5, 6), strict=True)),
    }
    blocks = coverage.comparison(panels, expected=SCHEDULE, comparable=True, unit="ms")
    assert not check.check_blocks(blocks)
    assert blocks[0]["type"] == "text"
    assert blocks[0]["text"] == "Ranking withheld. Coverage is incomplete or unknown."
    assert blocks[1] == {"type": "text", "text": "api: 2/4 expected readings (50%). Warning: 1 null, 1 absent."}
    chat = fallback.blocks_as_text(blocks)
    assert chat.startswith(blocks[0]["text"] + "\n\n" + blocks[1]["text"])
    assert "web: 4/4 expected readings (100%)" in chat
    assert "api (ms): before 0, one null, two absent, after 12" in chat
    assert "Largest increase" not in chat


def test_unknown_and_empty_have_no_percentage_or_ranking() -> None:
    for expected, reason in [(None, "coverage unknown"), (0, "no readings expected"), ((), "no readings expected")]:
        blocks = coverage.comparison({"api": (), "web": ()}, expected=expected, comparable=True, unit="ms")
        text = fallback.blocks_as_text(blocks)
        assert "Ranking withheld" in text and reason in text and "%" not in text
    assert "No services" in fallback.blocks_as_text(coverage.comparison({}, unit="ms"))


def test_count_only_cannot_locate_missing_readings() -> None:
    blocks = coverage.comparison({"api": (("x", 0), ("x", 1)), "web": ()}, expected=2, unit="ms")
    text = fallback.blocks_as_text(blocks)
    assert "api: 0/2 expected readings (0%). Warning: 1 duplicate, 1 absent" in text
    assert "web: 0/2 expected readings (0%). Warning: 2 absent" in text
    assert "positions unknown" in text and "x duplicate" in text


def test_full_coverage_does_not_establish_comparability() -> None:
    panels = {"api": (("before", 0), ("after", 8)), "web": (("before", 10), ("after", 12))}
    order = ("before", "after")
    for expected, comparable in [(order, False), (order, "yes"), (2, True), (None, True)]:
        blocks = coverage.comparison(panels, expected=expected, comparable=comparable, unit="ms")
        assert "Ranking withheld" in blocks[0]["text"]
        assert "Largest increase" not in fallback.blocks_as_text(blocks)
    blocks = coverage.comparison(panels, expected=order, comparable=True, unit="ms")
    assert blocks[0]["text"] == "Largest increase from before to after: api (0 to 8 ms)."


def test_missing_series_warns_immediately_even_when_last() -> None:
    panels = {"web": (("first", 2), ("last", 3)), "api": ()}
    blocks = coverage.comparison(panels, unit="ms", expected=["first", "last"], comparable=True)
    assert blocks[1]["text"] == "api: 0/2 expected readings (0%). Warning: 2 absent."
    assert "first absent, last absent" in fallback.blocks_as_text(blocks)


def test_projection_respects_chat_field_and_board_limits() -> None:
    readings = tuple((f"slot-{i}", i) for i in range(60))
    blocks = coverage.comparison({"web": readings}, expected=61, unit="ms")
    assert not check.check_blocks(blocks)
    assert "slot-59 59" in fallback.blocks_as_text(blocks)
    assert all(len(b["text"]) <= 300 for b in blocks)
    with pytest.raises(ValueError):
        coverage.comparison({f"web-{i}": readings for i in range(20)}, unit="ms")
    with pytest.raises(ValueError):
        coverage.comparison({"api": (("before", 10**400),)}, unit="ms")


def test_ties_and_decreases_do_not_pick_arbitrary_winners() -> None:
    panels = {"api": (("x", 0.1), ("y", 0.3)), "web": (("x", 0), ("y", 0.2))}
    for order, message in [(("x", "y"), "share the largest increase"), (("y", "x"), "No service increased")]:
        blocks = coverage.comparison(panels, unit="ms", expected=order, comparable=True)
        assert message in blocks[0]["text"]


def test_unknown_baseline_reports_only_what_arrived() -> None:
    blocks = coverage.comparison({"api": (("Mon", 0), ("Fri", None))}, unit="ms")
    text = fallback.blocks_as_text(blocks)
    assert "1 reading. Warning: coverage unknown, 1 null" in text
    assert "%" not in text and "absent" not in text
    assert "Mon 0, Fri null" in text


def test_duplicate_prevents_a_winner_even_with_producer_confirmation() -> None:
    panels = {"api": (("x", 0), ("x", 0), ("y", 10)), "web": (("x", 1), ("y", 2))}
    blocks = coverage.comparison(panels, unit="ms", expected=("x", "y"), comparable=True)
    assert "Ranking withheld" in blocks[0]["text"] and "1 duplicate" in blocks[1]["text"]
    assert "Largest increase" not in fallback.blocks_as_text(blocks)

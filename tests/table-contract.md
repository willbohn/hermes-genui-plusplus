# Structured table totals

The [shared examples](fixtures/table.corpus.json) specify the expected answers for numeric columns in
structured object rows. In `mixed`, `{"cells":{"spend":{"value":1200}}}`
and `{"spend":1800}` are two rows. Both must appear under **Spend**. The total is **$3,000**, never $1,200.

## One amount per row and column

- Use the declared column ID for aggregates. Trim it, replace each run outside `[A-Za-z0-9_-]` with `-`,
  then lowercase it. `Net Spend` and `net-spend` refer to the same ID. Refuse missing or duplicate IDs
  after normalization. Withhold an aggregate for an unknown ID rather than choosing a column by position.
- Check both the row and its `cells` object for each column. Match a key by normalized ID or exact,
  case-sensitive label, including any leading or trailing spaces. Trimming a heading for display doesn't
  change its key. If one key matches two columns, mark a conflict for both. Ignore unrelated keys.
  The outer `cells` key is the container, not a value. A malformed container counts as unreadable
  for calculations but does not hide flat labels. For example, `{"cells":[],"shop":"East"}` shows
  `East` beside `unreadable`. With `"cells":{}` instead, the amount is `missing`.
- Read a scalar directly or use the object's `value` or `number`. Check both if present. `text` is for
  display, never a source of amounts. Keep the column label and unit. Don't infer units from strings.
- Accept finite JSON numbers and strings that match a decimal in full, within ±9,007,199,254,740,991. Trim spaces, tabs,
  CR and LF. Allow an optional `+` or `-`, ASCII digits and an optional decimal point followed by digits.
  Commas are optional thousands separators only (`1,200.50`, not `1,2`). No exponents in strings,
  currency symbols, percentages, booleans, empty strings, arrays or partial parses. Compare amounts
  before display rounding. The examples use small, exactly representable values, not a general money format.
- A row with no matching key is `missing`. An explicit `null` is unknown, not zero. Ignore nulls if
  another candidate exists. If only nulls remain, mark `null`. If every non-null candidate is invalid,
  mark `unreadable`. Equal numeric candidates count once. Different numbers, or a number alongside
  unreadable input, mean `conflict`. Neither key order nor nesting breaks ties. Identical **rows** count
  separately. These rules apply to parsed objects, not repeated member names lost during JSON decoding.

Keep every row and show gaps and conflicts where the amount would be. Do not turn a gap into zero or
silently discard a row whose only cell is unknown.

## Which rows count

Chat and full downloads use all source rows, even when a preview ends early. A filtered view names the
filter and uses every match across pages. A nonmatch isn't an omission. Clearing the filter restores the
all-row result. `count` counts readable amounts, including zero. `omitted` counts the other rows in scope.
Use `count` as the denominator for `avg`. Keep units for `sum`, `avg`, `min` and `max`, never for `count`.
On a text column, the statistic still counts amounts, not names. For example, `East` and `West` remain
visible in the table and files even though neither contributes an amount to the count.

| Condition in scope | Status | What readers see |
| --- | --- | --- |
| Every row has an amount and at least one row matches | `total` | Full result for the named scope |
| Some amounts, some gaps, no conflict | `subtotal` | **Subtotal**, readable count, denominator, omissions and reasons beside the result, even if the supplied label says “Total” |
| Any conflict, no readable amounts or no matches | `withheld` | Reason and coverage, but no sum, average, minimum or maximum. A count of zero is not a sum of zero. |

The same coverage warning applies to every partial statistic. For `filtered`, all shops give a $30 subtotal
(3 of 4, 1 null). East gives a $20 subtotal (2 of 3, 1 null), west gives a $10 total (1 of 1), and north has
no matches. If a surface cannot show the qualification, withhold the amount.

## What the downloads contain

Markdown includes every structured row and the all-row statistics, even when chat previews only 12 rows.
The CSV has one record per source row, in source order, without a computed footer. Units go in the header
(`Spend ($)`), amounts stay unformatted, and gaps carry their reason. Spreadsheet safeguards still apply to
signed numbers. JSON keeps the stored board, including the original inputs and aggregate definitions.
A `sources` column lists the row's sources once, followed by any separate sources in the cell.
A local search changes only the on-screen result, not any of these files.

Markdown also includes plain tables and tables in closed details. A plain object row matches exact keys first,
so `pH` and `PH` stay separate. A case-insensitive match needs one key and one header. For ambiguous aliases,
Markdown warns and CSV refuses the table. Text cells keep spaces, with escaped Markdown punctuation and
numeric references for CR, LF and tab. Control and bidi marks are still removed.

For a text cell, use the first nonblank string in `text`, `label`, `value`, then `number`. Keep its spaces.
For example, `{"text":" ","value":"  pending  "}` must not turn into an empty cell. Source labels follow
the same rule for `label`, `name`, then `title`. Check the saved details even when the parent summary ends
early. A table on list item 13 must appear once in Markdown without opening that item.

A distinct numeric cell `text` or `label` appears beside the amount or gap in Markdown and in an extra
`<label> note` column after the data columns in CSV. Even `{"text":"100"}` without `value` or `number`
keeps the note. For a gap without either annotation, the note uses the saved string itself or the first
nonblank string in `value`, then `number`. For example, `{"value":"pending"}` gives `unreadable · pending`
in Markdown and separate `unreadable` and `pending` fields in CSV. Repeated notes on the same cell appear
once. Notes never change the calculation. The shared examples list expected `notes` in row order.
JSON keeps the snapshot itself, not the current filter, external originals or version history.

Run `python -m pytest -c tests/pytest.ini --rootdir=tests tests/test_export_chrome.py::TestBoardFiles`
to check the actual files in Chromium. The 30-row case reads Markdown and JSON with the section closed,
then all three files with a filter that hides the last row. The last cell ends in `FINAL QUALIFICATION`
after more than 500 characters. CSV is only available while the table is mounted.

The browser uses JavaScript numbers, not arbitrary-precision accounting. Displayed amounts can round to
12 decimal places. Keep the original JSON when exact decimal strings matter.

## Run the examples

From the repository root with the [test dependencies](../CONTRIBUTING.md#checks) and Chromium installed:

```sh
python -m pytest -c tests/pytest.ini --rootdir=tests tests/blocks/test_table_contract.py
python -m pytest -c tests/pytest.ini --rootdir=tests tests/dashboard/test_plugin_api.py::test_table_totals_in_chat_and_downloads tests/test_export_chrome.py::TestBoardFiles::test_mixed_rows_in_the_three_downloads
(cd web && npm test -- totals.test.tsx)
```

The [test](blocks/test_table_contract.py) checks the raw examples against hand-written answers using decimal
arithmetic. It does not exercise production readers. For Python, web and download tests, pass each `block`
unchanged first. Compare the target column in source order with `cells` and the result with `all`. Repeat
with the single aggregate's `op` set to `count`, `avg`, `min` and `max`, removing the optional sum label.
For each `filters` entry, apply `query` and compare zero-based source `indices` and `expected`. The search
words in these examples occur only in `shop`. Do not generate expected answers from either renderer.

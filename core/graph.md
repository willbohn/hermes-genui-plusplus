# Graph sources and legacy boards

A job named Test can appear twice. In the [shared example](../tests/fixtures/graphs.json), only `t2` points
back to Build. The board says `Job t1: Test`, `Job t2: Test` and `t2 must finish before b`. Even a reader
that knows nothing about graphs can tell which job closes the cycle.

Use the [portable report command](portable.md) for offline copies. It adds local diagrams for graphs
that the compact visual selector below leaves as text.

## Decide what to retry

Build `b` failed. Hold the release. Both tests require the build, and the release needs both tests.
Only `t2` and `audit` depend on each other. Retrying the build alone won't resolve that cycle.
There's no path from `b` to `docs`, so this failure alone doesn't justify stopping the docs job.

Pass this request to `show_blocks` using its existing array of open objects:

```json
{
  "blocks": [{"type": "graph", "graph": {
    "schema": 2, "kind": "dependency", "failed": "b",
    "finding": "Build failed. Hold release and repair the test loop before retrying.",
    "caveat": "Dependencies only. No run times reported.", "source": "Synthetic job log",
    "nodes": [
      {"id": "b", "label": "Build"}, {"id": "t1", "label": "Test"}, {"id": "t2", "label": "Test"},
      {"id": "ship", "label": "Release"}, {"id": "audit", "label": "Review"}, {"id": "docs", "label": "Docs"}
    ],
    "edges": [["t1", "ship"], ["t2", "ship"], ["b", "t1"], ["b", "t2"], ["t2", "audit"], ["audit", "t2"]]
  }}]
}
```

Use one graph on a fresh board without other options. This is a request to publish the whole board,
not a block to nest or mix with other types. Text-only calls return the equivalent directly without saving.
The default menu names `dependency`, `sequence`, `state`, `small_multiples`, `violin`, `uncertainty`,
`gantt` and `sankey`. Look up a kind with `block_guide`, for example `{"blocks":["dependency"]}`.
The opt-in `HERMES_GENUI_GUIDE=full` mode includes the same examples in `show_blocks` without a lookup tool.

Both renderers show one row per prerequisite or leaf. Follow each arrow to a dependent, then find its
row by ID. Multiple arrows to `ship` mean multiple requirements, not multiple releases. **Full graph data**
opens the generated text and exact source JSON, even if drawing fails. The disclosure doesn't persist.

## Audit a water balance

The tank sent 100 L and the two outlets received 100 L. Can we close the audit? **Check both meters first.**
Meter `A` took in 60 L but sent only 35 L to washing and 15 L to cooling. Meter `a` took in 40 L and
sent 50 L to cooling. The 10 L of unmatched inflow at `A` and 10 L of unmatched outflow at `a` cancel in
the overall balance. Neither proves a leak or explains the other.

Use `sankey` from the [meter example](../tests/fixtures/graphs.json) as `graph` in the request above.
Read from top to bottom. All bands use the same width per litre, even across a split or a join. Check the
text below the diagram for small flows, crossings, zeros and unmatched amounts. **Full graph data** opens
the original JSON. Legacy readers and Markdown show the same figures. The optional visual exporter returns
that text with a warning instead of an image. `invalidSankey` reverses a flow and the tool refuses it.

## Decide whether to retry a lookup

In the [synthetic trace](../tests/fixtures/graphs.json), the client asks API `A` to search. `A` calls API `a`
twice. The retry gets **Found** before the first attempt returns **Busy**. Stop retrying. The last reply
from `a` belongs to the first attempt, not the retry. All four final events have the same timestamp.
The event numbers give their order, not the time between them.

Use the `sequence` object from the fixture as the `graph` value in the `show_blocks` request above.
Read the rows from top to bottom. Each arrow starts with a dot under the sender and points to the receiver.
A dashed arrow is a response. The row also names both IDs, the event and any earlier attempt it refers to.
**Full graph data** includes the same actor key and numbered events that older readers get as plain text.
The `invalidSequence` example sends a response in the direction of the call. The tool rejects the whole trace.
## Decide when to book a second rig

Use the `gantt` object from the [lab schedule](../tests/fixtures/gantt.json) as `graph` in the same
`show_blocks` request. Book a second rig for **February 29 only**. Trial `a` occupies February 28 and 29.
Trial `b` occupies February 29 and March 1. Calibration starts on March 2, when `b` no longer needs the rig.
Inspection is a milestone, not a third booking.

Each bar uses the same scale. Its left edge includes the start date and its right edge excludes the end date.
A diamond sits on a date boundary and takes no time. The weekend run covers two calendar days, even though
New York's spring clock change makes that weekend one hour shorter. Readers in other zones see the same dates.
**Full graph data** shows the original JSON and the same overlap list that older readers get as text.

## Decide whether an order can ship

An approved order has a new address. Send it back to Review. A quantity change also sends it back,
but pending evidence keeps it in Review. Shipped and Cancelled end the process for different reasons.

Use the `order` graph in [the fixtures](../tests/fixtures/graphs.json) as the `graph` value in the
`show_blocks` request above. Each state has its own heading. Read each condition under that heading,
then follow the arrow to the named state. **Stay in** marks a self-loop. **Full graph data** lists all
six rules in source order alongside the JSON. These rules describe possible moves, not recorded events.

## Compare service delays

Check the API probes before prioritizing a fix. In the `multiples` [fixture](../tests/fixtures/graphs.json),
API delay went from 0 to 60 ms and web delay went from 10 to 30 ms. But API reported only two of four
scheduled readings. The finding withholds the ranking. Both plots span 0 to 60 ms, so the last web point
sits halfway up its panel. No line crosses the two missing API readings.

Pass the `multiples` object as `graph` in the same `show_blocks` request above. If you recover the API
readings and its values are `[0, 10, 40, 60]`, the report names API as the largest first-to-last increase.
That answers which service slowed down most, not whether the release caused it. The `mixedUnits` example
fails before publication. Convert seconds to milliseconds before comparing.

The optional visual exporter returns the full text with a warning for small multiples, not an image.

## Decide whether to keep frost protection on

The [synthetic forecast](../tests/fixtures/uncertainty.json) gives an estimate of 0.5 °C at 03:00 UTC.
The 10th and 90th percentiles are −2 °C and 2 °C. Keep frost protection on if the forecast range includes
freezing. The estimate alone would miss the risk. The missing 02:00 forecast tells us nothing about that hour.

Use the fixture's `valid` object as `graph` in the request above. Desktop and the Webapp draw a dot for each
estimate and a separate band for each reported interval on one scale. Row spacing does not measure time.
At 04:00 all three values are zero. At 05:00 the dot has no band. The labels distinguish these cases even
when a narrow band fits under the dot. **Full graph data** includes every timestamp and the original JSON.
The portable visual selector returns the complete text and a warning instead of a bounds-free series image.

## Investigate slow requests

Pass `violin` from the [fixtures](../tests/fixtures/graphs.json) as `graph` in the request above.
Steady and Split both have a median of 50 ms. Steady never exceeds 60 ms. Six of Split's twelve requests
exceed the 70 ms budget, so investigate Split first. No Split request took 50 ms. Counting the dots
or reading the ordered samples in **Full graph data** gives the same answer without interpreting a curve.
Pilot has only three samples, Offline has none and Fixed has twelve identical readings.

The dots share one horizontal scale. Close readings stack vertically without moving along that scale.
Draw a curve only for at least 10 samples with at least 5 distinct values. These are display rules, not a
significance test. Otherwise show the reason and just the points, or **No samples** for an empty group.
For each eligible group, sum equal-weight Gaussian kernels with bandwidth one tenth of its observed range.
Evaluate at 101 evenly spaced positions from minimum to maximum, divide by the largest result and mirror
about the center line. Compare positions, not areas or peak heights. Smoothing can hide gaps or exaggerate
clusters, especially with outliers. Use the raw samples for counts and thresholds.

## Publish from Python

The internal Python producer calls `publish(root, graph)` in [dependency_report.py](dependency_report.py).
Pass the owning profile's `blocks` directory and a decoded graph, not a path supplied by a model. To try it
from the repository root with the plugin imported as `hermes_genui`:

```python
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from hermes_genui.core import dependency_report as reports

cases = json.loads(Path("tests/fixtures/graphs.json").read_bytes())
with TemporaryDirectory() as home:
    root = Path(home) / reports.store.STORE_DIR
    address = reports.publish(root, cases["valid"])
    result = reports.read(root, address, revision=1)
    assert result.source and result.source.graph == cases["valid"]
```

## Schema 2

[project](graph.py) validates and generates the fallback together. Supply exactly `schema` (integer 2), `kind`,
`caveat`, `source` and the fields below. Supply `finding` for every kind except `small_multiples`,
which computes the finding instead. The finding, qualifications and source are the first three visible text blocks.
Do not supply a second copy of the fallback. The writer refuses unknown fields, kinds or versions before writing.

- **dependency** requires nonempty `nodes` and `edges`. Each node has a stable, case-sensitive `id` matching
  `[A-Za-z][A-Za-z0-9-]{0,39}` and a `label`. IDs are unique within the graph. Never merge by label or infer
  identity from position. Each ordered pair `[a, b]` means prerequisite `a` must finish before dependent `b`.
  Both IDs must exist. The pair identifies the edge. Repeated pairs are errors. Shared endpoints, isolated
  nodes, self-loops and cycles survive in input order. No dates or durations follow from a dependency.
  Optional `failed` names one known job by ID. Its downstream jobs are those reachable by following one
  or more arrows. Downstream does not mean a job ran or failed. A cycle label requires a path back to the
  same ID. Without `failed`, the original text stays unchanged and the drawing doesn't infer a failure.
- **sankey** requires a common `unit` (same syntax as series), `stages` and nonempty `flows`.
  Supply at least two stages, each a list of 1 to 6 nodes with the same ID and label rules as jobs.
  IDs are unique across stages. At most 36 nodes and flows combined fit beside the header and totals.
  Each flow has a `source` ID, a `target` ID in the next stage and a nonnegative integer `value`.
  Use each directed pair once. Convert to a smaller common unit for fractions. The sum of all flow
  values must fit within 2^53 − 1. Zero stays in the text and source but has no band.
  Sent counts only flows leaving the first stage. Received counts only those entering the last.
  Each intermediate node compares its recorded inflow and outflow. An empty side contributes zero
  to that sum. Excess on either side stays separate, even if another node has the opposite difference.
  Include all measured flows and describe any gaps in `caveat`. No values are inferred.
- **sequence** requires `actors` and nonempty `events`. Supply 2 to 8 actors in column order, each with an
  `id` and `label` as for a job. Each event has its own `id`, `at`, `sender`, `receiver`, `type` and `label`.
  Event IDs follow the same rules but are unique within the event list. Use two distinct actor IDs for the
  sender and receiver. Use UTC seconds as for `series` below, but ties are valid. Times cannot go backwards.
  The array gives the exact trace order, even for ties. Do not sort by ID or group responses by request.
  A `call` has no `ref`. A `retry` adds `ref`, the ID of an earlier call or retry with the same sender and
  receiver. A `response` adds `ref` to identify the exact earlier call or retry and reverses its direction.
  An attempt can have zero or more responses. No timeout or outcome is inferred.
- **state** uses the same `nodes` and ID rules. `initial` names one starting ID. `terminals` lists exactly
  the IDs without outgoing transitions, once each. An empty list means the process has no terminal states.
  Each entry in the nonempty `transitions` list is `[from, to, condition]`, for example
  `["ready", "check", "Address changed"]`. Both endpoints must exist. The condition is literal plain text,
  never evaluated. The triple must be unique. The same endpoints may have several conditions. The diagram
  shows all supplied states, even disconnected ones. It does not check reachability or choose between rules.
- **small_multiples** requires a `metric` label, boolean `comparable`, an ordered `schedule` of 2 to 12
  distinct slot names and 2 to 12 `panels`. Each panel has a unique `service`, the same case-sensitive
  `unit` and a `values` array with one number or `null` per slot. Use the [coverage helper's identifiers](coverage.md)
  for services, slots and units, and the numeric limits below. Include all services and mark missing slots
  explicitly. Slots are equally spaced, not elapsed time. All panels share the linear range of the observed
  values and zero. An all-zero series on a zero-only scale sits in the middle. Each panel lists every reading.
  Set `comparable` to true only for the same measure, window and conditions. Only a unique positive increase
  with complete, comparable data can win. The producer owns labels, scope, qualifications and source attribution.
- **gantt** requires `calendar: "all-days"`, `zone` and 1–36 ordered `items`, including at least one task.
  Each item has a unique `id` (same rules as jobs), a `label` and either `start` and `end` for a task or
  `at` for a milestone. Use Gregorian `YYYY-MM-DD` dates, not timestamps. End must follow start. All boundaries,
  including milestones, must fit within 92 days so a one-day bar stays visible on a phone. Tasks overlap if
  they share at least one day. The text lists other task IDs in input order and never counts milestones.
  Weekends and holidays count. Split work into separate tasks to show breaks. There are no hourly intervals,
  holiday exclusions or conversions to the viewer's zone. Use `UTC` or a regional IANA key such as
  `America/New_York` available in the publisher's local time zone database. If the reader doesn't recognize
  the zone, the board stays readable as text.
- **violin** requires one `unit` as for series and 1 to 8 `groups`. Give each a unique plain `label` and
  `values` with 0 to 24 observed numbers within the series limits. Preserve order, repeats and zeros.
  The `invalidViolin` fixture includes `null`. Reject the request rather than silently changing the count.
  Describe incomplete sampling in `caveat`. Each group uses a heading and one line per ten samples or part thereof.
- **series** requires one `unit` and nonempty `points`. A point has `at` (a real UTC instant in
  `YYYY-MM-DDTHH:MM:SSZ`, strictly increasing, no ties) and `value`. The instant identifies the sample.
  Hours range from `00` to `23`. Write midnight as `00:00:00Z` on the new date, never `24:00:00Z` on the old one.
  Use finite JSON numbers within ±(2^53 − 1), with binary64 precision for fractions. Zero is observed.
  `null` means missing. Never interpolate across gaps or infer a sampling schedule. The unit is a literal,
  case-sensitive token such as `ms` or `kg/s`, not a conversion request. Use 1–20 ASCII letters, digits,
  `%` or `°`, also allowing dot, slash and hyphen after the first character. Convert to a common unit before
  publication or keep incomparable series apart. This format does not encode calendar intervals or retries.
- **uncertainty** uses the same `unit`, UTC order and number rules as `series`. Supply `bounds` as plain
  text defining both endpoints, including the level and kind of interval where relevant. Each of 1–36
  points requires `at`, `value` (the estimate), `lower` and `upper`. Use the same unit and definition
  throughout. Supply `lower <= value <= upper`, or set both bounds to `null` when no interval is available.
  For a missing observation, set all three numbers to `null`. The writer refuses partial, inverted or
  out-of-range intervals. It never calculates a bound or fills a gap.

Each generated line, including its prefix, must fit the legacy 300-character text limit. Use printable text
with single internal spaces and no leading or trailing whitespace. The validator rejects formatting characters
(asterisk, underscore, backtick, tilde, square and angle brackets, backslash, ampersand and pipe) rather than
changing the text. Small multiples and violin plots group readings into lines. Other graphs use one line per actor, event, node, edge, reading or schedule item.
Schedules also use one calendar line (underscores in validated zone names are literal).
The board limit is 40 blocks. A short chat may
still end with a preview notice. The board and Markdown keep all lines. Extend the discriminated union and
projection for a new kind, not the storage layout. Change schema for incompatible meanings or projections.

## Why two files

[Legacy reopens](../spikes/rollback/README.md) showed that unknown blocks can disappear, history expires and
checklist state can depend on a prior revision. Neither history nor state is a source archive. All schema 2
kinds use the existing `plugin-data/hermes-genui` namespace and create-only writer. No settings change.

```mermaid
flowchart LR
  T[show_blocks graph request] --> V[Validate and generate text]
  P[Python producer] --> V
  V -->|first| S[plusplus/id/1.json]
  V -->|last| B[blocks/id.json]
  B --> L[Legacy readers and Markdown]
  B --> R[Verify current board]
  S --> R
  R --> N[Native response]
  R --> W[Standalone page data]
  N --> D[Shared graph and full data]
  W --> D
```

Graph schema, source revision (1) and mutable board version are independent. Each file is at most 256 KiB.
The first block's `pp_source` binds revision and SHA-256 of the original payload, including graph, generated
blocks, random publication ID, board ID and resolved store path hash. This detects mismatches, not forgery.
Use a trusted local filesystem with hard links and directory sync. Publication commits at the board link.
There is no transaction with concurrent legacy edits or guarantee against power loss.

`GET /blocks/{id}` and the standalone `/page` JSON data can carry `pp_graph` **beside** `blocks`. Only the
unversioned current request gets this field, after a strict read in the board's store and an exact match to
the generated, marked board. Never trust an inline `pp_graph` in `stored`. Neither legacy JSON downloads nor
Markdown acquire a second source. Any schema 2 board update detaches the original. On missing, malformed,
unknown or detached source, both routes omit the graph and keep the readable board. `read` returns a warning
and no attached source. Never reconstruct a graph from those lines. Unsupported kinds such as `series` stay text-only.

For another drawing, extend `Graph` and `project` in [graph.py](graph.py). Allow the kind in
[`_show_graph`](../tools/show_blocks.py) and register its reader and drawing in
[read.ts](../web/src/graphs/read.ts) and [Diagram](../web/src/graphs/GraphBoard.tsx).
Keep the three header lines first. Reuse the existing routes and disclosure. Test the same source through
both bundles, including the text and arrow checks in [the browser test](../tests/test_standalone_graph.py).

## Copy a graph, not its interaction history

Schema 1 remains readable with its original four blocks and note-edit rules. There is no automatic migration.
Back up the profile before a switch. To copy only the graph from a verified schema 1 report, call
`migrate_graph(root, address, caveat="Timing unknown.", source="Job log")`. The original finding carries over.
Schema 1 treated equal labels as one endpoint, so first appearance assigns `n1`, `n2`, and so on. If that
interpretation was wrong, supply corrected data separately. Never guess at distinct IDs. Notes, tables, ticks
and history stay at the old address, even on success. Verify the new address with `read` before sharing it.

If validation or a write fails, keep using the original address. Preserve both copies. A failed final link may
leave a source without a board. `original(root, address, revision=1)` can inspect a verified source separately
at its own address, even after detachment. Never replay it over later edits. Resolve the cause, then retry to
a fresh address. If the source is invalid or missing, use a verified backup in isolation, not the preview.

Run [the isolated checks](../tests/isolated-install.md) with `tests/core/test_graph.py` and
`tests/test_standalone_graph.py` for migration failure, route parity and both shipped renderer entries.
Run `tests/test_standalone_uncertainty.py` to check band positions against the forecast in both bundles.
The [rollback check](../spikes/rollback/README.md) also reads the dependency, sequence, order, service, violin, forecast, schedule and water fixtures in 0.5.0 and 0.4.1.
These are browser and API controls, not installed-client sign-off.

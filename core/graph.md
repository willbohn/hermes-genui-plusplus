# Graph sources and legacy boards

A job named Test can appear twice. In the [shared example](../tests/fixtures/graphs.json), only `t2` points
back to Build. The board says `Job t1: Test`, `Job t2: Test` and `t2 must finish before b`. Even a reader
that knows nothing about graphs can tell which job closes the cycle.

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
`finding`, `caveat`, `source` and the fields for that kind below. The producer owns the truth of the finding,
qualifications and source attribution. They are the first three text blocks, not hover details or links.
Do not supply a second copy of the fallback. The writer refuses unknown fields, kinds or versions before writing.

- **dependency** requires nonempty `nodes` and `edges`. Each node has a stable, case-sensitive `id` matching
  `[A-Za-z][A-Za-z0-9-]{0,39}` and a `label`. IDs are unique within the graph. Never merge by label or infer
  identity from position. Each ordered pair `[a, b]` means prerequisite `a` must finish before dependent `b`.
  Both IDs must exist. The pair identifies the edge. Repeated pairs are errors. Shared endpoints, isolated
  nodes, self-loops and cycles survive in input order. No dates or durations follow from a dependency.
- **series** requires one `unit` and nonempty `points`. A point has `at` (a real UTC instant in
  `YYYY-MM-DDTHH:MM:SSZ`, strictly increasing, no ties) and `value`. The instant identifies the sample.
  Hours range from `00` to `23`. Write midnight as `00:00:00Z` on the new date, never `24:00:00Z` on the old one.
  Use finite JSON numbers within ±(2^53 − 1), with binary64 precision for fractions. Zero is observed.
  `null` means missing. Never interpolate across gaps or infer a sampling schedule. The unit is a literal,
  case-sensitive token such as `ms` or `kg/s`, not a conversion request. Use 1–20 ASCII letters, digits,
  `%` or `°`, also allowing dot, slash and hyphen after the first character. Convert to a common unit before
  publication or keep incomparable series apart. This format does not encode calendar intervals or retries.

Each generated line, including its prefix, must fit the legacy 300-character text limit. Use printable text
with single internal spaces and no leading or trailing whitespace. The validator rejects formatting characters
(asterisk, underscore, backtick, tilde, square and angle brackets, backslash, ampersand and pipe) rather than
changing the text. Each node, edge or reading takes one more block, up to 40 blocks total. A short chat may
still end with a preview notice. The board and Markdown keep all lines. Extend the discriminated union and
projection for a new kind, not the storage layout. Change schema for incompatible meanings or projections.

## Why two files

[Legacy reopens](../spikes/rollback/README.md) showed that unknown blocks can disappear, history expires and
checklist state can depend on a prior revision. Neither history nor state is a source archive. Both schema 2
kinds use the existing `plugin-data/hermes-genui` namespace and create-only writer. No settings change.

```mermaid
flowchart LR
  P[Python producer] --> V[Validate and generate text]
  V -->|first| S[plusplus/id/1.json]
  V -->|last| B[blocks/id.json]
  B --> L[Legacy readers and Markdown]
  B --> R[Verify current board]
  S --> R
  R --> N[Native response]
  R --> W[Standalone page data]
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
and no attached source. Never reconstruct a graph from those lines. The shipped renderers display text here;
this does not register a drawing or change what `show_blocks` accepts.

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
The [rollback check](../spikes/rollback/README.md) also reads the same dependency fixture in 0.5.0 and 0.4.1.
These are browser and API controls, not installed-client sign-off.

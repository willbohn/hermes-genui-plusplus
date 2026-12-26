# Dependency appendix output contract

For schema 2, `dependency_appendix` preserves the finding, caveat, source, job IDs, labels and directed
pairs without a visual. Use the separate [visual selector](visual-formats.md) for schema 2 dependency
and series reports. The label-based key and paired visuals below apply to schema 1.

`core.report_output.dependency_appendix(report)` takes the unmodified result of the [local reader](../spikes/rollback/README.md) and returns an in-memory `Appendix`. A warning or missing source stops output. The appendix covers the original finding and graph, **not** the checklist, editable note, or separate board table. It does not change chat, legacy downloads, or either client.

Keep the original strings until the last step. Each format has its own rules.

| Output | What can become structure |
| --- | --- |
| `text` | Only fixed prefixes, generated IDs, and arrows. Each finding or label is a JSON string on one line. Decode it once to recover quotes, controls, and line breaks. Display as plain text, never as HTML. |
| `markdown` | A fixed heading and fenced blocks. Each data line begins with a writer-owned prefix, so a value cannot start a closing fence, image, or directive. The entire finding, key, and ordered edges appear before either visual. |
| `mermaid` | Only a fixed flowchart grammar and IDs such as `n1`. Labels stay in the adjacent key, never in Mermaid syntax or configuration. In the current source schema, equal strings denote the same node. |
| `csv` | `report_csv` quotes every header and value, doubles quotes, and uses commas and CRLF. Before a leading `=`, `+`, `-`, `@`, fullwidth equivalent, apostrophe, tab, CR, or LF, it adds an apostrophe at the start of the field. The check looks past spaces and nonprinting characters. After CSV parsing, remove one leading apostrophe to recover the original. Import columns as text. CSV cannot enforce how a spreadsheet infers types or rewrites files. |
| `svg` | The writer creates an SVG key with numeric dimensions and positions. Only XML text nodes carry data. No supplied markup, links, styles, fonts, scripts, external images, or paths. |

Keep the Markdown and its generated `dependencies.svg` together in a fresh local directory. The image path and alt text are constants. Never fetch a replacement. For more than 96 key and edge lines combined or any such line over 160 characters, the writer omits both visuals and the image reference. The text and edge CSV remain complete. The SVG is a key, not a graph layout. No raster encoder or hosted renderer is involved.

## Offline check

The Python suite checks the grammar, parsed XML, CSV round trips, and fallback. The browser case is opt-in. Run from the repository root with Chromium and Pandoc on PATH and the test dependencies cached. This example uses a cached local Mermaid distribution for the reader test only.

```sh
set -eu
d=$(mktemp -d "$TMPDIR/x1.XXXXXXXX")
trap 'rm -rf -- "$d"' EXIT
(cd "$d" && env -i PATH="$PATH" HOME="$d" TMPDIR="$d" npm pack mermaid@11.17.2 \
  --offline --ignore-scripts --cache="$HOME/.npm" --logs-max=0 --silent && \
  tar xf mermaid-11.17.2.tgz package/dist/mermaid.min.js)
env -i PATH="$PATH" HOME="$d" HERMES_HOME="$d/profile" TMPDIR="$d" UV_CACHE_DIR="$HOME/.cache/uv" \
  REPORT_MERMAID_JS="$d/package/dist/mermaid.min.js" \
  uv run --isolated --offline --no-project --python 3.14 -q --with pytest --with httpx \
  --with fastapi --with psutil --with playwright pytest -c tests/pytest.ini --rootdir=tests tests/core/test_report_output.py
```

With Pandoc 3.15 (GFM, highlighting off) and offline Chromium 159, the page requested only its local HTML and SVG. The markup-like label remained text. Local Mermaid rendered two nodes and three edges, including a loop. Opening the SVG directly loaded only that file. Removing it left the exact finding, final caveat, labels, and edges readable without Mermaid. The test records page requests and WebSockets, not browser background traffic or the behavior of other readers.

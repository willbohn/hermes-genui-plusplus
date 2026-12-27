# Choose a portable graph visual

Keep the finding, caveat, source and exact data in text even when a drawing works. In the phone-width
control, Mermaid preserved the dependency cycle in 63 bytes of source. Four-job self-loops and the sequence
diagram also parsed, but their labels fell below 13 px. Use local SVG for those cases. On all 11 examples SVG was smaller
than either raster, and lossless WebP was smaller than PNG.

## Fidelity matrix

The destination, not the exporting client, determines which formats are available. These choices apply to
the **examples**, not every possible layout. Require at least 13 CSS px per label at the intended width,
no overlap or clipping, and the facts below. Use the [accessibility checks](accessibility.md) for the full
client requirements. A smaller file cannot compensate for a wrong arrow or missing unit.

| Graph | Desktop | Webapp | What rules out a visual |
| --- | --- | --- | --- |
| Branching dependency | Mermaid | Mermaid | Shared jobs split, two Tests merge, an isolated job vanishes or the back edge reverses. Use generated IDs with a visible key. |
| Four jobs with a self-loop | SVG | SVG | Mermaid shrinks the labels even when all jobs connect. Keep each job in the key and show the loop as an arrow from the job to itself. |
| UTC series | SVG | SVG | A line implies continuity or turns missing into zero. Show a dated reading list, not a trend. |
| Sequence | SVG | SVG | Default Mermaid is too small here. Consider it at wider sizes only with explicit order, sender, receiver, retry and response. |
| Gantt | SVG | SVG | Calendar defaults shift a boundary. Show UTC, leap day, exclusive ends, overlap and the milestone. |
| State transition | Mermaid | Mermaid | A condition drops off the return path. Use SVG for ambiguous loops or guards the grammar cannot preserve. |
| Uncertainty bands | SVG | SVG | Bounds lose the interval definition or span a gap. Keep the missing sample explicit. |
| Small multiples | SVG | SVG | Independent axes exaggerate change. Both panels need the same scale and unit. |
| Violin | SVG | SVG | A smooth shape invents evidence. For three values per group show the sample counts and raw marks. |
| Sankey | SVG | SVG | Automatic balancing hides the unmatched 3 kg. Label both amounts and show widths in proportion. |

The selector draws dependency and series [schema 2 sources](../core/graph.md). The other seven rows are
**format experiments** with fixed labels and marks. For other kinds the selector returns the full text
with a warning. The fixed Mermaid example does not cover arbitrary conditions or parallel returns.
Before adopting any new graph, verify real generated output against its data in both clients.
Never substitute a specimen for a missing renderer.

The [portable report command](../core/portable.md) also draws from verified graph sources when this
selector has no image. The file sizes below measure the original controls, not those new diagrams.

## Internal selection and failures

Pass the unmodified result of `read` to [graph_visual.select](../core/graph_visual.py). For example, after
[reading a graph](../core/graph.md), `select(result, mermaid=False)` requests an image instead of a diagram.
The selector does no I/O. It does not change the [dependency appendix](report-output.md), downloads or chat.

- Refuse a warning, missing source, wrong schema or mismatched projection. Never infer data from a preview.
- Always display `text` as literal text before the optional `data`. Display `warning` when present.
  Use `format` to distinguish UTF-8 Mermaid source from image bytes. No particular reader is required.
- Allow Mermaid with generated aliases for at most four edges and four jobs, or **three jobs if any
  edge is a self-loop**. Larger layouts go straight to the image path without requiring a renderer.
  These limits do not guarantee fit. If Mermaid is unavailable, unreadable or rejected, retry with `mermaid=False`.
  A reader that ignores the fence can still use the key and full directed pairs.
- Otherwise generate a 320 px SVG locally. Each edge gets its own arrow row. Skip the visual with a warning
  if a key contains non-ASCII text or a key or reading exceeds 28 characters. Never rasterize a clipped layout.
- For raster-only destinations pass `svg=False` and a trusted local `encode(svg_bytes, codec)` callback.
  Try simple lossless WebP first, then PNG with a warning. The adapter must bound resources, decode and
  verify dimensions and pixels before returning bytes. Return `None` or raise on failure, including an
  unsupported codec. The selector checks signatures and a 1 MiB ceiling, not full image integrity.
  It ships no encoder. Without a usable image, return text and a warning, not a broken reference.
- If assets disappear after export, the report must still carry the literal data. Never fetch a replacement.
  Asset packaging and write recovery are separate from selection.

## Measurement

[The offline probe](test_visual_formats.py) loads the native directive with a test SDK and the standalone
bundle separately. It checks the text blocks in each entry, then measures the same export examples **beside**
the blocks, not inside a live client. It publishes and reads [synthetic data](fixtures/graphs.json) for
the dependency and series cases. Both loop variants add a fourth job labeled `%% click`.
It checks label contents, bounds, pairwise overlap and effective font size in a 320 px slot at a 375 × 812
viewport. All SVG labels measured 16 px. Mermaid labels measured 16 px for the original dependency cycle
and state diagram. They fell to 10.77 px for an isolated loop, 12.32 px for a loop with three outgoing
branches and 11.38 px for the sequence. Both entries gave the same sizes and made no page requests.

Bytes per visual, excluding common text, Markdown wrappers and reader software. Mermaid counts source,
not a rendered SVG. A dash means no candidate tested. Pairs show native then standalone when different.
Two runs per entry produced identical counts within each entry on Linux, Chromium 159, Mermaid 11.17.2,
Playwright 1.66.1, Pillow 13.0.0 and libwebp 1.6.0.

| Example | SVG labels | Mermaid | SVG | WebP | PNG |
| --- | ---: | ---: | ---: | ---: | ---: |
| Dependency | 9 | 63 | 720 | 1740 | 5336 |
| Isolated self-loop | 6 | 44 | 507 | 2174 | 6591 |
| Connected self-loop | 12 | 80 | 903 | 2436 | 7770 |
| Series | 4 | – | 438 | 2680 | 8849 |
| Sequence | 3 | 60 | 428 | 1586 | 6668 |
| Gantt | 4 | – | 430 | 2072 | 7341 |
| State | 2 | 56 | 389 | 1712 | 5337 |
| Bands | 4 | – | 419 | 2000 | 6013 |
| Multiples | 3 | – | 364 | 1744 / 1742 | 4915 / 4913 |
| Violin alternative | 3 | – | 399 | 1534 | 4904 |
| Sankey | 3 | – | 408 | 2538 / 2560 | 7872 / 8043 |

Both codecs used the same 1× Chromium pixels for each SVG, WebP lossless method 6 and PNG compression 9.
Every decoded RGB byte matched the reference. This checks preservation at that size, not zoom quality,
human comprehension or arbitrary fonts. Raster size depends on painted pixels and encoder settings.
Mermaid and SVG may use different layouts. Results do not establish universal size limits.

Run in a [temporary source tree](isolated-install.md) after `npm ci` in `web/`, with Chromium on PATH.
From that tree's root in the isolated shell, prepare the test-only dependencies and run the probe:

```sh
set -eu
d=$(mktemp -d)
trap 'rm -rf -- "$d"' EXIT
(cd "$d" && npm pack mermaid@11.17.2 --ignore-scripts --silent && tar xf mermaid-11.17.2.tgz package/dist/mermaid.min.js)
VISUAL_MERMAID_JS="$d/package/dist/mermaid.min.js" uv run --no-project --isolated --python 3.11 \
  --with pytest --with httpx --with fastapi --with psutil --with playwright==1.66.1 --with pillow==13.0.0 \
  pytest -c tests/pytest.ini --rootdir=tests -vs tests/core/test_graph_visual.py tests/test_visual_formats.py
```

Require both `native` and `standalone` to run. The optional browser cases skip without `VISUAL_MERMAID_JS`.
The ordinary Python suite covers selection and failures without those tools.

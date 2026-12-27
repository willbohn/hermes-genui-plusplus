# Check report accessibility in Desktop and the Webapp

Use the same synthetic input and expected facts in each client. A readable screenshot can still show the wrong
arrow or date. Compare the drawing, its accessible text or table, and the text-only reply separately.

## Run the browser control

With Chrome or Chromium on PATH, follow the [isolated build instructions](isolated-install.md#rebuild-both-renderers).
In the temporary source tree, after `npm ci`, run this from its root with the same temporary home and environment:

```sh
uv run --no-project -q --with pytest --with httpx --with fastapi --with psutil \
  --with "opentelemetry-api<1.46" --with "opentelemetry-sdk<1.46" \
  pytest -c tests/pytest.ini --rootdir=tests -v tests/test_standalone_accessibility.py \
  tests/test_standalone_browser.py::test_compiled_standalone_theme \
  tests/test_standalone_browser.py::test_compiled_standalone_chart_overlay
```

Require zero skips. The web CI job includes these tests. The [flow control](test_standalone_accessibility.py)
loads the shipped native directive with a test SDK and local REST response, then tests the standalone bundle
separately. Neither is a running Hermes client. Both use the [same board](fixtures/accessible-flow.json):

| Job, in arrow order | Date | Duration |
| --- | --- | --- |
| Build | 2028-02-28 | 12 min |
| Test | 2028-02-29 | 0 min |
| Ship | 2028-03-01 | Missing |

The control checks node contents and arrowheads between boxes (down at phone width, right at wide width).
Before activation, the warning must say **Only 2 of 3 runs reported. Missing is not zero.** Tab reaches
**Full job data** within three stops. Space reveals the route, source and all rows. Enter collapses them
without losing focus. The test checks the accessible button name and exposed text in Chromium's accessibility tree.
The Python check also requires the collapsed content in the text-only reply.

At narrow width in dark mode with large text, a separate case makes measurement of the flow throw. The real
block error boundary must show a note instead of the graph. The warning and full data must still work. The board
supplies the equivalent as a sibling, not as part of the failing drawing. This is not automatic fallback generation.
The existing theme and chart tests separately measure contrast and exercise dialog focus return.

## Test each graph in both clients

Use isolated client profiles. Repeat every combination below in **Hermes Desktop** and the **Webapp**.
Record the actual content width as well as the viewport. If a host cannot reach a setting, record it as untested,
not a pass from another client or from the browser control.

| Setting | Cases | Pass condition |
| --- | --- | --- |
| Viewport in CSS pixels | 375 × 812 and 1280 × 900 | No clipped or overlapping labels, controls or warnings. Page scroll width is at most the viewport width plus 1 px. Wide tables may scroll inside a keyboard-reachable region. |
| Chat text | 100% and 200% at each width | Measure the same text before and after. Body and graph labels double without losing information. The control sets `--conversation-text-font-size` to 14 and 28 px and checks labels at 13 and 26 px. |
| Theme | Light and dark at each size | Require at least 4.5:1 contrast for text and 3:1 for essential marks and focus indicators against adjacent colors. Check the actual backgrounds. No meaning by color alone. |

1. Start in chat. Read the finding and all material caveats without opening details or hovering. Compare every
   label, value, unit, date boundary, directed pair and qualification against the fixture. Check the full board too.
2. Tab forward and Shift+Tab back. Require visible focus in reading order and no trap. For selectable points,
   use arrow keys and verify the announced label and value change together. Check reduced motion without relying
   on animation to convey direction.
3. Open the named full data control with one click, then repeat by keyboard with Enter or Space. Inspect the
   accessible name, role and expanded state. Verify all rows, including the last one, and the source. For dialogs,
   require focus inside on open, Tab containment for modal dialogs, and Escape closing only the top layer.
   Open **Full graph data** in the expanded board before pressing Escape. Once chat settles, the exact
   opener must have focus and be visible. Hit-test its center to catch sticky headers and automatic scrolling
   to the end of the reply. Inline disclosures keep focus on their button when toggled.
   Compare sequence shafts and tips with actor centers in both views, including host list indentation.
   Composite guide and ribbon opacity over each actual background before measuring contrast.
4. Repeat with the drawing unavailable. Require a readable notice and the same facts without the visual.
   On a text-only surface, verify the equivalent directly, without a link back to a working renderer.

For each graph, include the following facts in the comparison. These are acceptance criteria, not claims of support.

| Graph | Compare against the input |
| --- | --- |
| Dependency | Source and target IDs, shared parents, cycles and distinct nodes with repeated labels |
| Sequence | Sender, receiver, time and order of each request, retry and response |
| Gantt | Start and end dates, calendar boundaries, overlaps and milestones |
| State transition | From and to states, conditions and loops |
| Uncertainty bands | Estimate, bounds, interval meaning and unbridged gaps |
| Small multiples | Panel names, shared scales, units and coverage denominators |
| Violin | Group names, sample counts and raw values, including sparse groups |
| Sankey | Directed flows, exact amounts, units and unmatched volume |

Record one result per client, graph and combination. Include the plugin SHA, client version, fixture, measured
sizes and contrast, keys and focus targets, expected versus observed facts, and failure or fallback evidence.
Mark each pass, fail or untested. Keep screenshots for layout and pair them with text or accessibility-tree
output for the data. A skipped case or missing client leaves the comparison incomplete.

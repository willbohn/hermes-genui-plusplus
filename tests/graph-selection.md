# When a report gets a chart

“How did latency change over time?” does not ask for a graph. Given the report below, the plugin adds a
line with a gap on March 2. **Full data** opens the original table. The finding, callout and source stay
outside the fold. The gap notice counts readings in the supplied rows, not coverage of an inferred schedule.

```json
[
  {"type":"text","text":"Latency peaked on the last day."},
  {"type":"callout","tone":"warn","text":"Test traffic only."},
  {"type":"table","columns":[
    {"id":"x","label":"Day","kind":"date"},
    {"id":"y","label":"Latency","kind":"number","unit":"ms"}
  ],"rows":[
    {"x":"2028-03-01","y":0}, {"x":"2028-03-02","y":null},
    {"x":"2028-03-03","y":3}, {"x":"2028-03-04","y":9}
  ]},
  {"type":"source","text":"Synthetic log"}
]
```

The [selector](../core/graph_selection.py) uses the English question and the validated blocks together.
It runs on new `show_blocks` calls with just `blocks`, in the order above, on `desktop` or `local` turns
with a session ID. It does not make the model call a tool or convert free text into a report.

| Question | Data | Result |
| --- | --- | --- |
| How did latency change over time? | Regular ascending dates, at least three readings | Line with breaks at nulls |
| Any outliers in these runs? | At least three readings by distinct name or regular date | Bars by name or a line by date, no statistical claim |
| How does latency relate to load? | At least three complete numeric pairs with units | Scatter, in input order |
| Compare service latency. | Two or more distinct names, one common measure | Bars on one scale |
| What is the latest latency? | A single `stat` or one `kpis` item with label, value and optional unit | Plain text, such as `Latency: 0 ms` |

Short, literal labels and numeric values are required. Flat and nested cells work. Equal values, incomplete
pairs, ambiguous cells, irregular dates, interactive tables and explicit table requests keep the supplied
layout. Explicit card or KPI requests, changes, trends, details and updated boards keep their tags.
Replacing a tag with text changes the displayed reply, not the saved board or the model's tool call.
The producer still owns the meaning, units, comparability, finding and caveats. Use the
[coverage rules](../core/coverage.md) before ranking services. Text-only chat keeps its usual preview limits.

## Reproduce the checks

Use the [isolated setup](isolated-install.md#rebuild-both-renderers) with Chromium and the web dependencies.
Run the Python checks with `tests/test_graph_selection.py tests/test_standalone_selection.py`.
Both renderer entries must show the 15/30 warning before a click and all 30 rows after one click.
These are synthetic tool calls and browser hosts, not a measure of model compliance or installed clients.

For prompt cost, compare the same questions and tool arguments in separate interpreters on the base and
candidate. Use [Host.prompt](disabled_cost.py) after registration with the question and `pre_llm_call`
result. Repeat with the call arguments and tool result appended, fixing the random board ID in a temporary
store. Compare the serialized bytes for both `menu` and `full`. Equal inputs mean zero extra tokens under
the same deterministic tokenizer. This does not measure provider billing or later conversation history.
# Check the cost of a disabled option

The inherited stand-in photo tool (`photo_test_tool: false`) added **zero prompt tokens, jobs, model calls,
and network requests** in six paired runs of the Python plugin. This result covers the stand-in only.
It does not qualify another option or measure startup latency, memory, or provider billing.

Run at the repository root with uv. The test uses temporary homes and no provider credentials. Dependency
setup can use the network. The measured processes do not need it.

```sh
uv run --no-project -q --with pytest --with httpx --with fastapi --with psutil \
  pytest -c tests/pytest.ini --rootdir=tests -s tests/test_disabled_cost.py
```

## Compare like with like

[The test](test_disabled_cost.py) copies the same plugin sources twice per pair. The disabled copy is intact.
The absent copy removes `tools/standin_photos.py`, its manifest entries, import, registration, and hook branch.
It keeps the shared `image_generate` observer. Comparing to the parent of the original photo change would
also remove unrelated behavior. Review the removal boundaries again if those files change.

Alternate which copy runs first. Each run has a fresh isolated interpreter, empty profile, UTC, default menu,
the same two synthetic inputs, and a 15-second timeout. No warm-up runs or discarded samples. The
[offline host](disabled_cost.py) drives real plugin registration, hooks, and `block_guide` with fixed replies.

| Window | Prompt snapshots in UTF-8 bytes | Jobs | Stub model calls | Request attempts |
| --- | --- | ---: | ---: | ---: |
| Startup, from just before plugin import through registration and the first context snapshot | 23,001 | 0 | 0 | 0 |
| Idle, the next 0.5 seconds without input | none | 0 | 0 | 0 |
| Chat, from the arithmetic question through the chart request, guide result, and final output hook | 23,032 / 23,461 / 24,775 | 0 | 3 | 0 |

These were the readings on **both sides of every pair** at `c1815e2` with Python 3.13.18 on Linux.
Every paired difference had median and range zero. The three calls are the scripted chat workload, not
three extra calls. Startup snapshots the context without sending it. The test compares the exact serialized
inputs, including tool schemas, recipe descriptions, the system section, per-turn reminders, and tool result.
Identical inputs give identical tokens under any fixed deterministic tokenizer. The byte counts are for
reproduction, not estimates of token counts. A change even at the same length fails.

Count attempts before blocking them. Observe thread starts (including timers), child launches, host cron
dispatch, the profile job file, calls to the stub model, HTTPX sends, and socket lookups and connections.
A timer due in an hour counts at startup, even though it never fires. Enabling the tool changes the prompt.
A deliberately faulty disabled copy adds a skill, starts a timer, calls the stub, and attempts a request.
**Reject** that copy. The test checks that each difference alone fails the comparison.

## Apply the rule to another option

Use the candidate and a matching build without that option. Record both revisions or the exact removal,
settings, inputs, time windows, order, and readings. Check the option's actual trigger and instrument every
new boundary. For example, observe browser fetches for a renderer and advance a scheduler through at least
one full refresh interval for a periodic service. This short idle window fits a synchronous tool with no
scheduler. It cannot exclude later activity in a different host. This fixture runs neither a live Hermes
session nor a browser and cannot observe a separate inference client that bypasses the stub.

Keep the option out if any pair adds even one token or event. Never average away a failure. An unstable
control, unobserved path, timeout, or missing result leaves the option unverified. Resolve that gap and
repeat the whole comparison before reconsidering it under the [upstream policy](../UPSTREAM.md).

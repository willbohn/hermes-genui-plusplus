# Recover a dependency report after a legacy edit

**Both legacy renderers restored the ticks after history expired when the author revised the note before sharing.** The original graph and the latest edited note survived too. With only one revision before the first click, a cold reopen still loses the visible ticks. This test covers one dependency report in a substitute host, not a client switch or release approval.

## Reproduce locally

The `rollback` job in [checks.yml](../../.github/workflows/checks.yml) runs on every pull request and on pushes to `dev` and `main`. It needs both original commits. Use a full clone or run `git fetch --unshallow origin dev` in a shallow clone. Missing objects, skipped cases and failed assertions must fail the job.

Run from the repository root on Linux with Node 22, npm, uv and a sandboxed system browser. The probe defaults to `chromium` on `PATH`. To match CI, set `BROWSER_BIN=google-chrome` before running the commands. The Ubuntu runner also ships a `chromium` executable that cannot start its sandbox. Setup downloads the test dependencies. The probe uses synthetic homes and offline browser contexts. Keep `TMPDIR` short for Chromium's socket.

```bash
set -euo pipefail
d=$(mktemp -d "${TMPDIR:-/tmp}/r.XXXXXXXX")
trap 'rm -rf -- "$d"' EXIT
mkdir "$d/web"
cp web/package.json web/package-lock.json "$d/web/"
npm ci --prefix "$d/web" --ignore-scripts --no-audit --no-fund
uv venv --python 3.13 "$d/venv"
python="$d/venv/bin/python"
uv pip install --python "$python" pytest httpx fastapi psutil playwright==1.66.1
env -i PATH="$PATH" HOME="$d" HERMES_HOME="$d/profile" TMPDIR="$d" \
  "$python" -IB spikes/rollback/probe.py "$d/web/node_modules" "${BROWSER_BIN:-chromium}" | tee "$d/results"
grep -Fx 'PASS 8 rollback cases' "$d/results"
```

Expect four cases per pin. Both the revised report and the single-revision control run with intermediate reopens and with none before history eviction. Only the cold single-revision controls should show two unchecked boxes despite saved ticks. To check the workflow itself, run `actionlint .github/workflows/checks.yml` and `zizmor --offline .github/workflows/checks.yml`.

### Offline setup with cached packages

With system `chromium` on `PATH`, a short writable `TMPDIR` and the following packages cached, use this alternative. If the web dependencies are already installed, pass `web/node_modules` directly instead of preparing the temporary dependency directory.

```sh
set -eu
d=$(mktemp -d "$TMPDIR/r.XXXXXXXX")
trap 'rm -rf -- "$d"' EXIT
env -i PATH="$PATH" HOME="$d" TMPDIR="$d" npm install --prefix "$d/react" \
  --offline --ignore-scripts --no-audit --no-fund --cache="$HOME/.npm" --logs-max=0 \
  --userconfig=/dev/null --save-exact react@19.3.1 react-dom@19.3.1 scheduler@0.28.0 esbuild@0.28.2
env -i PATH="$PATH" HOME="$d" HERMES_HOME="$d/profile" TMPDIR="$d" UV_CACHE_DIR="$HOME/.cache/uv" \
  uv run --isolated --offline --no-project --python 3.14 -q --with pytest --with httpx --with fastapi --with psutil \
  --with playwright python -P spikes/rollback/probe.py "$d/react/node_modules"
```

`probe.py` extracts each release with `git archive` into a separate temporary home. It uses v0.5.0 (`394e03c8af13e4492417f52d551e39c7378584a1`) and v0.4.1 (`4ef4780ceee77a6e21829cfcfd3968962994e57d`), not an installed profile. Each scenario runs in its own interpreter. The writer and fresh-process reader import the worktree's `core/dependency_report.py` and `core/store.py`. The original tool and API use their own stores confined to the fixture.

`host.js` mounts each shipped `desktop/plugin.js` in offline Chromium through its registered directive. The SDK and host are substitutes. Playwright forwards the plugin's own requests to its FastAPI router in process. No server listens. Each reopen uses a new browser context. This tests the original renderer, not Hermes transcript parsing, host routing, plugin replacement or a working ++ client.

The cold, revised case on each pin also opens [schema 2 boards](../../core/graph.md). The legacy checker and
shipped directive must accept every line of both dependency examples, the sequence trace with tied replies,
the water audit with offsetting meter differences, the lab schedule with overlapping trials and milestones, and the service comparison with half its API readings
missing. The order must keep both returns to review and both terminal states.
Each violin group keeps its count and samples.
The local reader then recovers each exact graph. The checklist scenarios below still use schema 1.

## Observations in offline Chromium 159

Each release registered one `blocks` directive. Both displayed “Build must finish before Test and Package. Timing unknown.” The probe started without saved answers, clicked **Inspect logs** and **Confirm retry**, and checked each PUT. The board and history stayed unchanged. The downloaded JSON matched the published legacy board, including its binding but no graph.

| First interaction | First PUT key | Intermediate opens | First open after eviction, both pins |
| --- | --- | --- | --- |
| Original note (v1) | `1` | None | v10 requested missing v1 and showed neither tick. Both remained on disk. |
| Original note (v1) | `1` | v1 and v2 | v2 added an identity key. Both ticks showed at v10. |
| Revised note (v2) | `k:` identity | None | Both ticks showed at v11 without a history request. |
| Revised note (v2) | `k:` identity | v2 and v3 | Both ticks showed at v11 without a history request. |

`host/BlockTag.tsx` marks a board as updated before drawing v2 or later. `core/blockState.ts` then saves clicks under the checklist's identity, not its position. `blocks/checklist/savedState.ts` reads that key directly for an unchanged checklist. To migrate a positional answer, it needs v1 and a continuous trail of revisions. Merely retaining the state file cannot replace that trail.

- For each of nine edits, the probe read the legacy API's blocks, changed only the note and called the original `show_blocks(target=…)`. The marker survived. After the first edit, `?version=1` returned the exact original board. Legacy Markdown showed 12 rows and reported 18 more. The long cell was in row 30, so this does not isolate cell clipping.
- At v11 only v3 through v10 remained. Both JSON and Markdown returned 404 for v1 and v2. The v1 control reached v10 with only v2 through v9 left. A separate store test with 180 KiB per revision lost v1 by v4.
- A fresh ++ reader recovered the exact graph, all 30 original rows and `FINAL QUALIFICATION` beyond character 500 alongside the latest note. Reads left every plugin data file byte-identical. Moving the source aside produced a warning and no original despite an intact live table. Rebuilding the fallback from identical prose without its marker also prevented attachment.
- After the v11 reopen, unticking **Inspect logs** saved `[1]` under the same renderer-generated key. Only **Confirm retry** was checked on the next open. The fresh reader verified the latest state again. Reversing the items or replacing them with two **Inspect logs** entries showed no ticks and detached the graph. Neither edit reassigned the answer. The original source, old board, dashboard spec and settings stayed byte-identical.
- The v0.5.0 standalone snapshot still omits state on edited boards, including a first view at v2. It included v1 ticks in the control. The page route refused `?version=1` with 409. This separate preview path is not a Webapp sign-off.

## Where the report lives

| Stage | Current behavior and owner (v0.5.0) |
| --- | --- |
| Chat | `tools/show_blocks.py:303` checks supported blocks and saves a list or envelope. The tag holds an eight-hex ID, not a revision or the report. `include` copies current blocks at composition time. Links refer to addresses. `hooks/text_fallback.py:118` makes a bounded chat projection. |
| Native view | `web/src/plugin.tsx:58` and `host/register.tsx:30` register the directive. v0.5.0 sent the synthetic session ID with board requests, v0.4.1 did not. `host/BlockTag.tsx:160` loads the current or selected revision. Expansion reuses the mounted board. `core/readBlocks.ts:151` drops unknown types against `registry.tsx`. A new type alone cannot be the fallback. |
| Content | `core/store.py:78,270` owns `plugin-data/hermes-genui/blocks/<id>.json` (256 KiB). The first save implies revision 1. A target update writes a fresh envelope, archiving the previous one whole in `.versions.json` (eight entries or 512 KiB, oldest out first). Separate file replacements are not a transaction. v0.5.0 uses private temporary files, unlike v0.4.1. |
| Profile and state | `dashboard/plugin_api.py:240,391,426` resolves native reads and state writes via `find_root`, which can search other profiles. Tool updates require the active owner. The 20 KiB `.state.json` is replaced as a whole, not versioned with content. `web/src/blocks/checklist/savedState.ts:462` needs the original spec to migrate positional answers to identity keys. |
| Dashboards | Today assembles a separate `dashboard.json` spec and live sources. Its ticks update assistant items by ID. Kept pages have their own `pages/<slug>.json` records, refresh calls and slot snapshots. `web/src/live/register.tsx:19` uses the shared drawing code, not a shared chat board history. |
| Downloads | `dashboard/plugin_api.py:280,355` returns `stored` for the requested revision and runs the text writer for Markdown. `web/src/host/ExportChrome.tsx:313,332` uses the loaded envelope for JSON, the committed revision for Markdown, the parsed table for CSV and the drawing for PNG. `blocks/table.py:136,170` limits rows even with `limit=None`. `web/src/blocks/table/read.ts:34` caps cell text at 500. Neither preview is the original. |
| Standalone | `dashboard/plugin_api.py:313` uses only the effective profile. `core/board_page_snapshot.py:351` omits edited-board answers rather than guessing their identity. `web/src/standalone/StandaloneBoard.tsx:229` shares the block reader. |

## Local contract and recovery

Keep the same address and ordinary readable blocks, with caveats visible. Keep the latest supported edits and state in legacy storage. Never depend on unknown fields, mutable state or bounded history for preservation. Inline metadata also travels with legacy JSON downloads.

```mermaid
flowchart LR
  P[publish] -->|first, create only| S[plusplus/id/1.json]
  P -->|if revised, archive actual draft| H[blocks/id.versions.json]
  P -->|last, marked fallback| B[blocks/id.json]
  L[Legacy editor] -->|replace board| B
  S --> R[read]
  B --> R
  R --> V[Current board plus verified original or warning]
```

`publish(root, graph, blocks)` accepts one dependency report shape. The source holds the graph and complete initial blocks. Its digest covers a random publication ID, the resolved store path hash, board ID, source revision and content. The first text block carries `pp_source` with the revision and digest. `read(root, board_id, revision=1)` accepts only the original projection or a versioned sibling-note edit. A move to a different profile path fails closed. This checks consistency, not authenticity or every intervening edit. An exact replay of a previously marked projection at the same address is indistinguishable after eviction.

When there is a real edit before sharing, call `publish(root, graph, blocks, reviewed_note="Hold retry pending log review")` with the actual original blocks. The writer stages the draft privately, runs `store.update` with the new note, and publishes the resulting history before making v2 visible. The original source stays at revision 1. A blank or repeated note is not a revision. Without an edit, omit `reviewed_note`. Never manufacture an edit to obtain identity keys.

The writer verifies private temporary files, then uses local hard links to publish without replacement. Publishing the board commits the pair. An interruption before the final link may leave an unpublished source and draft history. Retry with a new address. `original(root, board_id, revision=1)` retrieves a verified source separately, even without a board. Never replay it over the live board. `tests/core/test_dependency_report.py` injects failures at both links and an address collision. This tests process-level failure, not power loss or a concurrent legacy writer.

On return, preserve the latest legacy text and state. Offer the original separately if association is uncertain. A removed graph must not silently reappear. If the requested source is missing, corrupt or ambiguous, keep the readable board, warn and refuse a complete export. Never substitute the latest version, a preview or a stale backup. Before migration, back up the owning profile's plugin data and settings. If verification fails, stop writes, retain both pre-switch and post-edit copies, restore into a separate temporary home and reconcile by revision before any switch.

**Scope:** This is an internal Python API, not a registered tool or download route. It requires a trusted local profile directory and a filesystem with hard links and directory sync. A collision with existing state or history stops publication. The caller supplies the graph and matching prose. The reader checks their stored association, not the truth of the prose.

If old ticks disappear, stop before clicking again. Preserve the state file with both copies. For a v1 board, reopen a backup with the complete revision trail in isolation and verify the checklist and saved answers there. If the trail is missing or the checklist is ambiguous, ask the owner to confirm each item. Never copy ticks by position or overwrite a later untick. Identical checklist blocks can share the same words and differ only by occurrence. The ++ reader rejects an extra block, but this is not proof that a legacy client can distinguish twins.

**Not verified:** actual Desktop or Webapp installation, same-chat routing, uninstall retention, ++ rendering, complete exports or all eight graph types.

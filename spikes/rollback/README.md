# Recover a dependency report after a legacy edit

**One report survives note edits if the editor retains the marked fallback block.** Both original releases lose the visible ticks on a first reopen after revision 1 expires. The saved ticks remain on disk. This is a local storage test, not a migration or release approval.

## Reproduce locally

Run from the repository root with both Git objects available, system Chromium on PATH and the listed packages cached. Use a short, writable `TMPDIR` for Chromium's socket. The test does not need a running Hermes instance. If the web dependencies are already installed, pass `web/node_modules` directly instead of preparing the temporary dependency directory.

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

## Observations in offline Chromium 159

- One `blocks` registration per isolated plugin. The board showed “Build must finish before Test and Package. Timing unknown.” A click on **Confirm retry** saved alongside **Inspect logs**. The board bytes did not change. The JSON download matched the legacy board, including its binding but no graph.
- Each edit read the original API's blocks, changed only the note and passed the list to `show_blocks(target=…)`. The block-level marker survived. At revision 2 the API still returned the exact legacy board at `?version=1`, including all 30 rows and the final qualification beyond character 500. That version's Markdown returned 12 rows and reported 18 more. The long cell was in row 30, so this does not isolate cell clipping.
- At revision 10 the archive held only revisions 2 through 9. Both JSON and Markdown requests for revision 1 returned 404. A separate store-only case with 180 KiB of text per revision evicted revision 1 by revision 4. These are expected retention limits, not evidence of damage to existing users' boards.
- A fresh ++ reader recovered the exact graph and original blocks, including all rows and `FINAL QUALIFICATION`, alongside the revision 10 note. All plugin data files were byte-identical before and after the read. The source, saved ticks, separate old board, dashboard spec and synthetic settings survived. A further legacy rewrite using identical visible fallback text without the marker left the board readable and the original separately recoverable, with no automatic attachment.
- With only the synthetic source file moved aside, the same revision 1 read in a fresh process returned a warning and no source. The intact table in the live board did not count as a complete report. The revision 10 note and ticks remained unchanged.
- **Cold display limitation:** reopening at revision 2 added an identity key for both ticks. Both displayed at revision 10. Skipping all intermediate opens left only `{"1":[0,1]}`. The ++ read succeeded before any reopen. Both legacy renderers then requested the missing revision 1 and showed both boxes unchecked. Neither the UI nor the ++ reader erased the saved values.
- On v0.5.0 only, the standalone snapshot included the ticks at revision 1 but returned empty state at revision 2. The page route refused `?version=1` with 409. The saved ticks still existed on disk. This separate preview path is not a Webapp sign-off.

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
  P -->|then, marked fallback| B[blocks/id.json]
  L[Legacy editor] -->|replace board| B
  S --> R[read]
  B --> R
  R --> V[Current board plus verified original or warning]
```

`publish(root, graph, blocks)` accepts one dependency report shape. The source holds the graph and complete initial blocks. Its digest covers a random publication ID, the resolved store path hash, board ID, source revision and content. The first text block carries `pp_source` with the revision and digest. `read(root, board_id, revision=1)` accepts only the original projection or a versioned sibling-note edit. A move to a different profile path fails closed. This checks consistency, not authenticity or every intervening edit. An exact replay of a previously marked projection at the same address is indistinguishable after eviction.

The writer verifies private temporary files, then uses local hard links to publish without replacement. Publishing the board commits the pair. A failed board write leaves an unpublished source. `original(root, board_id, revision=1)` retrieves a verified source separately, even without a board. Never replay it over the live board. `tests/core/test_dependency_report.py` injects failures at both links and an address collision. This tests process-level failure, not power loss or a concurrent legacy writer.

On return, preserve the latest legacy text and state. Offer the original separately if association is uncertain. A removed graph must not silently reappear. If the requested source is missing, corrupt or ambiguous, keep the readable board, warn and refuse a complete export. Never substitute the latest version, a preview or a stale backup. Before migration, back up the owning profile's plugin data and settings. If verification fails, stop writes, retain both pre-switch and post-edit copies, restore into a separate temporary home and reconcile by revision before any switch.

**Scope:** This is an internal Python API, not a registered tool or download route. It requires a trusted local profile directory and a filesystem with hard links and directory sync. A collision with existing state or history stops publication. The caller supplies the graph and matching prose. The reader checks their stored association, not the truth of the prose.

**Not verified:** actual Desktop or Webapp installation, same-chat routing, uninstall retention, ++ rendering, complete exports or all eight graph types.

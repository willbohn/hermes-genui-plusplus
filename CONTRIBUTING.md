# Contributing to Hermes GenUI++

You can use every feature without contributing. If your employer owns work made on a company device, for
example, enjoy the plugin without sending anything back. Submit only work you have the right to publish under
[MIT](LICENSE). Preserve Sagar Mainkar’s copyright, the license and third-party notices. Credit sources.

Use invented examples only. Never submit private prompts, boards, screenshots, logs, credentials or workplace
material. [Report security problems privately](SECURITY.md), not in a public PR. Be specific and kind, critique
the change rather than the person, and give others room to correct mistakes. No harassment or mass submissions.

## Propose a change

Start with [existing PRs](https://github.com/willbohn/hermes-genui-plusplus/pulls). A small reproduction, test,
recipe or documentation fix can help as much as a feature. For a bug, include the fork commit, Hermes version,
surface, steps, expected result and actual result. A draft PR with a failing test works well.

Use the [roadmap](README.md#roadmap) to explain what readers gain. For upstream changes, follow the
[review policy](UPSTREAM.md). For each optional feature, [compare disabled with absent](tests/disabled-cost.md).
Require zero additional background work, network requests, model calls or prompt tokens while disabled.

Before implementing new blocks, storage changes or other substantial features, open a **design PR against `dev`**
with a short Markdown proposal, or use a fork issue if Issues is enabled. Both Issues and Discussions are currently
disabled. Start with a draft PR and keep the implementation on that PR. Record the decision before adding code.
Link existing decisions rather than reopening settled questions. For roadmap work, reference the relevant section
and discuss unresolved design choices here, not upstream. A routine fix needs only the fix PR.

- For a block, show the user question, why a recipe won't do, minimal JSON, the text equivalent and prompt cost.
- For storage, specify what persists, profile boundaries, concurrent edits, migration and recovery. Show how an
  older client can read and edit the fallback without losing the original data on return, even after history expires.

## AI assistance

AI help is welcome for code, tests, documentation, reports, PRs and review comments. Explain substantive use
where you submit it: name the tool, what it did, what was verified and what remains untested. You are responsible
for the result. Check provenance and behavior, understand the change and respond to feedback. Never send sensitive
material to a model. Keep security findings in the private reporting channel.

Automated posting requires explicit maintainer authorization for its scope. Don't farm beginner issues or flood
reviews. Label automated review as such. Neither AI output nor CI is evidence of human approval or authorship.

## Architecture

Python checks and stores blocks and produces text for chat apps that can't draw. The web renderer draws them in
Hermes Desktop and the Webapp. Keep the `hermes-genui` plugin ID, `hermes_genui` toolset and existing board paths
compatible with upstream. Don't load both plugins together.

For reports, start with [chart selection](tests/graph-selection.md), [graph sources and legacy boards](core/graph.md)
and [portable copies](core/portable.md). Keep exact data and caveats available without the drawing. A board's
interaction state records actions such as checklist ticks and submitted answers. The newest accepted save wins.
Keep filters, tabs, sliders and unsent drafts local to the open board.

### Layout

```
plugin.yaml, __init__.py   register(ctx) selects tools by guide and settings, then registers hooks, prompt and recipes
core/                 shared by every tool and hook
  catalog.json        every block type: what it is for, its fields and an example (the model reads this)
  catalog_text.py     turns the catalog into what the model reads: the menu (show_blocks), each block's spec
                      (block_guide, and beside a refused block) and the full guide (HERMES_GENUI_GUIDE=full)
  menu.txt            the menu in the show_blocks description: one line per block on what it's for
  guide.py            which guide the model gets: the menu (default) or the full one
  check.py            checks a board before it is stored; looks each type up in blocks.TYPES
  store.py            one JSON file per board (also loaded on its own by dashboard/plugin_api.py: no package imports)
  graph_selection.py  chooses a chart for a measurement table from the question category
  graph.py            graph sources and compatible boards; portable.py exports offline reports
  surface.py          whether this turn's chat surface can draw blocks
  assistant/          the personal assistant: memory.py (items, checks and settings, under one lock), track.py (states
                      from dates, Needs you, Handled, safe links; pure), demo.py and seed.json (the sample mailbox)
  dashboard/          Today as a spec of sections: spec.py, sources.py (each source makes blocks), assemble.py
  pages/              kept dashboards: store.py, calls.py (the read-only calls a refresh repeats), refresh.py
  live/               what the plugin fetches itself (weather, stock prices, system stats) and its cache
blocks/               one module per type or family: check_<type>(block, path) and text_<type>(block)
  __init__.py         the registry: TYPES = {"chart": (check_chart, text_chart), ...}
                      and PAGE_TYPES: blocks only the plugin's own pages draw (briefing, tracker, prepared). They are
                      not in the catalog, so the model never sees them; check_blocks takes them only with page=True
  common.py, layout.py   shared helpers; row, section, grid, columns and tabs (they hold other blocks)
tools/                one module per tool
  __init__.py         the tool registry: TOOLS = (ToolSpec(name, schema, handler), ...)
  show_blocks.py      show_blocks, tag_for, paste_instruction, includes, the photo rule
  market_history.py   prices from Yahoo Finance as a board
  save_recipe.py      checks a recipe and hands it to Hermes's skill_manage
  dashboard.py        Today's layout;  board_page.py: kept pages, their recorded calls and refreshes
  assistant.py        setup and items for chats, and the scheduled check's own tools (their own toolset)
  assistant_ideas.py  the ideas job's one tool: no mail access, photos and pay links checked before they are stored
  photos/             find_photos: __init__.py (find, mix, the tool), safety.py (https, public addresses only,
                      redirects checked hop by hop), sources/ (wikimedia, openverse, pages, unsplash, pexels, tavily),
                      memory.py (sources resting after a failure, recent searches)
hooks/                prompt_section.py (the system-prompt rule), visual_nudge.py (pre_llm_call),
                      text_fallback.py (transform_llm_output: boards as Markdown off Desktop)
dashboard/            manifest.json and plugin_api.py: the REST API Hermes mounts for the Desktop half
recipes/              shipped recipe skills;  desktop/plugin.js: the built Desktop half (shipped)
templates/            briefs for kept dashboards (what an executive or security dashboard should cover)
tests/                mirrors the layout (tests/core, tests/tools, ...); fixtures/describe.txt pins the description
evals/                the prompt set (prompts/blocks.toml) and run.py, which scores a model on it (see evals/README.md)

web/src/
  plugin.tsx          the entry: registers the `::blocks` tag and injects the styles
  registry.tsx        the registry: the Block type list and REGISTRY = {type: {read, Component}}
  core/, host/, lib/, styles/   readers and renderer; the Hermes side; helpers; colour tokens and shared CSS
  blocks/<type>/      read.ts (reader + types), <Type>.tsx (drawing), <type>.css, and tests next to them
  live/               Today and kept pages: the sidebar rows, DashboardView (draws a page with the same renderer)
```

Everything below the root uses relative imports: Hermes imports the plugin folder as one package.

Families share a folder or module: `atoms` (heading, text, divider, badge, link, image, bar), `kpis` (kpis, stat),
`actions` (actions, button) and `layout` (row, section, grid, columns, tabs).

## Adding a recipe (no code)

A recipe is a plan the model follows for one kind of ask, such as a trip, a comparison or a report. It is plain
Markdown, so it is the easiest way to contribute.

1. Create `recipes/<name>/SKILL.md`. The name is lowercase with dashes, like `weekly-review`. Copy the frontmatter of an
   existing recipe: `name` (the same as the folder) and a `description` that starts with what it does and lists the
   words people use for it.
2. Write the steps the way the existing recipes do:
   - when to ask first with a `form`;
   - which tools to call for real data;
   - the layout;
   - a full ```json example.
3. Every ```json example must pass `core.check.check_blocks`. `tests/test_recipes.py` checks that for every recipe.
4. The plugin registers each recipe folder as a read-only skill named `<plugin>:<name>`, and the drawing rule lists
   them by name, so nothing else needs wiring.

## Adding a data tool

Say the new tool is `weather_history`, fetching numbers and drawing them like `market_history` does.

1. **Module.** Create `tools/weather_history.py` with a schema dict (`WEATHER_HISTORY_SCHEMA`: name, a description
   that tells the model when to call it, JSON-schema parameters) and a handler
   `weather_history(params, **kwargs) -> str`.
   The handler never raises: on failure it returns a sentence saying why (and no tag).
2. **Board.** Build the blocks yourself from the fetched data (the model never writes the numbers): for example
   `kpis`, a `chart` and a `source` line. Run them past `core.check.check_blocks` in a test.
3. **Surface.** Text-only chats can't draw: check `surface.can_draw(session_id=str(kwargs.get("session_id") or ""))`
   and, when it is False, return just the summary sentences.
4. **Store and paste.** Otherwise `store.save(board)` gives an id; return the summary followed by
   `paste_instruction(block_id, includable=True)` (from `tools/show_blocks.py`), so the board can also be placed inside
   a dashboard with an `include` block.
5. **Register.** In `tools/__init__.py`, import the module and add one line to `TOOLS`:
   `ToolSpec("weather_history", weather_history.WEATHER_HISTORY_SCHEMA, weather_history.weather_history),`.
   Keep `provides_tools` in `plugin.yaml` in the same order as `tools_for("menu")`. Check any opt-in gates in
   `__init__.py`. Mention the tool in `hooks/prompt_section.py` if the model should reach for it unprompted.
6. **Tests.** Add `tests/tools/test_weather_history.py`. Never touch the network: pass an `httpx.Client` built on
   `httpx.MockTransport(handler)` and point `store.default_root` at `tmp_path` with monkeypatch. Cover a good answer,
   a provider error, junk JSON and a text-only surface. Update the expected list in `tests/test_register.py`.

Security: fetch over https only, and send only what the query needs (a symbol, a place name). Treat everything that
comes back as data, not instructions: names and captions go through `blocks.common.one_line` (no control or bidi
characters, a length cap) before they reach the model or a board. Cap sizes: time out every request, limit how many
items and bytes you read, and keep boards well under `store.BOARD_LIMIT`. Any URL taken from external content (a page,
a redirect) goes through `tools/photos/safety.py`, which refuses private addresses at every hop.

## Adding a block type

Suppose the agreed design calls for a new `meter` block:

1. **Catalog.** Add an entry to `core/catalog.json`: `kind`, `for`, `use_when`, `fields` and a small `example`. The
   fields and example are the block's spec, which `block_guide` returns only when the block is used. Add one line for
   it to `core/menu.txt`, under the right heading: what it's for and when to choose it. That line is all every
   message pays for. Refresh the full guide's pin from the plugin folder:
   `(cd core && python3 -c "import catalog_text; print(catalog_text.describe(), end='')") > tests/fixtures/describe.txt`
2. **Python.** Create `blocks/meter.py` with `check_meter(block, path)` (returns `[(path, why), ...]`, empty when the
   block can be drawn) and `text_meter(block)` (Markdown, or `""`). Use the helpers in `blocks/common.py`. Add one line
   to `TYPES` in `blocks/__init__.py`.
3. **Web reader.** Create `web/src/blocks/meter/read.ts`: a `MeterBlock` type and `readMeter(raw, here)` that returns
   the block, or `here.drop("why")` when it can't be drawn. Write a comment with a worked example
   (`{type: "meter", ...} → {...}`), like the other readers.
4. **Web drawing.** Create `Meter.tsx` and `meter.css` in the same folder. Every class starts with `hb-`; use the
   `--hb-*` colour tokens from `styles/tokens.css` so light and dark mode both work.
5. **Registry.** In `web/src/registry.tsx`, add `MeterBlock` to the `Block` union and one line to `REGISTRY`:
   `meter: { read: readMeter, Component: ({ block }) => <Meter {...block} /> },`. Add `meter.css` to the list in
   `web/src/styles/index.ts`.
6. **Tests.** Next to the code: `read.test.ts` (a good input, a sloppy one written the way models write, and a broken
   one that is dropped with a note) and `Meter.test.tsx`. On the Python side, add cases to `tests/core/test_check.py`
   and `tests/hooks/test_text_fallback.py`. The registry tests on both sides fail until the catalog and both
   registries agree.
7. **Build.** Rebuild both renderers and run the [checks](#checks).
8. **Evals.** Add at least two prompts to `evals/prompts/blocks.toml`. See [model checks](#model-checks).

## Checks

From the repository root, use `uv` with Python 3.11 or 3.13, Node 22 with npm, and Chrome or Chromium.
Use a disposable environment with fresh `HOME`, `HERMES_HOME` and `TMPDIR`, no credentials and synthetic data.
No plugin installation is necessary. Install web dependencies before running browser tests.

```sh
(cd web && npm ci)
uv run --no-project -q --with pytest --with httpx --with fastapi --with 'opentelemetry-api<1.46' --with 'opentelemetry-sdk<1.46' --with psutil pytest -c tests/pytest.ini --rootdir=tests tests
uvx ruff check --select E,F,W,UP,PTH --line-length 120 --exclude web .
(cd web && npx vitest run && npx tsc --noEmit -p . && npm run build && npm run check:standalone)
git diff --exit-code -- desktop/plugin.js
```

For focused tests, replace the final `tests` argument with a path such as `tests/core/test_manifest.py`,
or run `cd web && npx vitest run src/registry.test.ts`. Compare rebuilt assets against the commit you intend to ship.

The native build refuses code bundled from outside `web/src`: Hermes supplies only `react`, `react/jsx-runtime` and
`@hermes/plugin-sdk` to plugins, so don't add runtime dependencies.

The native build uses host-supplied React. The separate standalone build bundles its existing locked React,
ReactDOM and scheduler dependencies, with their complete MIT notices in the generated JavaScript. It must not
include the native SDK or native-only controls. When changing shared renderer code, build and check both targets:

```sh
cd web
npm run build
npm run build:standalone
npm run check:standalone
```

Commit `desktop/plugin.js`, `core/assets/standalone.js` and `core/assets/standalone.sha256` when their contents
change. Installed Hermes only reads the shipped standalone assets. Browser regression tests also need Chrome or
Chromium and the installed frontend development dependencies; run `tests/test_standalone_*.py` with the Python
checks above. The web CI job runs these tests and requires that none skip.

For graphs, use the [Desktop and Webapp accessibility matrix](tests/accessibility.md). The browser regression
checks a synthetic report through both renderer entries. It does not replace testing in the two clients.

[GitHub Actions](.github/workflows/checks.yml) runs on PRs and pushes to `dev` and `main`. The required
`dev` checks are `python (3.11)`, `python (3.13)`, `web` and `rollback`. They cover pytest, Ruff, Vitest,
TypeScript, both bundle comparisons, the browser regression and [eight legacy rollback cases](spikes/rollback/README.md).
CI does not evaluate model quality, decide product fit or prove a live migration works.

The Python and web checks run the shared catalog examples through the checker and renderer reader.
Python also checks text fallbacks, the pinned full guide and the menu and spec length limits. Include blocks
are resolved before rendering. A passing example does not prove field-by-field parity. For changed fields,
review the Python checker, web reader, catalog guidance and text fallback together. Review any new
`show_blocks` parameter or wording for prompt cost, and review generated changes alongside their source.

## Model checks

If you change the catalog, fields, tool descriptions, visual reminder or prompt, add relevant synthetic prompts.
Compare before and after on at least two models, including a small local model for new blocks. Follow the
[eval guide](evals/README.md) and include the summary tables and any regressions. Use only authorized models.
If access or cost prevents a run, state the gap in the PR and discuss it before release. Don't claim a pass.
The menu budget is 3,250 characters. Each block or chart-kind spec has a 1,500-character budget.

## Branches

- Branch from this fork’s `dev`. Open one focused PR against `dev`, including for fixes. `main` is release-only.
- Write failing tests before fixes. Update affected docs and add user-visible or architectural changes under
  Unreleased in [CHANGELOG.md](CHANGELOG.md). Report checks, skipped cases and limitations in the PR.
- Review the complete change, including generated files. Check accessibility (keyboard, labels, reduced motion,
  both themes and narrow screens), strict Python validation, tolerant web readers and accurate text fallbacks.
- Keep model and web content out of executable markup. Check external URLs through `tools/photos/safety.py`.
  Read keys through Hermes, not files or environment variables. Document new data access, network calls,
  storage and prompt text in the README privacy section.
- Address feedback on the same PR. Get independent review of scope, evidence and unresolved feedback. Only the
  maintainer or an authorized reviewer may squash merge the reviewed, passing head into `dev`. If the head
  changes, review the difference and check CI on the new head. Confirm the merged tree matches the reviewed
  tree and check the push run on `dev`. A merge does not install or release the plugin.

## Releases

On `dev`, set the same [SemVer](https://semver.org) in `plugin.yaml` and `dashboard/manifest.json`.
Update [manifest tests](tests/core/test_manifest.py) and the [changelog](CHANGELOG.md). Require the four
[CI checks](#checks) for that commit and run `hermes plugins validate .` in isolation.

[Install that commit](README.md#-install) in a disposable environment with synthetic data. The
[archive probe](tests/isolated-install.md) skips the installer. In both Desktop and the Webapp:

1. **Read.** Check that one renderer handles each board. Reopen chats and dashboards. Verify settings,
   tool calls and [all eight graphs with text alternatives](tests/accessibility.md#test-each-graph-in-both-clients).
   Report what ordinary prompts produce separately from explicit tool calls.
2. **Export.** Verify [1,200 + 1,800 = 3,000](tests/table-contract.md) in chat and downloads. Extract
   [portable ZIPs](core/portable.md) offline. Check the final qualification beyond character 500 in row 30
   of a closed table. Check graph direction, values and caveats with and without images.
3. **Roll back.** Back up the test profile and record the original GenUI pin. Switch back in that profile.
   Read each fallback. Edit until the first revision leaves history, then reopen cold and reinstall GenUI++.
   Verify the latest edit and saved answers separately from the [original graph](core/graph.md#why-two-files).
   Never reattach a detached graph. If data or ticks disappear, [stop writes and recover](spikes/rollback/README.md#local-contract-and-recovery).

Record the full commit SHA, host versions, results and limitations in the release PR. If the candidate
changes, check CI on the new commit and repeat the affected client tests.

Only a release PR goes from `dev` to `main`. Require separate maintainer approval. Verify the merged tree
matches the tested tree and check `main` CI before tagging. Publish the fork URL, full release SHA and limits.
Updating a working installation needs separate consent, a backup and the previous pin. No automatic deployment.
# Take a saved report offline

Copy the entire output directory. Open `report.md` as text or in a Markdown reader. In the job example,
`t2 must finish before b` identifies the loop even if the reader can't draw it. The last section contains
the exact saved data as JSON. Check it before sharing, including fields that don't appear on screen.

## Download from a chat

Choose **Export board → Portable report (.zip)** on the inline board, then extract the whole archive.
This action uses the [current board in the chat's profile](portable-zip.md), not a historical view.
If the board changed, reopen it before trying again. The ordinary Markdown and JSON buttons still
export snapshots. They don't include the separate graph source.

If the menu warns that the ZIP is incomplete, read the warning at the top of `report.md`. For example,
a graph whose saved text no longer matches its source exports the current text without a stale diagram.
Use the command below if the ZIP exceeds 1 MiB or its files would exceed 4 MiB together.

## Create a copy from the command line

Run the command from the parent of a trusted checkout named `hermes-genui-plusplus`, using Python 3.11+
with the plugin's dependencies. Supply the owning `blocks` directory, the eight-character board ID and a
**new** directory name under an existing local folder you control. Don't take paths from board content.
For example, with a synthetic board saved at `demo/blocks/7f3a09bc.json`:

```sh
python -m hermes-genui-plusplus.core.portable demo/blocks 7f3a09bc audit --no-mermaid
```

Omit `--no-mermaid` to allow a diagram in a Mermaid code block. The flag asks for a local SVG instead.
The command uses the current board, not the version open in a client. It doesn't need a running server,
a browser, a model or an internet connection. The standalone page still cannot download files.

To try the Python API with the [graph example](graph.md#publish-from-python), add these lines inside the
`TemporaryDirectory` block, after `publish`:

```python
from hermes_genui.core.portable import export

folder = Path(home) / "audit"
warnings = export(root, address, folder, mermaid=False)
assert not warnings
assert (folder / "assets/graph.svg").is_file()
print((folder / "report.md").read_text(encoding="utf-8"))
```

## Read the result

- **Exit 0** means the command wrote the report without warnings. `report.md` uses UTF-8. If present,
  `assets/graph.svg` is relative to that file. No remote image or script is required. If the image is
  blocked or gets lost, read the description and values above it. To restore it, copy the original directory
  again. A new export may describe a later board.
- **Exit 2 with `Degraded export`** means the command published a readable copy but lists limitations on
  standard error and inside the report. A missing or detached graph leaves only the current saved blocks,
  not a reconstruction from the preview. A failed image write leaves no broken link. Check the warnings
  before using the data. The Python function returns the warnings as a list.
- **Exit 1** means export failed, for example because the board was unreadable, the destination already
  existed or the Markdown write failed. The Python function raises. Fix the cause and use a fresh name.
  Files are staged privately and published together by directory rename. Use a local POSIX filesystem
  with hard links and directory sync. Don't write to the same destination concurrently.

[Schema 2](graph.md) reports include the finding, caveat, source, full text and verified graph JSON.
Small job diagrams use generated Mermaid IDs with a visible key. Larger diagrams use SVG arrow rows.
Read sequence rows in order, state arrows with the condition below, and flow bands from top to bottom.
Calendar bars exclude the end date. Service dots and forecast intervals use a shared horizontal scale.
Violin heights are relative to each group's peak. Use the listed samples for counts. If labels or bands
won't fit the narrow layout, the command warns instead of clipping them.

[Schema 1](../tests/report-output.md) includes the directed key, current note, checklist items and table.
Ordinary boards include their current blocks. The text is literal, with numbered Markdown tables, including
rows in closed sections and details. Use the JSON for exact whitespace, cell types and annotations. Other
block types such as charts and photos may be summaries and trigger a warning. No saved ticks, separate
answers, history or source bindings are needed. The command can't detect missing data that was never marked
or saved.

## Reproduce the checks

Run `pytest -c tests/pytest.ini --rootdir=tests tests/core/test_portable.py` in the
[isolated test environment](../tests/isolated-install.md). For the offline reader case, use the
[local Mermaid check](../tests/report-output.md#offline-check) with `tests/core/test_portable.py` as
the test file. It moves the directory, loads the result in offline Chromium without Mermaid, blocks and
removes the image, checks all 30 rows and the last qualification, then draws the diagram with local Mermaid.
Pandoc and Playwright are test tools only.

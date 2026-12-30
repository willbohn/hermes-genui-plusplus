# Download one portable report

**Export board → Portable report (.zip)** gives Desktop and Webapp readers the same files as
`python -m hermes-genui-plusplus.core.portable` with default options. See the [offline guide](portable.md)
and [roadmap](../README.md#roadmap).

## Which data travels

The host routes the chat's `sessionId` to its Hermes server and profile. The ordinary board load adds
`?portable=1`. Only a current board in `store.default_root()` gets a `portable_ref`. The digest covers
the resolved store, board ID and saved JSON, including any version. It's a freshness check, not permission.
Symlinked stores and board files get no reference. Neither do explicit version requests. Cross-profile fallback views,
missing session IDs and older servers without references keep the other downloads.

Selecting ZIP sends one `GET /blocks/{id}/portable?version=N&ref=...`. The server reads only the effective
profile's current board, never a client path or another store. It checks the version (1 if unstamped)
and reference on the same `Report` it packages. Later edits don't change those bytes. Source revision 1
is independent of the board version. The [graph reader](graph.md) checks the original against the current
board, including its saved binding. A detached or missing marked source leaves the current blocks only.

The shared writer produces `report.md` with readable text, tables and exact JSON. Small dependency
diagrams can use Mermaid. A generated image, if present, is always `assets/graph.svg`. No remote images,
separate interaction state, history or server-side ZIP files. The standalone renderer gains no download control.

The two files together may occupy up to 4 MiB before compression. The ZIP may occupy up to 1 MiB before
base64 encoding. The SDK carries JSON with `ref`, `version`, `warnings`, `size` in bytes and `zip` in
base64. These are application limits, not a guarantee that every host accepts the response.

## What readers see

Opening the menu makes no export request. While Markdown or ZIP is pending, the menu ignores other selections.
Dismissing the menu, navigating away or replacing the drawing discards late replies. A successful ZIP
download closes the menu unless the writer returned warnings, such as an omitted image. Those appear in
the open menu and the report. Saved data can include hidden rows and fields. Review it before sharing.

For a stale drawing (409), reopen the current board. For an oversized report (413), use the local command.
Invalid requests (400), unreadable or missing boards (404), writer failures (503) and failed transfers save nothing.

## Acceptance

The API tests compare archive members with the command's writer. The Chromium test drives the shipped
plugin through a test SDK and inspects the downloaded archive, including a collapsed table's final long cell.
This doesn't test an installed host's download policy. Removing the control and route needs no migration.

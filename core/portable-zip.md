# Download one portable report

**Proposal for Desktop and Webapp.** [Roadmap §3](https://github.com/willbohn/hermes-genui-plusplus/blob/aad88ec1b085bfa84ba4712d513e91b741656ff7/ROADMAP.md#3-keep-reports-useful-outside-hermes) calls for a report that still makes sense outside Hermes. The [local exporter](portable.md) already writes it. Add **Export board → Portable report (.zip)** beside Markdown and JSON so readers don't need a shell or a path to the store.

## Which data travels

On selection, use the board’s existing session-scoped plugin connection. The server reads only the effective profile’s current board and its verified graph source. Bind the request to the drawing with a server-generated reference covering the store, board ID and saved content, including the version. The reference checks freshness, not permission. Never accept a directory or switch stores to satisfy a request. Reject stale versions and archived views rather than substituting newer data. Ignore late replies after the view or menu changes.

Use the same in-memory document as the command instead of rebuilding a report from visible elements. Python packages `report.md` and, when generated, `assets/graph.svg` under fixed names. Return the bounded ZIP as base64 over the SDK’s JSON channel. Save it through the existing browser download control. This costs one request on selection and no new runtime dependency, model call, photo fetch, persistent server copy or change to storage. The standalone page stays read-only.

## What readers see

Explain that the ZIP can include hidden rows and exact data. Leave out separate answers, history and unrelated boards. For missing or detached graph data, keep the saved text, flag the incomplete copy in the menu and Markdown, and never attach an unverified original. Refuse failed or oversized responses without saving a file. Keep the existing snapshot downloads available.

## Acceptance

Download and open a real ZIP offline. Compare members with the command for Mermaid and SVG reports. Check the final long cell in a collapsed table, missing sources, profile and revision changes, keyboard use, cancellation and retry. Verify that opening the menu alone makes no export request. Removing the control and route needs no migration.

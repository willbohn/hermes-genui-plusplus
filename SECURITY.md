# Security policy

## Reporting a vulnerability

Use [Report a vulnerability](https://github.com/willbohn/hermes-genui-plusplus/security/advisories/new)
in **Security** on `willbohn/hermes-genui-plusplus`. This goes to the fork, not upstream. If the form is
unavailable, keep the details confidential. Do not use public issues, PRs, comments or commits.

Include the fork commit, affected surface, impact and minimal steps with invented data. Never send credentials,
private prompts, boards, logs, screenshots or employer material, even privately. Disclose substantive AI assistance
without sending findings to a model. Coordinate disclosure and any public credit with the maintainer.

## What's in scope

- **Model or web content running code in Desktop.** Any way a block, a board or a fetched page gets HTML, script or
  markup past the plugin's components.
- **Reaching private networks or local files.** Any way the photo or page fetcher reaches a private address, follows a
  redirect it shouldn't, or reads files.
- **Hidden actions from buttons, forms or tiles.** A button, form or tile sending something the user didn't see, such
  as a slash command, a shell line or an `@file` reference.
- **Formulas.** Calculator or simulation formulas evaluating anything but arithmetic, or running without limits.
- **Keys.** Keys read from anywhere but Hermes's own secret store, or written into a board or log.

## Supported versions

Report problems with this fork’s development builds here. The inherited 0.5.0 version does not identify
a fork release. Check the source and commit before testing a fix in isolation.

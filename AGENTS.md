# Hermes GenUI++

This fork keeps the `hermes-genui` identity for compatibility. Do not run both copies together.
Target `dev`. See [contribution and AI rules](CONTRIBUTING.md), [private reporting](SECURITY.md),
[upstream policy](UPSTREAM.md) and [release checks](CONTRIBUTING.md#releases).
Document user-visible changes in [Unreleased](CHANGELOG.md#unreleased).

- `core/` owns saved boards and graph sources. `dashboard/plugin_api.py` is imported by path.
  A board ID alone does not establish ownership or identify a revision. Never reattach a graph by its text.
- `web/src/host/` serves Desktop and Webapp. Keep native controls out of the standalone page.
  Rebuild shipped bundles from source. Preserve the readable fallback and exact data in [offline reports](core/portable.md).
- Use synthetic data and a [disposable environment](tests/isolated-install.md). From the root with the
  [test dependencies](CONTRIBUTING.md#checks) installed, run `pytest -c tests/pytest.ini --rootdir=tests tests/dashboard/test_plugin_api.py -k portable` for the ZIP route.
  Run `cd web && npm run build && npm run typecheck` for the native renderer.
- [CI](.github/workflows/checks.yml) checks code, bundles, browser behavior and legacy compatibility.
  It does not replace independent review, an installed-client rehearsal or a release decision.

# Check a GenUI++ build without changing your installation

Run these commands in Bash at the repository root. Use trusted commits only. A temporary home keeps test data
separate, but it does not sandbox arbitrary code. The commands need Git, tar, Node.js with npm, uv, and access
to public dependency registries. CI uses Node 22 and Python 3.11 and 3.13. The local check also ran on Linux
with Node 26.15.1, npm 12.2.3, uv 0.14.0 and Python 3.13.18.

## Rebuild both renderers

Use `HEAD` to test a committed candidate. To reproduce the original CI baseline, set `rev` to
`049ca5b36978404e59a640435db217bd46c1bdcb`. That revision predates `installed.test.mjs`.

```bash
rev=$(git rev-parse HEAD)
(
  set -euo pipefail
  work=$(mktemp -d)
  trap 'rm -rf -- "$work"' EXIT
  mkdir "$work/src" "$work/home" "$work/tmp"
  git archive "$rev" | tar -xC "$work/src"
  cd "$work/src"
  env -i PATH="$PATH" HOME="$work/home" HERMES_HOME="$work/home/.hermes" TMPDIR="$work/tmp" UV_PYTHON=3.13 bash -ec '
    cd web
    npm ci --no-audit --no-fund
    npm run build
    npm run build:standalone
    npm run check:standalone
    npm run typecheck
    npm test -- installed.test.mjs src/bundle.test.ts src/host/register.test.tsx src/registry.test.ts
    cd ..
    uv run --no-project -q --with pytest --with httpx --with fastapi --with psutil \
      --with "opentelemetry-api<1.46" --with "opentelemetry-sdk<1.46" \
      pytest -c tests/pytest.ini --rootdir=tests tests/test_register.py tests/tools/test_{block_guide,show_blocks}.py
  '
  cd - >/dev/null
  for file in desktop/plugin.js core/assets/standalone.js core/assets/standalone.sha256; do
    git show "$rev:$file" | cmp - "$work/src/$file"
  done
)
```

`cmp` prints nothing on a byte match. Compare against Git because the standalone build rewrites its own digest.
For the full suites, use `npm test` and replace the pytest file list with `tests`. Install Chrome or Chromium
for the standalone browser checks. CI requires all standalone browser cases to run without skips.

## Check discovery with Hermes Agent

Export `HERMES_REPO` as the path to a local Hermes Agent Git checkout containing `f17c9b38bcda1788bdfbfc05907c06b81cc48b64`.
Export `HERMES_PYTHON` as the absolute path of a compatible Hermes virtual environment's Python with the CLI and
Webapp dependencies installed (tested with Python 3.14.9). Use an absolute temporary directory outside both
checkouts. Allow space for the Hermes source archive and a fresh dependency sync.

```bash
bash tests/isolated_install.sh "$rev"
```

The local test copies the commit into a fresh `plugins/hermes-genui` folder. It runs `plugins validate`,
`plugins doctor --ci` and `plugins enable hermes-genui --no-allow-tool-override` against a clean archive of
Hermes. A generated package-manager workspace can reference unrelated local plugins that are absent from a
fresh home. The script removes its temporary home, runtime, and caches on exit.

Expect one user plugin and 14 distinct default tools at the baseline. The two declared tools
`check_render_capability` and `standin_photos` are off by default. Validation also reports existing store
and Desktop SDK cautions. The probe dispatches `block_guide` and `show_blocks` through Hermes, checks the
saved board against the synthetic input, and calls the Webapp's discovery routes in process. A second scan
must leave one unchanged copy of `desktop/plugin.js`.

CI runs the shipped entry in jsdom with a test SDK and synthetic REST responses. It checks that one `blocks`
directive draws the requested board. The Hermes probe is local only. Neither test launches Electron or a Webapp
session, installs from the catalog, or checks migration and rollback.

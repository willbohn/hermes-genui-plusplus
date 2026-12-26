#!/usr/bin/env bash
# Install tracked files only. A clean Hermes archive keeps PM from resolving unrelated local plugins.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${HERMES_REPO:?Set HERMES_REPO to a local Hermes Agent Git checkout}"
: "${HERMES_PYTHON:?Set HERMES_PYTHON to the absolute path of its Python interpreter}"
host=f17c9b38bcda1788bdfbfc05907c06b81cc48b64
plugin=$(git rev-parse --verify --end-of-options "${1:-HEAD}^{commit}")
probe=$PWD/tests/isolated_install.py
scratch=$(mktemp -d "${TMPDIR:-/tmp}/genui.XXXXXXXX")
scratch=$(cd "$scratch" && pwd -P)
trap 'find "$scratch" -type d -exec chmod u+w {} + && rm -rf -- "$scratch"' EXIT
package=$scratch/home/.hermes/plugins/hermes-genui
mkdir -p "$scratch/host" "$scratch/tmp" "$package"
printf 'GenUI %s on Hermes %s\n' "$plugin" "$host"
git archive "$plugin" | tar -xC "$package"
git -C "$HERMES_REPO" archive "$host" | tar -xC "$scratch/host"
cd "$scratch/home"
touch .genui-test
python_host() {
  env -i PATH="$PATH" HOME="$PWD" HERMES_HOME="$PWD/.hermes" HERMES_RUNTIME_DIR="$scratch/run" \
    TMPDIR="$scratch/tmp" PYTHONPATH="$scratch/host" "$HERMES_PYTHON" -BsP "$@"
}
python_host -c '
import hermes_cli, os, pathlib
from hermes_constants import get_default_hermes_root, get_hermes_home
assert pathlib.Path(hermes_cli.__file__).parents[1] == pathlib.Path(os.environ["PYTHONPATH"])
assert get_default_hermes_root() == get_hermes_home() == pathlib.Path.cwd() / ".hermes"
'
python_host -m hermes_cli.main plugins validate "$package"
python_host -m hermes_cli.main plugins doctor "$package" --ci
python_host -m hermes_cli.main plugins enable hermes-genui --no-allow-tool-override
python_host "$probe"

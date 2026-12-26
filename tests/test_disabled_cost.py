"""Compare the stand-in photo tool with a build that does not contain it."""

import json
import shutil
import subprocess
import sys
from pathlib import Path
from typing import TypedDict

import pytest
from conftest import ROOT


class Reading(TypedDict):
    prompts: list[str]
    jobs: int
    model_calls: int
    requests: int


Trace = dict[str, Reading]


def build(home: Path) -> Path:
    package = home / "hermes_genui"
    package.mkdir(parents=True)
    for folder in ("blocks", "core", "hooks", "recipes", "tools"):
        shutil.copytree(ROOT / folder, package / folder, ignore=shutil.ignore_patterns("__pycache__"))
    for file in ("__init__.py", "plugin.yaml"):
        shutil.copyfile(ROOT / file, package / file)
    return package


def measure(package: Path, enabled: bool = False) -> Trace:
    home = package.parent
    raw = subprocess.check_output(
        [sys.executable, "-I", "-B", str(ROOT / "tests/disabled_cost.py"), "on" if enabled else "off"],
        cwd=home, timeout=15, text=True,
        env={"HOME": str(home), "HERMES_HOME": str(home / ".hermes"), "TMPDIR": str(home), "TZ": "UTC"},
    )
    return json.loads(raw)


def remove_standin(package: Path) -> None:
    """Remove only this option in the control copy, preserving the shared image_generate hook."""
    (package / "tools/standin_photos.py").unlink()
    for file, start, end in (
        ("__init__.py", "from .hooks import tool_photos", "from .hooks.visual_nudge"),
        ("__init__.py", "    standin_on =", "    for tool in _tool_specs()"),
        ("__init__.py", '        if tool.name == "standin_photos"', "        ctx.register_tool("),
        ("tools/__init__.py", "    standin_photos,", ")\n"),
        ("tools/__init__.py", '    ToolSpec("standin_photos"', "\n"),
        ("plugin.yaml", "standin_photos, ", "save_recipe"),
        ("plugin.yaml", "  photo_test_tool:", "  unsplash_access_key:"),
        ("hooks/tool_photos.py", "# The plugin's own stand-in", "MAX_URLS ="),
        ("hooks/tool_photos.py", "def record_standin(", "def _observed("),
        ("hooks/tool_photos.py", ' or (tool_name == "standin_photos"', "\n"),
    ):
        path = package / file
        text = path.read_text(encoding="utf-8")
        left = text.index(start)
        path.write_text(text[:left] + text[text.index(end, left):], encoding="utf-8")
    for path in [*package.rglob("*.py"), package / "plugin.yaml"]:
        text = path.read_text(encoding="utf-8")
        assert not any(key in text for key in ("standin_", "record_standin", "photo_test_tool")), path


def check_pair(absent: Trace, disabled: Trace) -> None:
    for phase, snapshots, calls in (("startup", 1, 0), ("idle", 0, 0), ("chat", 3, 3)):
        control = absent[phase]
        assert len(control["prompts"]) == snapshots and all(control["prompts"]), phase
        assert control["model_calls"] == calls and control["jobs"] == control["requests"] == 0, phase
        assert disabled[phase] == control, phase


def test_rejects_a_disabled_tool_that_still_does_work(tmp_path: Path) -> None:
    package = build(tmp_path)
    # A broken candidate schedules work on import and leaks into registration even with its setting off.
    with (package / "tools/standin_photos.py").open("a", encoding="utf-8") as f:
        f.write('\nimport threading\nthreading.Timer(3600, lambda: None).start()\n')
    with (package / "__init__.py").open("a", encoding="utf-8") as f:
        f.write('''
    ctx.register_skill("extra", "unused", description="Extra prompt text")
    ctx.complete("extra call")
    import httpx
    try:
        httpx.get("https://example.invalid/refresh")
    except httpx.RequestError:
        pass
''')
    trace = measure(package)
    startup = trace["startup"]
    assert "Extra prompt text" in startup["prompts"][-1]
    assert startup["jobs"] == 1
    assert startup["model_calls"] == 1
    assert startup["requests"] == 1
    absent = build(tmp_path / "control")
    remove_standin(absent)
    control = measure(absent)
    # A single extra event is enough, even with every other reading clean.
    baseline = control["startup"]
    changes: list[Reading] = [
        {**baseline, "prompts": startup["prompts"][-1:]},
        {**baseline, "jobs": startup["jobs"]},
        {**baseline, "model_calls": startup["model_calls"]},
        {**baseline, "requests": startup["requests"]},
    ]
    for changed in changes:
        with pytest.raises(AssertionError, match="startup"):
            check_pair(control, {**control, "startup": changed})


def test_standin_has_no_disabled_cost(tmp_path: Path) -> None:
    first = None
    for pair in range(1, 7):
        order = ("absent", "disabled") if pair % 2 else ("disabled", "absent")
        traces = {}
        for variant in order:
            package = build(tmp_path / str(pair) / variant)
            if variant == "absent":
                remove_standin(package)
            traces[variant] = measure(package)
            for phase, reading in traces[variant].items():
                sizes = [len(prompt.encode()) for prompt in reading["prompts"]]
                print(pair, variant, phase, "prompt bytes", sizes, "jobs", reading["jobs"],
                      "model calls", reading["model_calls"], "requests", reading["requests"])
        check_pair(traces["absent"], traces["disabled"])
        if first is None:
            first = traces["absent"]
        assert traces["absent"] == first, "unstable baseline"

    assert first is not None
    enabled = measure(build(tmp_path / "enabled"), enabled=True)
    assert "standin_photos" in enabled["startup"]["prompts"][0]
    with pytest.raises(AssertionError, match="startup"):
        check_pair(first, enabled)

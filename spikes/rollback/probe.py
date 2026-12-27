"""Run the two original GenUI releases against disposable boards. No Hermes installation or HTTP server."""

import importlib
import importlib.util
import io
import json
import os
import shutil
import subprocess
import sys
import tarfile
import tempfile
from itertools import product
from pathlib import Path
from types import ModuleType
from typing import Literal

from fastapi import FastAPI
from fastapi.testclient import TestClient
from playwright.sync_api import Browser, expect, sync_playwright

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
BASE = "394e03c8af13e4492417f52d551e39c7378584a1"
PINS = {"0.5.0": BASE, "0.4.1": "4ef4780ceee77a6e21829cfcfd3968962994e57d"}
GRAPH = {"schema": 1, "kind": "dependency", "edges": [["build", "test"], ["build", "package"]]}
FALLBACK = {"type": "text", "text": "Build must finish before Test and Package. Timing unknown."}
TICKS = {"type": "checklist", "items": ["Inspect logs", "Confirm retry"]}
REVIEW = "Hold retry pending log review"
SPEC = {"title": "Synthetic Today", "sections": [{"from": "assistant.summary"}]}
CONFIG = {"source": "demo", "temperature_unit": "fahrenheit"}
ROWS = [[f"record-{i:02d}", "ok"] for i in range(1, 31)]
ROWS[-1][1] = "detail " * 80 + "FINAL QUALIFICATION"
TABLE = {"type": "table", "columns": ["Record", "Note"], "rows": ROWS}
BLOCKS = [FALLBACK, TICKS, {"type": "text", "text": "Initial note"}, TABLE]


def module(name: str, path: Path) -> ModuleType:
    spec = importlib.util.spec_from_file_location(name, path)
    assert spec and spec.loader
    loaded = importlib.util.module_from_spec(spec)
    sys.modules[name] = loaded
    spec.loader.exec_module(loaded)
    return loaded


def worktree() -> ModuleType:
    module("fork", REPO / "__init__.py")
    reports = importlib.import_module("fork.core.dependency_report")
    assert reports.__file__ and Path(reports.__file__).resolve() == REPO / "core/dependency_report.py"
    assert Path(reports.store.__file__).resolve() == REPO / "core/store.py"
    return reports


def exercise(browser: Browser, http: TestClient, addr: str, release: str, note: str, *,
             download_board: object = None, identity: bool = False,
             action: Literal["read", "lost", "untick", "unticked", "reordered", "duplicates"] = "read") -> None:
    """Every open uses a new browser context, with no shared React state or local storage."""
    requests: list[tuple[str, str, str | None]] = []
    puts: list[object] = []
    owner = "synthetic" if release == "0.5.0" else None
    errors: list[str] = []

    def rest(path: str, method: str, body: object, session: str | None) -> object:
        requests.append((method, path, session))
        assert path in ("/pages", "/dashboard/head") or path.startswith(addr)
        response = http.request(method, path, json=body)
        if method == "PUT":
            assert path == addr + "/state" and session == owner and response.is_success
            puts.append(body)
        response.raise_for_status()
        return response.json()

    with browser.new_context(offline=True) as context:
        page = context.new_page()
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.expose_function("requestPlugin", rest)
        page.add_script_tag(path="driver.js")
        assert not errors, errors
        page.evaluate("id => window.openBoard(id)", addr.split("/")[-1])
        expect(page.get_by_text(FALLBACK["text"], exact=True)).to_be_visible()
        expect(page.get_by_text(note, exact=True)).to_be_visible()
        inspect = page.get_by_role("checkbox", name="Inspect logs")
        retry = page.get_by_role("checkbox", name="Confirm retry")
        if action == "lost":
            assert ("GET", addr + "?version=1", owner) in requests, requests
        if identity:
            assert not any("?version=" in path for _, path, _ in requests), requests
        if download_board is not None:
            expect(inspect).not_to_be_checked()
            expect(retry).not_to_be_checked()
            inspect.click()
            page.wait_for_function("window.saves === 1", timeout=5000)
            expect(inspect).to_be_checked()
            first = http.get(addr + "/state").json()["state"]
            key, = first
            assert (key.startswith("k:") if identity else key == "1"), first
            assert first == {key: [0]} and puts == [{"state": first}]
            retry.click()
            page.wait_for_function("window.saves === 2", timeout=5000)
            assert puts == [{"state": first}, {"state": {key: [0, 1]}}]
            page.get_by_role("button", name="Export board").click()
            with page.expect_download() as download:
                page.get_by_role("menuitem", name="JSON").click()
            assert json.loads(download.value.path().read_bytes()) == download_board
        if action == "duplicates":
            expect(inspect).to_have_count(2)
            expect(page.get_by_role("checkbox", checked=True)).to_have_count(0)
        else:
            visible_ticks = action not in ("lost", "reordered")
            expect(inspect).to_be_visible()
            expect(retry).to_be_visible()
            expect(inspect).to_be_checked(checked=visible_ticks and action != "unticked")
            expect(retry).to_be_checked(checked=visible_ticks)
        if action == "untick":
            assert not puts
            inspect.click()
            page.wait_for_function("window.saves === 1", timeout=5000)
            expect(inspect).not_to_be_checked()
            expect(retry).to_be_checked()
        elif download_board is None and (identity or action != "read"):
            assert not puts, puts
        assert not errors, errors
        for path in (addr, addr + "/state"):
            assert ("GET", path, owner) in requests, requests


def verify_return(board_id: str, *, missing: bool, unticked: bool) -> None:
    """Start with no prior Python imports of either plugin, no browser state and no supplied source."""
    assert Path(os.environ["HERMES_HOME"]) == Path.home() / "profile" and Path.home() == Path.cwd()
    reports = worktree()
    root = Path.home() / "profile" / reports.store.STORE_DIR
    result = reports.read(root, board_id, revision=1)
    version = result.board["version"]
    assert version in (10, 11) and result.board["blocks"][2]["text"] == f"Retry authorized, revision {version}"
    state = reports.store.load_state(board_id, root)
    if version == 11:
        key, = state
        assert key.startswith("k:") and state[key] == ([1] if unticked else [0, 1])
    else:
        assert [0, 1] in state.values()
    if missing:
        assert result.warning and result.source is None and result.board["blocks"][-1] == TABLE
        assert reports.original(root, board_id, revision=1) is None
        print("  PASS missing source: warning, no original despite intact table, latest note and saved ticks")
        return
    assert result.source is not None and result.warning is None, result.warning
    assert result.source.graph == GRAPH and result.source.blocks == BLOCKS
    rows = result.source.blocks[-1]["rows"]
    assert rows == ROWS and len(rows) == 30 and rows[-1][1].index("FINAL QUALIFICATION") > 500
    print("  PASS fresh ++ reader: exact graph, 30/30 rows, final qualification, latest note and state", state)


def run(release: str, cold: bool, reviewed: bool) -> None:
    # Load each release in a separate interpreter. The API and tools load distinct store modules.
    assert Path.home() == Path.cwd() and Path(os.environ["HERMES_HOME"]) == Path.cwd() / "profile"
    plugin = Path.cwd() / "hermes_genui"
    api = module("legacy_api", plugin / "dashboard/plugin_api.py")
    tool = api._pkg_module("tools.show_blocks")
    reports = worktree()
    base = reports.store
    root = Path.cwd() / "profile" / base.STORE_DIR
    for store in (api.store, tool.store):
        store.default_root = lambda: root
        store.profile_stores = lambda: []
    assert not tool.check_blocks(BLOCKS)
    assert not api.dashboard_spec.check_spec(SPEC)
    api.dashboard_spec.save_spec(SPEC, root)
    api.assistant_memory.save_config(CONFIG, root)
    old_id = api.store.save([{"type": "text", "text": "Unrelated legacy board"}], root)
    prior = {p: p.read_bytes() for p in root.parent.rglob("*") if p.is_file()}
    board_id = reports.publish(root, GRAPH, BLOCKS, reviewed_note=REVIEW if reviewed else None)
    assert not base.load_state(board_id, root)
    addr = f"/blocks/{board_id}"
    source = root.parent / "plusplus" / board_id / "1.json"
    live = root / f"{board_id}.json"
    original_bytes = live.read_bytes()
    published = json.loads(original_bytes)
    history = base.load_versions(board_id, root)
    original = history[0]["board"] if reviewed else published
    assert set(original) == {"blocks"} and original["blocks"][0]["pp_source"]
    assert original["blocks"][1:] == BLOCKS[1:] and "edges" not in original_bytes.decode()
    source_bytes = source.read_bytes()
    assert json.loads(source_bytes)["payload"]["graph"] == GRAPH
    app = FastAPI()
    app.include_router(api.router)
    with TestClient(app) as http, sync_playwright() as playwright:
        executable = os.environ["ROLLBACK_BROWSER"]
        browser = playwright.chromium.launch(executable_path=executable, chromium_sandbox=True)
        print(f"GenUI {release}, Chromium {browser.version}, cold={cold}, reviewed={reviewed}", flush=True)
        if cold and reviewed:
            jobs = json.loads((REPO / "tests/fixtures/graphs.json").read_bytes())
            forecast = json.loads((REPO / "tests/fixtures/uncertainty.json").read_bytes())
            schedule = json.loads((REPO / "tests/fixtures/gantt.json").read_bytes())
            for cases, key, expected in ((jobs, "valid", "fallback"), (jobs, "impact", "impactText"),
                                         (jobs, "sequence", "sequenceText"), (jobs, "order", "orderText"),
                                         (jobs, "violin", "violinText"),
                                         (jobs, "sankey", "sankeyText"),
                                         (jobs, "multiples", "multiplesText"), (forecast, "valid", "fallback"),
                                         (schedule, "gantt", "ganttText")):
                graph_id = reports.publish(root, cases[key])
                legacy = http.get(f"/blocks/{graph_id}").json()
                assert not tool.check_blocks(legacy["blocks"])
                assert "pp_graph" not in legacy
                with browser.new_context(offline=True) as context:
                    page = context.new_page()
                    page.expose_function("requestPlugin", lambda path, method, body, session: http.get(path).json())
                    page.add_script_tag(path="driver.js")
                    page.evaluate("id => window.openBoard(id)", graph_id)
                    expect(page.locator(".hb-blocks .hb-text")).to_have_text(cases[expected])
                assert reports.read(root, graph_id, revision=1).source.graph == cases[key]
                print(f"  PASS schema 2 {cases[key]['kind']} fallback, exact source")
        note = REVIEW if reviewed else "Initial note"
        if reviewed:
            assert published["version"] == 2 and published["blocks"][2]["text"] == REVIEW
        else:
            assert not base.load_versions(board_id, root)
        exercise(browser, http, addr, release, note, download_board=published, identity=reviewed)
        if not cold:
            exercise(browser, http, addr, release, note, identity=reviewed)
        assert live.read_bytes() == original_bytes and base.load(board_id, root) == published
        assert base.load_versions(board_id, root) == history
        clicked = base.load_state(board_id, root)
        key, = clicked
        assert (key.startswith("k:") if reviewed else key == "1") and clicked == {key: [0, 1]}
        print("  PASS fallback, two checkbox PUTs, JSON download, unchanged board bytes", clicked)
        snapshot = api._pkg_module("core.board_page_snapshot").read_snapshot if release == "0.5.0" else None
        if release == "0.5.0":
            assert snapshot is not None
            assert snapshot(board_id, root=root).state == ({} if reviewed else clicked)
            assert http.get(addr + "/page?version=1").status_code == 409

        def replace(note: str) -> None:
            # Only touch the note in the legacy response. No access to a ++ source or cached binding here.
            blocks = http.get(addr).json()["blocks"]
            blocks[2]["text"] = note
            result = tool.show_blocks({"target": board_id, "blocks": blocks}, session_id="synthetic")
            assert tool.tag_for(board_id) in result, result
            assert http.get(addr).json()["blocks"] == blocks

        replace("Retry authorized")
        current = http.get(addr).json()
        assert current["version"] == (3 if reviewed else 2) and "genui_pp" not in current["stored"]
        assert http.get(addr + "?version=1").json()["stored"] == original
        text = http.get(addr + "/markdown?version=1").json()["markdown"]
        assert FALLBACK["text"] in text and "record-12" in text and "18 more rows" in text
        assert "record-30" not in text and "FINAL QUALIFICATION" not in text
        if not cold:
            exercise(browser, http, addr, release, "Retry authorized", identity=reviewed)
        migrated = base.load_state(board_id, root)
        if reviewed or cold:
            assert migrated == clicked
        else:
            assert migrated["1"] == [0, 1] and any(k.startswith("k:") and v == [0, 1] for k, v in migrated.items())
        if release == "0.5.0":
            assert snapshot is not None
            preview = snapshot(board_id, root=root)
            assert preview.board == current["stored"] and preview.state == {}
            print("  LIMIT standalone snapshot omits edited state, version query 409")
        print("  PASS legacy note edit; v1 exact (30 rows), Markdown 12; stored state", migrated)

        last = current["version"] + 8  # Evict even the revision where the clicks happened.
        for version in range(current["version"] + 1, last + 1):
            replace(f"Retry authorized, revision {version}")
        latest = f"Retry authorized, revision {last}"
        assert http.get(addr).json()["version"] == last
        assert [v["version"] for v in base.load_versions(board_id, root)] == list(range(last - 8, last))
        assert base.load_state(board_id, root) == migrated
        if reviewed:
            assert http.get(addr + "?version=2").status_code == 404
            assert http.get(addr + "/markdown?version=2").status_code == 404
        for suffix in ("", "/markdown"):
            missing = http.get(addr + suffix + "?version=1")
            assert missing.status_code == 404 and "markdown" not in missing.json()

        def check_return(*, missing: bool = False, unticked: bool = False) -> None:
            before = {p: p.read_bytes() for p in root.parent.rglob("*") if p.is_file()}
            mode = "--missing" if missing else "--unticked" if unticked else "--return"
            subprocess.run([sys.executable, "-B", "-I", __file__, mode, board_id], check=True)
            assert (Path.cwd() / "reader.done").read_text() == mode
            (Path.cwd() / "reader.done").unlink()
            assert before == {p: p.read_bytes() for p in root.parent.rglob("*") if p.is_file()}

        if cold:
            check_return()  # No renderer reopen between the clicks and eviction.
        lost = cold and not reviewed
        exercise(browser, http, addr, release, latest, action="lost" if lost else "read", identity=reviewed)
        print(f"  v{last} legacy UI:", "CONTROL both unchecked after v1 eviction" if lost else "both checked")
        check_return()
        # Keep the intact legacy table but take its source out of the synthetic store.
        held = source.rename(Path.cwd() / "held.json")
        try:
            check_return(missing=True)
        finally:
            held.rename(source)

        if reviewed:
            assert base.load_state(board_id, root) == clicked and source.read_bytes() == source_bytes
            exercise(browser, http, addr, release, latest, identity=True, action="untick")
            migrated = {key: [1]}
            assert base.load_state(board_id, root) == migrated
            exercise(browser, http, addr, release, latest, identity=True, action="unticked")
            check_return(unticked=True)
            print("  PASS untick persisted under the same key, only Confirm retry checked")

            for items in (["Confirm retry", "Inspect logs"], ["Inspect logs", "Inspect logs"]):
                blocks = http.get(addr).json()["blocks"]
                blocks[1]["items"] = items
                result = tool.show_blocks({"target": board_id, "blocks": blocks}, session_id="synthetic")
                assert tool.tag_for(board_id) in result, result
                changed = reports.read(root, board_id, revision=1)
                assert changed.warning and changed.source is None and changed.board["blocks"] == blocks
                exercise(browser, http, addr, release, latest,
                         action="duplicates" if items[0] == items[1] else "reordered")
                assert base.load_state(board_id, root) == migrated
            print("  PASS reordered and duplicate items show no ticks and detach the source")

        # A legacy rewrite from visible words alone must not revive the graph by matching prose.
        plain = [FALLBACK, TICKS, {"type": "text", "text": "Rebuilt note"}, TABLE]
        assert tool.tag_for(board_id) in tool.show_blocks({"target": board_id, "blocks": plain}, session_id="synthetic")
        detached = reports.read(root, board_id, revision=1)
        assert detached.source is None and detached.warning and detached.board["blocks"] == plain
        assert reports.original(root, board_id, revision=1).blocks == BLOCKS
        browser.close()

    assert source.read_bytes() == source_bytes and all(p.read_bytes() == raw for p, raw in prior.items())
    assert base.load_state(board_id, root) == migrated
    assert base.load(old_id, root) == [{"type": "text", "text": "Unrelated legacy board"}]
    assert api.dashboard_spec.load_spec(root) == SPEC and api.assistant_memory.load_config(root) == CONFIG
    print(f"  PASS v{last} retains v{last - 8}..{last - 1}; v1 404; source, ticks, settings, old board intact")
    print("  PASS unmarked rewrite detached, fallback readable, original separately retrievable")

    if not cold and not reviewed:
        large = [{"type": "text", "text": "x" * (180 * 1024)}]
        large_id = api.store.save(large, root)
        for _ in range(3):
            api.store.update(large_id, large, root)
        assert [v["version"] for v in base.load_versions(large_id, root)] == [2, 3]
        print("  PASS byte cap evicts v1 at v4 with 180 KiB text per version")
    Path("case.done").write_text(json.dumps([release, cold, reviewed]))


def main() -> None:
    deps = Path(sys.argv[1]).resolve()
    # Ubuntu runners have multiple browsers with different sandbox support. Check the one we launch.
    browser = sys.argv[2] if len(sys.argv) > 2 else "chromium"
    executable = shutil.which(browser)
    assert executable, f"Browser not found: {browser}"
    print(f"Rollback browser: {executable}", flush=True)
    subprocess.run([executable, "--version"], check=True)
    completed: set[tuple[str, bool, bool]] = set()
    for (release, commit), mode, publication in product(PINS.items(), ("reopened", "cold"), ("reviewed", "draft")):
        # Chromium puts a length-limited Unix socket under TMPDIR.
        with tempfile.TemporaryDirectory(prefix="g-") as tmp:
            work = Path(tmp)
            env = {"PATH": os.environ["PATH"], "HOME": tmp, "HERMES_HOME": str(work / "profile"),
                   "TMPDIR": tmp, "HERMES_PLATFORM": "desktop", "ROLLBACK_BROWSER": executable}
            archive = subprocess.check_output(["git", "archive", commit, "--prefix=hermes_genui/"], cwd=REPO, env=env)
            with tarfile.open(fileobj=io.BytesIO(archive)) as files:
                assert files.pax_headers["comment"] == commit
                files.extractall(work, filter="data")
            (work / "node_modules").symlink_to(deps, target_is_directory=True)
            shutil.copy(HERE / "host.js", work)
            shutil.copy(HERE / "sdk.js", work)
            subprocess.run([deps / ".bin/esbuild", "host.js", "--bundle", "--alias:@hermes/plugin-sdk=./sdk.js",
                            "--outfile=driver.js", "--log-level=error"], cwd=work, env=env, check=True)
            subprocess.run([sys.executable, "-B", "-I", "-u", __file__, "--isolated", release, mode, publication],
                           cwd=work, env=env, check=True)
            # A skipped child can exit successfully. Only count a case after its final assertions.
            case = (release, mode == "cold", publication == "reviewed")
            assert json.loads((work / "case.done").read_bytes()) == list(case) and case not in completed
            completed.add(case)
            print(f"PASS {release} ({commit}) {mode} {publication}", flush=True)
    expected = {(r, c, p) for r in ("0.5.0", "0.4.1") for c in (False, True) for p in (False, True)}
    assert completed == expected, f"Missing rollback cases: {expected - completed}"
    print(f"PASS {len(completed)} rollback cases")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run with assertions enabled")
    if sys.argv[1:2] in (["--return"], ["--missing"], ["--unticked"]):
        verify_return(sys.argv[2], missing=sys.argv[1] == "--missing", unticked=sys.argv[1] == "--unticked")
        Path("reader.done").write_text(sys.argv[1])
    elif sys.argv[1:2] == ["--isolated"]:
        run(sys.argv[2], sys.argv[3] == "cold", sys.argv[4] == "reviewed")
    else:
        main()

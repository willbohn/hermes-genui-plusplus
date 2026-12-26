"""One dependency report. A saved legacy note is editable, the original source is not."""

import importlib
import json
import shutil
from pathlib import Path

import pytest

from conftest import load_plugin_package

load_plugin_package()
store = importlib.import_module("hermes_genui.core.store")
reports = importlib.import_module("hermes_genui.core.dependency_report")
GRAPH = {"schema": 1, "kind": "dependency", "edges": [["build", "test"], ["build", "package"]]}
BLOCKS = [
    {"type": "text", "text": "Build must finish before Test and Package. Timing unknown."},
    {"type": "checklist", "items": ["Inspect logs", "Confirm retry"]},
    {"type": "text", "text": "Initial note"},
    {"type": "table", "columns": ["Record", "Note"],
     "rows": [[str(i), "ok"] for i in range(1, 30)] + [["30", "detail " * 80 + "FINAL QUALIFICATION"]]},
]


def test_review_before_first_click(tmp_path: Path) -> None:
    root = tmp_path / store.STORE_DIR
    addr = reports.publish(root, GRAPH, BLOCKS, reviewed_note="Hold retry pending log review")
    result = reports.read(root, addr, revision=1)
    assert result.source.blocks == BLOCKS and result.source.graph == GRAPH
    assert result.board["version"] == 2 and result.board["updated_at"]
    assert result.board["blocks"][2]["text"] == "Hold retry pending log review"
    assert not (root / f"{addr}.state.json").exists()
    first, = store.load_versions(addr, root)
    assert first["version"] == 1 and first["saved_at"] is None
    assert first["board"] == {"blocks": [result.board["blocks"][0], *BLOCKS[1:]]}


@pytest.mark.parametrize("note", ["Initial note", "  Initial note ", " ", BLOCKS[0]["text"]])
def test_reject_empty_or_repeated_review(tmp_path: Path, note: str) -> None:
    root = tmp_path / store.STORE_DIR
    with pytest.raises(ValueError):
        reports.publish(root, GRAPH, BLOCKS, reviewed_note=note)
    assert not root.exists()


def test_interrupted_review_never_exposes_v1(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / store.STORE_DIR
    addr = "abcd1234"
    live = root / f"{addr}.json"
    link = Path.hardlink_to

    def interrupt(path: Path, target: str) -> None:
        if path == live:
            assert store.load_versions(addr, root)[0]["board"]["blocks"][1:] == BLOCKS[1:]
            assert json.loads(Path(target).read_bytes())["version"] == 2
            raise OSError("Interrupted before sharing")
        link(path, target)

    monkeypatch.setattr(store, "_unused_id", lambda roots: addr)
    monkeypatch.setattr(Path, "hardlink_to", interrupt)
    with pytest.raises(OSError, match="Interrupted before sharing"):
        reports.publish(root, GRAPH, BLOCKS, reviewed_note="Hold retry")
    assert not live.exists() and reports.read(root, addr, revision=1).source is None
    assert reports.original(root, addr, revision=1).blocks == BLOCKS


def test_separate_source_after_eviction(tmp_path: Path) -> None:
    root = tmp_path / store.STORE_DIR
    addr = reports.publish(root, GRAPH, BLOCKS)
    board = store.load(addr, root)
    assert set(board) == {"blocks"} and board["blocks"][0]["pp_source"]
    assert "pp_source" not in BLOCKS[0]
    for n in range(2, 11):
        board["blocks"][2]["text"] = f"edited {n}"
        store.update(addr, board, root)
    result = reports.read(root, addr, revision=1)
    assert result.warning is None and result.source.graph == GRAPH and result.source.blocks == BLOCKS
    assert result.board["blocks"][2]["text"] == "edited 10"
    assert result.board["version"] == 10
    assert reports.read(root, addr, revision=10).source is None
    assert reports.read(root, addr, revision=True).source is None
    assert [v["version"] for v in store.load_versions(addr, root)] == list(range(2, 10))
    rows = result.source.blocks[-1]["rows"]
    assert len(rows) == 30 and rows[-1][1].index("FINAL QUALIFICATION") > 500
    store.save_state(addr, {"1": [0]}, root)
    (root.parent / "plusplus" / addr / "1.json").unlink()
    before = {p: p.read_bytes() for p in root.iterdir()}
    unavailable = reports.read(root, addr, revision=1)
    assert unavailable.warning and unavailable.source is None and unavailable.board == result.board
    assert before == {p: p.read_bytes() for p in root.iterdir()}


@pytest.mark.parametrize("suffix", [".state.json", ".versions.json"])
def test_do_not_reuse_address_with_orphaned_data(tmp_path: Path, monkeypatch: pytest.MonkeyPatch, suffix: str) -> None:
    root = tmp_path / store.STORE_DIR
    root.mkdir(parents=True)
    orphan = root / ("abcd1234" + suffix)
    orphan.write_bytes(b'{"1":[0]}')
    monkeypatch.setattr(store, "_unused_id", lambda roots: "abcd1234")
    with pytest.raises(FileExistsError):
        reports.publish(root, GRAPH, BLOCKS)
    assert orphan.read_bytes() == b'{"1":[0]}' and not (root / "abcd1234.json").exists()
    assert reports.original(root, "abcd1234", revision=1) is None


@pytest.mark.parametrize("change", [
    "missing", "changed", "duplicate", "removed", "table", "revision", "extra", "blank", "reorder", "twins",
])
def test_uncertain_binding_keeps_both_copies(tmp_path: Path, change: str) -> None:
    root = tmp_path / store.STORE_DIR
    addr = reports.publish(root, GRAPH, BLOCKS)
    board = store.load(addr, root)
    blocks = board["blocks"]
    if change == "missing":
        del blocks[0]["pp_source"]  # Recreated from identical visible prose.
    elif change == "changed":
        blocks[0]["text"] = "Build no longer required"
    elif change == "duplicate":
        blocks.append(blocks[0])
    elif change == "removed":
        blocks.pop(0)
    elif change == "table":
        blocks[-1]["rows"][0][1] = "Corrected after rollback"
    elif change == "reorder":
        blocks[1]["items"].reverse()
    elif change == "twins":
        blocks.insert(1, blocks[1])
    elif change == "revision":
        blocks[0]["pp_source"] = "2:" + blocks[0]["pp_source"][2:]
    elif change == "extra":
        board["pp_source"] = blocks[0]["pp_source"]
    elif change == "blank":
        blocks[2]["text"] = "   "
    store.update(addr, board, root)
    result = reports.read(root, addr, revision=1)
    assert result.warning and result.source is None and result.board == store.load(addr, root)
    assert reports.original(root, addr, revision=1).blocks == BLOCKS


@pytest.mark.parametrize("damage", ["missing", "truncated", "edited", "duplicate key", "wrong profile", "wrong board"])
def test_no_substitution(tmp_path: Path, damage: str) -> None:
    root = tmp_path / store.STORE_DIR
    addr = reports.publish(root, GRAPH, BLOCKS)
    path = root.parent / "plusplus" / addr / "1.json"
    live = root / f"{addr}.json"
    if damage == "missing":
        path.unlink()
    elif damage == "truncated":
        path.write_bytes(b'{"payload":')
    elif damage == "edited":
        path.write_bytes(path.read_bytes().replace(b"package", b"deploy"))
    elif damage == "duplicate key":
        path.write_bytes(b'{"sha256":"other",' + path.read_bytes()[1:])
    elif damage == "wrong profile":
        other = tmp_path / "other" / store.STORE_DIR
        shutil.copytree(root.parent, other.parent)
        root = other
    elif damage == "wrong board":
        other_id = store.save(BLOCKS, root)
        shutil.copyfile(live, root / f"{other_id}.json")
        shutil.copytree(path.parent, path.parent.parent / other_id)
        addr = other_id
    result = reports.read(root, addr, revision=1)
    assert result.warning and result.source is None and result.board["blocks"][0]["text"] == BLOCKS[0]["text"]
    assert reports.original(root, addr, revision=1) is None


@pytest.mark.parametrize("stage", ["source", "board", "collision"])
def test_interrupted_publish(tmp_path: Path, monkeypatch: pytest.MonkeyPatch, stage: str) -> None:
    root = tmp_path / store.STORE_DIR
    addr = "abcd1234"
    live = root / f"{addr}.json"
    source = root.parent / "plusplus" / addr / "1.json"
    link = Path.hardlink_to

    def interrupt(path: Path, target: str) -> None:
        if stage == "source" and path == source:
            raise OSError("Source write failed")
        if path == live:
            assert json.loads(source.read_bytes())["payload"]["graph"] == GRAPH
            if stage == "board":
                raise OSError("Board write failed")
            live.write_text(json.dumps(BLOCKS))
        link(path, target)

    with monkeypatch.context() as m:
        m.setattr(store, "_unused_id", lambda roots: addr)
        m.setattr(Path, "hardlink_to", interrupt)
        with pytest.raises(OSError):
            reports.publish(root, GRAPH, BLOCKS)
    assert store.load(addr, root) == (BLOCKS if stage == "collision" else None)
    assert reports.read(root, addr, revision=1).source is None
    if stage == "source":
        assert not source.exists()
    else:
        assert reports.original(root, addr, revision=1).graph == GRAPH
    retry = reports.publish(root, GRAPH, BLOCKS)
    assert retry != addr and reports.read(root, retry, revision=1).source.blocks == BLOCKS

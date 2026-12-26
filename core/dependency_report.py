"""Shared, create-only graph storage, including schema 1 reports with an editable legacy note.

The board's publication is the commit point. A source alone is never a live report.
Reads return the current board unchanged, even when its original can no longer be attached.
"""

import json
import os
import re
import secrets
import tempfile
from dataclasses import dataclass
from hashlib import sha256
from pathlib import Path
from typing import Literal, TypedDict

from ..blocks.common import has_text
from . import store
from .check import check_blocks
from .graph import Block, DependencyGraph, Graph, project


class Dependency(TypedDict):
    schema: Literal[1]
    kind: Literal["dependency"]
    edges: list[list[str]]


@dataclass(frozen=True)
class Source:
    graph: Dependency | Graph
    blocks: list[Block]
    binding: str


@dataclass(frozen=True)
class Report:
    board: object
    source: Source | None
    warning: str | None


def _encode(value: object) -> bytes:
    raw = json.dumps(value, ensure_ascii=False, allow_nan=False, sort_keys=True).encode()
    if len(raw) > store.BOARD_LIMIT:
        raise store.BoardTooBig(f"{len(raw)} bytes")
    return raw


def _validate(graph: Dependency | Graph, blocks: list[Block]) -> None:
    if isinstance(graph, dict) and graph.get("schema") != 1:
        if project(graph) != blocks or check_blocks(blocks):
            raise ValueError("Graph and fallback disagree")
        return
    if (not isinstance(graph, dict) or set(graph) != {"schema", "kind", "edges"} or type(graph["schema"]) is not int
            or graph["schema"] != 1 or graph["kind"] != "dependency"
            or not isinstance(graph["edges"], list) or not graph["edges"]
            or not all(isinstance(edge, list) and len(edge) == 2 and
                       all(has_text(node) for node in edge) for edge in graph["edges"])):
        raise ValueError("Invalid dependency graph")
    if (not isinstance(blocks, list) or not all(isinstance(b, dict) for b in blocks)
            or [b.get("type") for b in blocks] != ["text", "checklist", "text", "table"]
            or set(blocks[2]) != {"type", "text"} or blocks[0].get("text") == blocks[2].get("text")
            or any("pp_source" in b for b in blocks) or check_blocks(blocks)):
        raise ValueError("Expected a fallback, checklist, note and table")


def _owner(root: Path) -> str:
    return sha256(os.fsencode(root.resolve())).hexdigest()


def _create(path: Path, raw: bytes) -> None:
    # Link a verified, whole file without replacing an existing address, even in a race.
    with tempfile.NamedTemporaryFile(dir=path.parent) as tmp:
        tmp.write(raw)
        tmp.flush()
        os.fsync(tmp.fileno())
        tmp.seek(0)
        if tmp.read() != raw:
            raise OSError("Report verification failed")
        path.hardlink_to(tmp.name)
    directory = os.open(path.parent, os.O_RDONLY | os.O_DIRECTORY)
    try:
        os.fsync(directory)
    finally:
        os.close(directory)


def publish(root: Path, graph: Dependency | Graph, blocks: list[Block] | None = None, *,
            reviewed_note: str | None = None, peers: tuple[Path, ...] = ()) -> str:
    """Publish a graph. Only schema 1 takes caller-authored blocks and a revised note.

    Supply both versions when the author revised the note before sharing. The original renderers
    then save checklist clicks by identity from the start, even if the draft later expires.
    """
    if blocks is None:
        blocks = project(graph)
        if check_blocks(blocks):
            raise ValueError("Invalid graph fallback")
    else:
        if not isinstance(graph, dict) or graph.get("schema") != 1:
            raise ValueError("Supply the graph only")
        _validate(graph, blocks)
    if reviewed_note is not None:
        if graph["schema"] != 1 or not isinstance(reviewed_note, str) or reviewed_note.strip() in (
            str(blocks[0]["text"]).strip(), str(blocks[2]["text"]).strip(),
        ):
            raise ValueError("Expected a distinct revised note")
        _validate(graph, [*blocks[:2], {"type": "text", "text": reviewed_note}, blocks[3]])
    if root.is_symlink() or (root.parent / "plusplus").is_symlink():
        raise ValueError("Expected a local report store")
    board_id = store._unused_id([root, *peers])
    # Legacy history and answers are keyed only by address, even if the board itself was lost.
    for path in (store.history_path(board_id, root), root / f"{board_id}.state.json"):
        if path.exists() or path.is_symlink():
            raise FileExistsError("Report address already has saved data")
    payload = {"profile": _owner(root), "board": board_id, "revision": 1, "id": secrets.token_hex(16),
               "graph": graph, "blocks": blocks}
    digest = sha256(_encode(payload)).hexdigest()
    source = _encode({"sha256": digest, "payload": payload})
    board = _encode({"blocks": [{**blocks[0], "pp_source": f"1:{digest}"}, *blocks[1:]]})
    folder = root.parent / "plusplus" / board_id
    root.mkdir(parents=True, exist_ok=True)
    folder.mkdir(mode=0o700, parents=True)  # Reserve even an interrupted publication's address.
    _create(folder / "1.json", source)
    if reviewed_note is not None:
        # Run the real version transition privately. A failed update must never expose an
        # interactive v1, and the final links must not replace another writer's board or history.
        with tempfile.TemporaryDirectory(dir=folder) as tmp:
            staging = Path(tmp)
            draft = staging / f"{board_id}.json"
            _create(draft, board)
            edited = json.loads(board)
            edited["blocks"][2]["text"] = reviewed_note
            store.update(board_id, edited, staging)
            board = draft.read_bytes()
            _create(store.history_path(board_id, root), store.history_path(board_id, staging).read_bytes())
    _create(root / f"{board_id}.json", board)
    return board_id


def _unique(pairs: list[tuple[str, object]]) -> Block:
    result = dict(pairs)
    if len(result) != len(pairs):
        raise ValueError("Ambiguous JSON key")
    return result


def _load(path: Path) -> object:
    if path.is_symlink() or not path.is_file():
        raise ValueError("Missing or non-local file")
    with path.open("rb") as handle:
        raw = handle.read(store.BOARD_LIMIT + 1)
    if len(raw) > store.BOARD_LIMIT:
        raise store.BoardTooBig()
    return json.loads(raw.decode("utf-8"), object_pairs_hook=_unique)


def original(root: Path, board_id: str, *, revision: int) -> Source | None:
    """Explicit recovery only. A valid original may be unpublished or detached from the live board."""
    if not re.fullmatch(store.ID_PATTERN, board_id) or root.is_symlink():
        raise store.NoSuchBlock(board_id)
    folder = root.parent / "plusplus" / board_id
    if type(revision) is not int or revision != 1 or folder.parent.is_symlink() or folder.is_symlink():
        return None
    try:
        record = _load(folder / "1.json")
        if not isinstance(record, dict) or set(record) != {"sha256", "payload"}:
            return None
        payload = record["payload"]
        if not isinstance(payload, dict) or set(payload) != {"profile", "board", "revision", "id", "graph", "blocks"}:
            return None
        digest = sha256(_encode(payload)).hexdigest()
        if (record["sha256"] != digest or payload["profile"] != _owner(root) or payload["board"] != board_id
                or type(payload["revision"]) is not int or payload["revision"] != revision
                or not re.fullmatch(r"[0-9a-f]{32}", payload["id"])):
            return None
        source = Source(payload["graph"], payload["blocks"], f"1:{digest}")
        _validate(source.graph, source.blocks)
        return source
    except (OSError, ValueError, TypeError, KeyError, AttributeError, IndexError, RecursionError):
        return None


def _matches(board: object, source: Source) -> bool:
    first, *rest = source.blocks
    return board == {"blocks": [{**first, "pp_source": source.binding}, *rest]}


def client_graph(root: Path, board_id: str, board: object) -> Graph | None:
    """Attach only the validated schema 2 source for this exact current projection."""
    if not isinstance(board, dict) or set(board) != {"blocks"} or root.is_symlink():
        return None
    # Native store.load tolerates duplicate JSON keys. Require a strict read of the same board.
    report = read(root, board_id, revision=1)
    if report.source and report.source.graph["schema"] == 2 and report.board == board:
        return report.source.graph
    return None


def read(root: Path, board_id: str, *, revision: int) -> Report:
    """Resolve one original alongside the live note. None means no complete report, never use a preview."""
    source = original(root, board_id, revision=revision)
    try:
        board = _load(root / f"{board_id}.json")
    except (OSError, ValueError, RecursionError):
        return Report(None, None, "Board missing or unreadable. Check the original separately.")
    if source is None:
        return Report(board, None, "Original unavailable or invalid. Showing legacy content only.")
    detached = Report(board, None, "Report binding changed or ambiguous. Review the original separately.")
    if source.graph["schema"] == 2:
        return Report(board, source, None) if _matches(board, source) else detached
    try:
        if not isinstance(board, dict) or set(board) not in ({"blocks"}, {"blocks", "version", "updated_at"}):
            return detached
        if "version" in board and ((store.version_of(board) or 1) < 2 or not store.updated_at_of(board)):
            return detached
        live = store.blocks_of(board)
        if len(live) != 4 or not isinstance(live[2], dict):
            return detached
        # Only the sibling note can differ. Never infer lineage from visible words or a board id.
        fallback, checklist, original_note, table = source.blocks
        note = live[2] if (store.version_of(board) or 1) > 1 else original_note
        expected = [{**fallback, "pp_source": source.binding}, checklist, note, table]
        if (set(note) != {"type", "text"} or note["type"] != "text" or not has_text(note["text"])
                or note["text"] == fallback["text"] or _encode(live) != _encode(expected)):
            return detached
        return Report(board, source, None)
    except (ValueError, RecursionError):
        return detached


def migrate_graph(root: Path, board_id: str, *, caveat: str, source: str) -> str:
    """Copy a verified schema 1 graph to a new address. Keep notes, answers and tables at the old one."""
    saved = read(root, board_id, revision=1).source
    if saved is None or saved.graph["schema"] != 1:
        raise ValueError("Expected an attached schema 1 report")
    finding = saved.blocks[0]["text"]
    if not isinstance(finding, str):
        raise ValueError("Missing finding")
    ids: dict[str, str] = {}
    for pair in saved.graph["edges"]:
        for label in pair:
            ids.setdefault(label, f"n{len(ids) + 1}")
    graph: DependencyGraph = {
        "schema": 2, "kind": "dependency", "finding": finding, "caveat": caveat, "source": source,
        "nodes": [{"id": key, "label": label} for label, key in ids.items()],
        "edges": [[ids[a], ids[b]] for a, b in saved.graph["edges"]],
    }
    return publish(root, graph)

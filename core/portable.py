"""Render one saved board for a local directory or an in-memory download."""

import argparse
import io
import json
import re
import sys
import tempfile
import zipfile
from dataclasses import dataclass, field
from pathlib import Path

from ..blocks.layout import LAYOUT_TYPES
from ..blocks.table import export_tables
from ..hooks.text_fallback import blocks_as_text
from .check import check_blocks, child_lists
from . import dependency_report as reports
from . import store
from .graph_visual import select
from .info import info_lists
from .portable_svg import draw
from .report_output import dependency_appendix

_TITLES = {
    "dependency": "Job dependencies", "series": "UTC readings", "state": "State transitions and conditions",
    "sequence": "Messages in trace order", "violin": "Sample distributions on one scale",
    "gantt": "Tasks and milestones by calendar day", "uncertainty": "Estimates and reported intervals",
    "sankey": "Flow amounts from top to bottom", "small_multiples": "Service readings on a shared scale",
}


@dataclass
class _Document:
    title: str
    text: str
    data: object
    diagram: str | None = None
    image: bytes | None = None
    warnings: list[str] = field(default_factory=list)
    tables: list[str] = field(default_factory=list)

    def markdown(self) -> bytes:
        parts = [f"# {self.title}"]
        if self.warnings:
            parts.append("**Degraded export.** " + " ".join(self.warnings))
        # The board writer can emit links and even user-authored fences. Display those as literal text.
        longest = max((len(m[0]) for m in re.finditer(r"~+", self.text)), default=0)
        fence = "~" * max(3, longest + 1)
        parts.append(f"{fence}text\n{self.text}\n{fence}")
        for number, table in enumerate(self.tables, 1):
            parts.extend([f"## Table {number}", table])
        if self.diagram:
            parts.extend(["If Mermaid is unsupported, read the job key and dependencies above.",
                          f"~~~mermaid\n{self.diagram}\n~~~"])
        if self.image:
            parts.extend(["If the image is missing or blocked, use the text above.",
                          f"![{self.title}](assets/graph.svg)"])
        # JSON string values cannot start a physical line with a closing fence.
        exact = json.dumps(self.data, ensure_ascii=False, allow_nan=False, indent=2)
        parts.extend(["## Exact data", f"~~~json\n{exact}\n~~~"])
        return ("\n\n".join(parts) + "\n").encode()


def _supported(blocks: list[dict[str, object]]) -> bool:
    for block in blocks:
        if block.get("type") not in (*LAYOUT_TYPES, "text", "heading", "table", "checklist"):
            return False
        if not all(_supported(children) for _, children in child_lists(block) + info_lists(block)):
            return False
    return True


def _board(report: reports.Report, mermaid: bool) -> _Document:
    blocks = store.blocks_of(report.board)
    if not blocks or not all(isinstance(b, dict) for b in blocks):
        raise ValueError("Missing or unreadable board")
    # Never export a source binding, a detached sidecar, or the initial version of an edited note.
    marked = any("pp_source" in b for b in blocks)
    blocks = [{k: v for k, v in block.items() if k != "pp_source"} for block in blocks]
    tables: list[str] = []
    token = export_tables.set(tables)
    try:
        text = blocks_as_text(blocks, limit=None).replace("![", "!\\[")
    finally:
        export_tables.reset(token)
    doc = _Document("Saved board", text, blocks, tables=tables)
    if report.source:
        appendix = dependency_appendix(report)
        doc.title = "Job dependencies"
        doc.text = appendix.text + "\n\nSaved board (checklist items, not saved ticks):\n" + text
        doc.data = {"graph": report.source.graph, "blocks": blocks}
        doc.diagram = appendix.mermaid if mermaid else None
        doc.image = appendix.svg
        if not doc.image:
            doc.warnings.append("Dependency image too large. Read the directed edges below.")
    elif marked or (report.warning and "binding" in report.warning):
        doc.warnings.append("The original graph could not be verified. Only saved blocks follow.")
    if "**Incomplete" in text or not text or check_blocks(blocks) or not _supported(blocks):
        doc.warnings.append("Incomplete board text. Check the saved data below.")
    return doc


def _document(report: reports.Report, mermaid: bool) -> _Document:
    if not report.source or report.source.graph["schema"] == 1:
        return _board(report, mermaid)
    graph = report.source.graph
    visual = select(report, mermaid=mermaid)
    doc = _Document(_TITLES[graph["kind"]], visual.text, graph)
    if visual.format == "mermaid" and visual.data:
        doc.diagram = visual.data.decode()
    elif visual.format == "svg":
        doc.image = visual.data
    else:
        doc.image = draw(graph, visual.text)
        if not doc.image:
            doc.warnings.append("Visual omitted. Labels or marks may not fit. Read the full text below.")
    return doc


MEMBER_BUDGET = 4 * 1024 * 1024
ZIP_LIMIT = 1024 * 1024


def archive(report: reports.Report) -> tuple[bytes, list[str]]:
    """Package the exact report checked by the caller. Never reopen the store or walk a directory."""
    doc = _document(report, mermaid=True)
    markdown = doc.markdown()
    if len(markdown) + len(doc.image or b"") > MEMBER_BUDGET:
        raise store.BoardTooBig()
    output = io.BytesIO()
    with zipfile.ZipFile(output, "w") as bundle:
        # Fixed names and timestamps, independent of board content and the local filesystem.
        bundle.writestr(zipfile.ZipInfo("report.md"), markdown, compress_type=zipfile.ZIP_DEFLATED)
        if doc.image:
            bundle.writestr(zipfile.ZipInfo("assets/graph.svg"), doc.image, compress_type=zipfile.ZIP_DEFLATED)
    if output.tell() > ZIP_LIMIT:
        raise store.BoardTooBig()
    return output.getvalue(), doc.warnings


def export(root: Path, board_id: str, destination: Path, *, mermaid: bool = True) -> list[str]:
    """Return warnings for a readable but degraded report. Use a fresh name in a trusted local parent."""
    if destination.exists() or destination.is_symlink():
        raise FileExistsError(destination)
    doc = _document(reports.read(root, board_id, revision=1), mermaid)
    # Prepare both files privately on the destination filesystem. Only the final rename publishes them.
    with tempfile.TemporaryDirectory(dir=destination.parent) as tmp:
        stage = Path(tmp) / "report"
        stage.mkdir(mode=0o700)
        if doc.image:
            try:
                (stage / "assets").mkdir()
                reports._create(stage / "assets/graph.svg", doc.image)
            except OSError:
                doc.image = None
                doc.warnings.append("Could not write the image. Read the text below.")
                stage = Path(tmp) / "text"
                stage.mkdir(mode=0o700)
        reports._create(stage / "report.md", doc.markdown())
        stage.rename(destination)
    return doc.warnings


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("blocks", type=Path)
    parser.add_argument("board_id")
    parser.add_argument("destination", type=Path)
    parser.add_argument("--no-mermaid", action="store_true", help="prefer a local image to a Mermaid diagram")
    args = parser.parse_args()
    try:
        warnings = export(args.blocks, args.board_id, args.destination, mermaid=not args.no_mermaid)
    except (OSError, ValueError, RecursionError, store.NoSuchBlock):
        print("Export failed. Check the board and choose a new writable directory.", file=sys.stderr)
        return 1
    if warnings:
        print("Degraded export:", *warnings, file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())

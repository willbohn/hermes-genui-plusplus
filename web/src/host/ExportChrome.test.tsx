// The export affordance is host chrome (enhancement #6): EVERY exportable block — charts of both kinds and
// tables, at any depth the drawing shows them — carries a corner button that is ALWAYS in the DOM and in the
// tab order (invisible until lit, focusable all the time: a keyboard reader reaches a non-interactive chart's
// export without a mouse), and the board menu writes JSON from the envelope the page already holds and
// Markdown from the ONE host writer (GET /blocks/<id>/markdown?version=N — asked ONCE, answered verbatim,
// always VERSIONED: the version the current drawing committed with, never "whatever the host is on now").
// CSV, PNG and JSON never touch the door; the tests watch every ask. jsdom pins the acts, the DOM and the
// bytes it can reach; pixels, geometry, real Tab order and downloads are real Chrome's (tests/test_export_chrome.py).
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BlockActions, type SendResult } from "./actions";
import { BlockTag } from "./BlockTag";
import { csvOf } from "../lib/csv";
import { getSlotStatus, setSlotStatus } from "../core/slotDraw";

afterEach(() => {
  cleanup();
  delete (URL as { createObjectURL?: unknown }).createObjectURL;
  delete (URL as { revokeObjectURL?: unknown }).revokeObjectURL;
});

const CHART = { type: "chart", title: "Revenue", x: ["Jan", "Feb"], series: [{ name: "Ads", data: [4000, 5800] }], source: "Finance board" };
const HBAR = { type: "chart", kind: "hbar", title: "Costs", x: ["Stay", "Flights", "Local"], series: [{ name: "Cost", data: [42000, 31500, 28000] }] };
const TABLE = { type: "table", caption: "Kyoto trip", columns: ["Item", "Cost"], rows: [["Ryokan", "¥120,000"], ["Train, early", "¥3,000"]] };
const HEAD = { type: "heading", text: "Plan" };

/** A door that records every ask and then REFUSES: CSV, PNG and JSON may never knock; a Markdown ask that
 *  lands in the refuse writes nothing but the honest word. */
function refusingDoor() {
  const calls: string[] = [];
  const rest = (path: string) => {
    calls.push(path);
    throw new Error("the door is off: nothing is answered");
  };
  return { rest, calls };
}

/** Every export hands its bytes through the one door the browser offers: createObjectURL. Watch it, and the
 *  named anchor every save clicks — the same seam real Chrome downloads through. */
function watchDownloads() {
  const files: { name: string; blob: Blob }[] = [];
  (URL as { createObjectURL: (b: Blob) => string }).createObjectURL = (b: Blob) => {
    files.push({ name: "", blob: b });
    return "blob:x";
  };
  (URL as { revokeObjectURL: (u: string) => void }).revokeObjectURL = () => {};
  const grab = (e: Event) => {
    const link = (e.target as HTMLElement).closest?.("a[download]");
    if (link && files.length) files[files.length - 1].name = link.getAttribute("download")!;
  };
  document.addEventListener("click", grab, true);
  afterEach(() => document.removeEventListener("click", grab, true));
  return files;
}

/** Mount a home BlockTag over a door answer in the LOCAL shape: the projection it serves (blocks) plus the
 *  stored envelope riding beside it (`stored`) — exactly what get_block answers with enhancement #6. A
 *  portable load (proposal: core/portable-zip.md) also carries a top-level `portable_ref`, and the provider
 *  names the chat (`sessionScope`) the board was drawn in. */
async function drawnTag(
  board: unknown,
  extra: {
    rest?: (path: string) => Promise<unknown>; send?: () => Promise<SendResult>; fill?: () => void;
    scope?: string; ref?: string; version?: number;
  } = {},
) {
  const blocks = Array.isArray(board) ? board : (board as { blocks?: unknown[] }).blocks ?? [];
  const answer = { blocks, stored: board, ...(extra.ref ? { portable_ref: extra.ref } : {}),
    ...(extra.version ? { version: extra.version } : {}) };
  render(
    <BlockActions.Provider value={{
      send: extra.send ?? (async () => "nowhere"), fill: extra.fill ?? (() => {}), rest: extra.rest,
      blockId: "7f3a09bc", ...(extra.scope !== undefined ? { sessionScope: extra.scope } : {}),
    }}>
      <BlockTag id="7f3a09bc" streaming={false} load={async () => answer} />
    </BlockActions.Provider>,
  );
  await waitFor(() => expect(document.querySelector(".hb-blocks")).toBeTruthy());
  const tag = document.querySelector(".hb-tag")!;
  const boardEl = tag.querySelector(".hb-blocks")!;
  const over = (el: Element) => fireEvent(el, new Event("pointermove", { bubbles: true }));
  const buttons = () => [...tag.querySelectorAll<HTMLButtonElement>(".hb-export-btn")];
  return { tag, board: boardEl, over, buttons };
}

describe("every exportable block carries its control, drawn or not", () => {
  it("top-level chart and table: buttons exist WITHOUT any pointer having reached them", async () => {
    const t = await drawnTag([HEAD, CHART, TABLE]);
    expect(t.buttons()).toHaveLength(2);                       // the heading is not exportable; nothing else dims to nothing
    const labels = t.buttons().map((b) => b.getAttribute("aria-label"));
    expect(labels[0]).toBe("Export chart “Revenue” as PNG");
    expect(labels[1]).toBe("Export table “Kyoto trip” as CSV");
    for (const b of t.buttons()) {
      expect(b.tabIndex).toBeGreaterThanOrEqual(0);            // in the tab order already: keyboard first-class
      expect(b.disabled).toBe(false);
    }
  });
  it("the DOM-drawn horizontal bars — no <svg> anywhere — are exportable too", async () => {
    const t = await drawnTag([HBAR]);
    expect(t.board.querySelector("figure.hb-chart svg")).toBeNull();   // proof it is the pure-DOM kind
    expect(t.buttons()).toHaveLength(1);
    expect(t.buttons()[0].getAttribute("aria-label")).toBe("Export chart “Costs” as PNG");
  });
  it("nested blocks: a chart and a table inside a grid each get a button", async () => {
    const grid = { type: "grid", children: [CHART, TABLE] };
    const t = await drawnTag([grid]);
    expect(t.buttons()).toHaveLength(2);
    expect(t.buttons().map((b) => b.getAttribute("aria-label"))).toEqual([
      "Export chart “Revenue” as PNG", "Export table “Kyoto trip” as CSV",
    ]);
  });
  it("a closed accordion's children are not drawn and get no button; opening it rescans", async () => {
    const section = { type: "section", title: "Picks", collapsed: true, children: [TABLE] };
    const t = await drawnTag([section]);
    expect(t.buttons()).toHaveLength(0);                        // not drawn: nothing to reach by keyboard either
    fireEvent.click(t.board.querySelector(".hb-section-toggle")!);
    await waitFor(() => expect(t.buttons()).toHaveLength(1));   // the mount changed; the walk re-pairs
  });
  it("tabs: only the panel the reader is on is offered; switching re-scans", async () => {
    const tabs = { type: "tabs", tabs: [{ label: "A", children: [TABLE] }, { label: "B", children: [CHART] }] };
    const t = await drawnTag([tabs]);
    expect(t.buttons().map((b) => b.getAttribute("aria-label"))).toEqual(["Export table “Kyoto trip” as CSV"]);
    fireEvent.click(t.board.querySelectorAll<HTMLElement>(".hb-tab")[1]!);
    await waitFor(() => expect(t.buttons().map((b) => b.getAttribute("aria-label")))
      .toEqual(["Export chart “Revenue” as PNG"]));
  });
  it("hover lights the corner under the pointer, and leaving dims it again (the look, not the reach)", async () => {
    const t = await drawnTag([HEAD, CHART, TABLE]);
    expect(t.buttons()[0].classList.contains("lit")).toBe(false);
    t.over(t.board.querySelector("figure.hb-chart")!);
    expect(t.buttons()[0].classList.contains("lit")).toBe(true);
    expect(t.buttons()[1].classList.contains("lit")).toBe(false);
    t.over(t.tag);
    expect(t.buttons()[0].classList.contains("lit")).toBe(false);
  });
  it("a still-loading slot blocks every export until that slot resolves", async () => {
    const files = watchDownloads();
    const dead = { type: "images", images: [{ url: "https://127.0.0.1:9/missing.png", caption: "gone" }] };
    const first = { type: "table", caption: "first", columns: ["Item"], rows: [["FIRST-ONLY"]] };
    const second = { type: "table", caption: "second", columns: ["Item"], rows: [["TAPPED-SECOND"]] };
    const t = await drawnTag([first, dead, second]);
    const slots = [...t.board.querySelectorAll<HTMLElement>(":scope > .hb-slot")];
    expect(slots).toHaveLength(3);
    expect(getSlotStatus(slots[0])?.state).toBe("ready");
    expect(getSlotStatus(slots[2])?.state).toBe("ready");
    slots[1].querySelector(".hb-photos")?.remove();
    setSlotStatus(slots[1], "skipped");
    fireEvent(window, new Event("resize"));
    await waitFor(() => expect(t.buttons()[1].disabled).toBe(false));
    expect(getSlotStatus(slots[1])?.state).toBe("skipped");
    setSlotStatus(slots[1], "loading");
    fireEvent(window, new Event("resize"));
    await waitFor(() => expect(t.buttons()[1].disabled).toBe(true));
    expect(getSlotStatus(slots[1])?.state).toBe("loading");

    t.buttons()[1].click();
    expect(files).toHaveLength(0);

    setSlotStatus(slots[1], "skipped");
    fireEvent(window, new Event("resize"));
    await waitFor(() => expect(t.buttons()[1].disabled).toBe(false));
    expect(getSlotStatus(slots[1])?.state).toBe("skipped");
    t.buttons()[1].click();
    await waitFor(() => expect(files).toHaveLength(1));
    expect(files[0].name).toBe("second.csv");
    expect(await files[0].blob.text()).toBe("Item\r\nTAPPED-SECOND\r\n");
  });
});

describe("the corner tap writes bytes the page already has", () => {
  it("a table exports the STORED rows — every row, escaped, and nothing else", async () => {
    const files = watchDownloads();
    const t = await drawnTag([CHART, TABLE]);                 // the CHART's source is none of the CSV's
    t.buttons()[1].click();                                   // business: the table's corner, the table's rows
    await waitFor(() => expect(files.length).toBe(1));
    expect(files[0].name).toBe("kyoto-trip.csv");
    expect(files[0].blob.type).toBe("text/csv;charset=utf-8");
    const bytes = new Uint8Array(await files[0].blob.arrayBuffer());
    expect([...bytes.slice(0, 3)]).toEqual([0xef, 0xbb, 0xbf]);
    expect(await files[0].blob.text()).toBe(
      csvOf(["Item", "Cost"], [["Ryokan", "¥120,000"], ["Train, early", "¥3,000"]]));
  });
  it("#41's structured table travels as stored data: raw numbers, and the source words the table itself says", async () => {
    const files = watchDownloads();
    const struct = {
      type: "table", caption: "Q4",
      columns: [
        { id: "h", label: "Hotel", kind: "text" },
        { id: "p", label: "Price", kind: "currency", unit: "¥" },
        { id: "s", label: "Sources", kind: "sources" },
      ],
      rows: [
        { cells: { h: { text: "Kanra" }, p: { text: "¥42,000", value: 42000 } }, sources: [{ label: "booking" }, { label: "hotel.site" }] },
        { cells: { h: { text: "Hoshiya, JR" }, p: { text: "¥18,000", value: 18000 } }, sources: [] },
      ],
    };
    const t = await drawnTag([struct]);
    t.buttons()[0].click();
    await waitFor(() => expect(files.length).toBe(1));
    // headers carry the column labels and units; a number travels RAW (42000, not the formatted word) — a spreadsheet is
    // for computing; the comma in a label and in the source list quotes exactly where bare text cannot hold it.
    expect(await files[0].blob.text()).toBe(
      csvOf(["Hotel", "Price (¥)", "Sources"], [["Kanra", "42000", "booking, hotel.site"], ["Hoshiya, JR", "18000", ""]]));
  });
  it("formula-looking words AND signed numbers in the stored rows travel neutralized", async () => {
    const files = watchDownloads();
    const table = { type: "table", caption: "Risk", columns: ["A", "B"],
                    rows: [["=1+1", "-42"], ["@x", "+7.5"]] };
    const t = await drawnTag([table]);
    t.buttons()[0].click();
    await waitFor(() => expect(files.length).toBe(1));
    // CodeRabbit's second Major on #75 (CWE-1236), plus the #75 review: EVERY cell whose first character is
    // = + - @ arrives apostrophe-first — signed numbers included, no numeric exception. Pinned as literal
    // bytes, not the writer re-asking itself: the file matches what the agreed rule SAYS, not computes.
    expect(await files[0].blob.text()).toBe("A,B\r\n'=1+1,'-42\r\n'@x,'+7.5\r\n");
  });
  it("nested, too: the grid's table exports its own stored data", async () => {
    const files = watchDownloads();
    const grid = { type: "grid", children: [HEAD, TABLE] };
    const t = await drawnTag([grid]);
    t.buttons()[0].click();
    await waitFor(() => expect(files.length).toBe(1));
    expect(files[0].name).toBe("kyoto-trip.csv");
  });
  it("the PNG act says so where a browser cannot paint — no fake download", async () => {
    const files = watchDownloads();
    const t = await drawnTag([CHART]);
    t.buttons()[0].click();
    await waitFor(() => expect(t.tag.querySelector(".hb-export-said")!.textContent).toBe("No picture could be exported."));
    expect(files).toEqual([]);
  });
});

describe("the board menu — JSON from memory, Markdown from the ONE writer", () => {
  it("keeps a note separate from the raw amount or gap in CSV", async () => {
    const files = watchDownloads();
    const text = "日".repeat(510) + " FINAL QUALIFICATION";
    const t = await drawnTag([{ type: "table", columns: [{ id: "v", label: "Spend", kind: "currency", unit: "$" }],
      rows: [{ v: { value: 17, text } }, { v: { value: null, text } }] }]);
    fireEvent.click(t.buttons()[0]);
    expect(await files[0].blob.text()).toBe(csvOf(["Spend ($)", "Spend note"], [["17", text], ["null", text]]));
  });

  it("warns when JSON only has the legacy snapshot, but preserves it verbatim", async () => {
    const files = watchDownloads();
    const snapshot = [{ ...HEAD, pp_source: "1:missing" }, { ...TABLE, truncated: true }];
    const t = await drawnTag(snapshot);
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const menu = t.tag.querySelector('[role="menu"]')!;
    expect(menu.textContent).toContain("Incomplete");
    expect(menu.textContent).not.toContain("All saved rows");
    fireEvent.click(menu.querySelectorAll("button")[1]);
    expect(JSON.parse(await files[0].blob.text())).toEqual(snapshot);
  });

  it("refuses CSV rather than guessing between case variants of a key or header", async () => {
    const files = watchDownloads();
    const t = await drawnTag([{ type: "table", columns: ["pH", "PH", "Name"],
      rows: [{ pH: null, name: "A" }, { ph: 5, name: "B" }, { NAME: 1, name: 2 }] }]);
    expect([...t.tag.querySelectorAll("tbody td")].map(cell => cell.textContent)).toEqual([
      "–", "", "A", "", "", "B", "", "", "",
    ]);
    fireEvent.click(t.buttons()[0]);
    await waitFor(() => expect(t.tag.textContent).toContain("Incomplete CSV"));
    expect(files).toEqual([]);
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    expect(t.tag.querySelector('[role="menu"]')?.textContent).not.toContain("All saved rows");
  });

  it("warns about a truncated table inside closed row details", async () => {
    const t = await drawnTag([{ type: "table", columns: [{ id: "name", label: "Name" }],
      rows: [{ name: "Evidence", info: [{ ...TABLE, truncated: true }] }] }]);
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const menu = t.tag.querySelector('[role="menu"]')!;
    expect(menu.textContent).toContain("Incomplete");
    expect(menu.textContent).not.toContain("All saved rows");
  });

  it("does not advertise an older host projection as the original", async () => {
    const files = watchDownloads();
    const projection = { blocks: [TABLE], version: 3 };
    render(<BlockTag id="7f3a09bc" streaming={false} load={async () => projection} />);
    await waitFor(() => expect(document.querySelector(".hb-export")).toBeTruthy());
    fireEvent.click(document.querySelector(".hb-export")!);
    const menu = document.querySelector('[role="menu"]')!;
    expect(menu.textContent).toContain("Board v3 · Incomplete");
    fireEvent.click(menu.querySelectorAll("button")[1]);
    expect(JSON.parse(await files[0].blob.text())).toEqual(projection);
  });

  it("names the snapshot and scope, and refuses empty Markdown", async () => {
    const files = watchDownloads();
    const t = await drawnTag([TABLE], { rest: async () => ({ markdown: "  " }) });
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const menu = t.tag.querySelector('[role="menu"]')!;
    expect(menu.textContent).toContain("Board v1 · All saved rows");
    expect(t.buttons()[0].title).toContain("CSV · All 2 rows · v1");
    fireEvent.click(menu.querySelector("button")!);
    await waitFor(() => expect(menu.textContent).toContain("Incomplete"));
    expect(files).toEqual([]);
  });

  it("refuses a partial CSV when the reader dropped a row", async () => {
    const files = watchDownloads();
    const t = await drawnTag([{ ...TABLE, rows: [...TABLE.rows, [1, 2, 3]] }]);
    fireEvent.click(t.buttons()[0]);
    await waitFor(() => expect(t.tag.textContent).toContain("Incomplete CSV"));
    expect(files).toEqual([]);
  });

  it("Markdown asks the door exactly once and writes EXACTLY what the writer answered", async () => {
    const files = watchDownloads();
    const calls: string[] = [];
    const rest = async (path: string) => {
      calls.push(path);
      return { markdown: "**Plan**\n\n**Revenue**: Ads 4,000 → 5,800 (▲ 45%)" };
    };
    const t = await drawnTag([HEAD, CHART, TABLE], { rest });
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const items = await waitFor(() => {
      const found = t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(items[0]);                                           // Markdown
    await waitFor(() => expect(files.length).toBe(1));
    expect(files[0].name).toBe("board-7f3a09bc.md");
    expect(files[0].blob.type).toBe("text/markdown;charset=utf-8");
    // The door's words, whole, closed by exactly one newline — no footer, no twin, nothing added.
    expect(await files[0].blob.text()).toBe(
      "**Plan**\n\n**Revenue**: Ads 4,000 → 5,800 (▲ 45%)\n");
    expect(calls).toEqual(["/blocks/7f3a09bc/markdown?version=1"]);       // ONE ask, pinned to this drawing
  });
  it("a door that refuses writes no Markdown — and says so, plainly, while JSON still needs nothing", async () => {
    const files = watchDownloads();
    const door = refusingDoor();
    const t = await drawnTag([HEAD, CHART, TABLE], { rest: door.rest });
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const items = await waitFor(() => {
      const found = t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(items[0]);                                           // Markdown
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toBe("Nothing was exported."));
    expect(files).toEqual([]);                                           // the word is the truth: no file
    fireEvent.keyDown(window, { key: "Escape" });                        // the word stays; the menu closes
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeNull());
    fireEvent.click(t.tag.querySelector(".hb-export")!);                 // and JSON never needed the door
    const reopened = await waitFor(() => {
      const found = t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(reopened[1]);
    await waitFor(() => expect(files.length).toBe(1));
    expect(files[0].name).toBe("board-7f3a09bc.json");
    expect(door.calls).toEqual(["/blocks/7f3a09bc/markdown?version=1"]);  // only the Markdown act knocked
  });
  it("an old Markdown answer does not close a menu that was reopened while it waited", async () => {
    let answer!: (value: unknown) => void;
    const rest = () => new Promise((resolve) => { answer = resolve; });
    const t = await drawnTag([HEAD], { rest });
    const trigger = t.tag.querySelector(".hb-export")!;
    fireEvent.click(trigger);
    const firstItems = await waitFor(() => t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    fireEvent.click(firstItems[0]);
    await waitFor(() => expect(answer).toBeTypeOf("function"));
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeNull());
    fireEvent.click(trigger);
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeTruthy());
    await act(async () => { answer({ markdown: "late answer" }); });
    expect(t.tag.querySelector('[role="menu"]')).toBeTruthy();
  });
  it("an old Markdown failure does not paint into a menu that was reopened while it waited", async () => {
    let reject!: (reason: Error) => void;
    const rest = () => new Promise((_resolve, rejectPromise) => { reject = rejectPromise; });
    const t = await drawnTag([HEAD], { rest });
    const trigger = t.tag.querySelector(".hb-export")!;
    fireEvent.click(trigger);
    const firstItems = await waitFor(() => t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    fireEvent.click(firstItems[0]);
    await waitFor(() => expect(reject).toBeTypeOf("function"));
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeNull());
    fireEvent.click(trigger);
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeTruthy());
    await act(async () => { reject(new Error("late failure")); });
    expect(t.tag.querySelector('[role="menu"]')).toBeTruthy();
    expect(t.tag.querySelector(".hb-export-failed")).toBeNull();
  });

  it("an answer that carries no words writes no file", async () => {
    const files = watchDownloads();
    const t = await drawnTag([HEAD], { rest: async () => ({}) });
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const items = await waitFor(() => {
      const found = t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(items[0]);
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toBe("Nothing was exported."));
    expect(files).toEqual([]);
  });
  it("a drawing that never identified its own version is refused — nothing asked, nothing written", async () => {
    const files = watchDownloads();
    const calls: string[] = [];
    const rest = async (path: string) => { calls.push(path); return { markdown: "**Anything**" }; };
    // A BARE-list answer: the blocks draw, but nothing says WHICH version the screen is — no version word,
    // no envelope. Round 4's fail-closed rule: refusing beats downloading "whatever the host is on now".
    render(
      <BlockActions.Provider value={{ send: async () => "nowhere", fill: () => {}, rest, blockId: "7f3a09bc" }}>
        <BlockTag id="7f3a09bc" streaming={false} load={async () => [HEAD]} />
      </BlockActions.Provider>,
    );
    await waitFor(() => expect(document.querySelector(".hb-blocks")).toBeTruthy());
    const tag = document.querySelector(".hb-tag")!;
    fireEvent.click(tag.querySelector(".hb-export")!);
    const items = await waitFor(() => {
      const found = tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(items[0]);                                           // Markdown
    await waitFor(() => expect(tag.querySelector(".hb-export-failed")!.textContent)
      .toBe("Nothing was exported."));
    expect(files).toEqual([]);                                           // the word is the truth: no file
    expect(calls).toEqual([]);                                           // and NOTHING was asked of the door
    // JSON still writes: it rides the very snapshot this drawing was committed with — no version question.
    fireEvent.keyDown(window, { key: "Escape" });                        // the word stays; the menu closes
    await waitFor(() => expect(tag.querySelector('[role="menu"]')).toBeNull());
    fireEvent.click(tag.querySelector(".hb-export")!);
    const reopened = await waitFor(() => {
      const found = tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(reopened[1]);
    await waitFor(() => expect(files.length).toBe(1));
    expect(files[0].name).toBe("board-7f3a09bc.json");
  });
  it("the tag's OWN id names the files, never an enclosing provider's blockId (raised on #75)", async () => {
    const files = watchDownloads();
    render(
      // The provider speaks ANOTHER board's id; BlockTag's own id is the one the files must carry.
      <BlockActions.Provider value={{ send: async () => "nowhere", fill: () => {}, blockId: "0badc0de" }}>
        <BlockTag id="7f3a09bc" streaming={false}
          load={async () => ({ blocks: [HEAD], stored: { blocks: [HEAD] } })} />
      </BlockActions.Provider>,
    );
    await waitFor(() => expect(document.querySelector(".hb-tag")).toBeTruthy());
    const tag = document.querySelector(".hb-tag")!;
    fireEvent.click(tag.querySelector(".hb-export")!);
    const items = await waitFor(() => {
      const found = tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(items[1]);                                           // JSON
    await waitFor(() => expect(files.length).toBe(1));
    expect(files[0].name).toBe("board-7f3a09bc.json");                   // THIS tag, not the provider above
  });
  it("the menu opens ON its first item and keeps its arrows inside it (APG, raised on #75)", async () => {
    const t = await drawnTag([HEAD]);
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const items = await waitFor(() => {
      const found = [...t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]')];
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    await waitFor(() => expect(document.activeElement).toBe(items[0]));  // focus lands ON the menu
    fireEvent.keyDown(items[0], { key: "ArrowDown" });
    expect(document.activeElement).toBe(items[1]);                       // Down steps
    fireEvent.keyDown(items[1], { key: "ArrowDown" });
    expect(document.activeElement).toBe(items[0]);                       // and wraps
    fireEvent.keyDown(items[0], { key: "ArrowUp" });
    expect(document.activeElement).toBe(items[1]);                       // Up returns, wrapping too
    fireEvent.keyDown(items[1], { key: "Home" });
    expect(document.activeElement).toBe(items[0]);
    fireEvent.keyDown(items[0], { key: "End" });
    expect(document.activeElement).toBe(items[1]);
  });
  it("JSON is the stored envelope, whole — the living words, unknown words and all, no second read", async () => {
    const files = watchDownloads();
    const door = refusingDoor();
    const board = { version: 2, updated_at: "2026-11-18T10:00:00+05:30", model_note: "kept verbatim", blocks: [HEAD, TABLE] };
    const t = await drawnTag(board, { rest: door.rest });
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    fireEvent.click(await waitFor(() => {
      const items = t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (items.length < 2) throw new Error("menu not open");
      return items[1];
    }));
    await waitFor(() => expect(files.length).toBe(1));
    expect(files[0].name).toBe("board-7f3a09bc.json");
    expect(JSON.parse(await files[0].blob.text())).toEqual(board);
    expect(door.calls).toEqual([]);                                      // JSON knocked ZERO times
  });
  it("Escape closes it and returns focus to the trigger; a click outside closes it; nobody was asked", async () => {
    const door = refusingDoor();
    const t = await drawnTag([HEAD], { rest: door.rest });
    const trigger = t.tag.querySelector(".hb-export")!;
    fireEvent.click(trigger);
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeTruthy());
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeNull());
    expect(document.activeElement).toBe(trigger);                        // the reader gets its control back
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeTruthy());
    fireEvent(t.board, new Event("pointerdown", { bubbles: true }));
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeNull());
    expect(door.calls).toEqual([]);
  });
});

describe("an export never costs a model turn", () => {
  it("send and fill are untouched through a CSV, a Markdown and a JSON export", async () => {
    const files = watchDownloads();
    const send = vi.fn();
    const fill = vi.fn();
    const calls: string[] = [];
    const rest = async (path: string) => {
      calls.push(path);
      return { markdown: "**Text**" };
    };
    const t = await drawnTag([CHART, TABLE], { send, fill, rest });
    t.buttons()[1].click();                                              // table CSV
    await waitFor(() => expect(files.length).toBe(1));
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const items = await waitFor(() => {
      const found = t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(items[0]);                                           // Markdown
    await waitFor(() => expect(files.length).toBe(2));
    fireEvent.click(t.tag.querySelector(".hb-export")!);
    const reopened = await waitFor(() => {
      const found = t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 2) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(reopened[1]);                                        // JSON
    await waitFor(() => expect(files.length).toBe(3));
    expect(send).not.toHaveBeenCalled();
    expect(fill).not.toHaveBeenCalled();
    // The only ask in the whole passage is the ONE writer's door, for Markdown; CSV and JSON stayed local.
    expect(calls).toEqual(["/blocks/7f3a09bc/markdown?version=1"]);
  });
});

describe("the board's own DOM is none of the export's business", () => {
  it("corner buttons live OUTSIDE .hb-blocks; its bytes never change", async () => {
    const files = watchDownloads();
    const t = await drawnTag([HEAD, CHART, TABLE]);
    const before = t.board.innerHTML;
    for (const b of t.buttons()) {
      expect(b.closest(".hb-blocks")).toBeNull();                  // the layer is the tag's, never the board's
      b.click();
    }
    await waitFor(() => expect(files.length).toBe(1));             // the PNG act only said a word; the CSV wrote bytes
    expect(t.board.innerHTML).toBe(before);                        // every act ran; the board never moved
  });
});

// --- the portable report (.zip): one ask, one ZIP, bound to the drawing (core/portable-zip.md) ---------------

const REF = "a1b2c3d4".repeat(8);
const SCOPE = "sess-omarchy";
const PORTABLE_ASK = `/blocks/7f3a09bc/portable?version=1&ref=${REF}`;

const EOCD = [0x50, 0x4b, 0x05, 0x06];
function zipBytes(payload = "report.md", commentLen = 0): Uint8Array {
  const body = new TextEncoder().encode(payload);
  const comment = new TextEncoder().encode("c".repeat(commentLen));
  const out = new Uint8Array(4 + body.length + 22 + comment.length);
  out.set([0x50, 0x4b, 0x03, 0x04], 0);
  out.set(body, 4);
  out.set(EOCD, 4 + body.length);
  const at = 4 + body.length;
  out[at + 20] = commentLen & 0xff;
  out[at + 21] = (commentLen >> 8) & 0xff;
  out.set(comment, at + 22);
  return out;
}
const b64 = (bytes: Uint8Array): string => btoa([...bytes].map((b) => String.fromCharCode(b)).join(""));

/** A door that answers a portable ask with the agreed shape. */
function portableDoor(bytes: Uint8Array, over: Record<string, unknown> = {}, log?: (p: string) => void) {
  const answer = { ref: REF, version: 1, zip: b64(bytes), size: bytes.length, warnings: [], ...over };
  return async (path: string) => {
    if (log) log(path);
    return path.includes("/portable") ? answer : { markdown: "**x**" };
  };
}

/** Open the board menu and return its items (waiting for the portable item, third by default). */
async function openMenu(t: { tag: Element }, wanted = 3) {
  fireEvent.click(t.tag.querySelector(".hb-export")!);
  return await waitFor(() => {
    const items = [...t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]')];
    if (items.length < wanted) throw new Error("menu not open");
    return items;
  });
}
const menuItems = (t: { tag: Element }) =>
  [...t.tag.querySelectorAll<HTMLElement>('[role="menuitem"]')].map((b) => b.textContent);

describe("the portable item appears beside Markdown and JSON only when the act is possible", () => {
  it("three items, named, when ref, stored envelope, version, session and rest are all known", async () => {
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: async () => ({}) });
    await openMenu(t);
    expect(menuItems(t)).toEqual(["Markdown", "JSON", "Portable report (.zip)"]);
  });
  it("no chat scope: two items only", async () => {
    const t = await drawnTag([HEAD], { ref: REF, rest: async () => ({}) });   // no sessionScope
    await openMenu(t, 2);
    expect(menuItems(t)).toEqual(["Markdown", "JSON"]);
  });
  it("a blank chat scope is not a chat: two items only", async () => {
    const t = await drawnTag([HEAD], { scope: "   ", ref: REF, rest: async () => ({}) });
    await openMenu(t, 2);
    expect(menuItems(t)).toEqual(["Markdown", "JSON"]);
  });
  it("a ref that is not 64 lowercase hex is not a binding: two items only", async () => {
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF.toUpperCase(), rest: async () => ({}) });
    await openMenu(t, 2);
    expect(menuItems(t)).toEqual(["Markdown", "JSON"]);
  });
  it("a projection without a stored envelope never offers it: two items only", async () => {
    const calls: string[] = [];
    const rest = async (path: string) => { calls.push(path); return { blocks: [HEAD], portable_ref: REF }; };
    render(
      <BlockActions.Provider value={{ send: async () => "nowhere", fill: () => {}, rest, blockId: "7f3a09bc", sessionScope: SCOPE }}>
        <BlockTag id="7f3a09bc" streaming={false} load={rest} />
      </BlockActions.Provider>,
    );
    await waitFor(() => expect(document.querySelector(".hb-blocks")).toBeTruthy());
    const tag = document.querySelector(".hb-tag")!;
    await openMenu({ tag }, 2);
    expect(menuItems({ tag })).toEqual(["Markdown", "JSON"]);
  });
  it("the ZIP's words travel in the menu: exact saved data and hidden rows, and no answers or history", async () => {
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: async () => ({}) });
    await openMenu(t);
    const scope = t.tag.querySelector(".hb-export-portable-scope")!;
    expect(scope.textContent).toContain("hidden rows");
    expect(scope.textContent).toContain("exact saved data");
    expect(scope.textContent).not.toContain("Incomplete");
  });
  it("a snapshot-only VIEW warns about itself, not about the ZIP: the two words stay separate", async () => {
    const t = await drawnTag([{ ...HEAD, pp_source: "1:missing" }], { scope: SCOPE, ref: REF, rest: async () => ({}) });
    await openMenu(t);
    expect(t.tag.textContent).toContain("Incomplete: snapshot only.");       // the Markdown/JSON snapshots
    expect(t.tag.querySelector(".hb-export-portable-scope")!.textContent).toContain("saved board");
  });
});

describe("the portable act — one ask, one ZIP", () => {
  it("opening the menu alone makes no export request; the selection asks ONCE and saves the ZIP", async () => {
    const files = watchDownloads();
    const calls: string[] = [];
    const bytes = zipBytes();
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: portableDoor(bytes, {}, (p) => calls.push(p)) });
    await openMenu(t);
    expect(calls).toEqual([]);                                     // the menu itself knocked nothing
    fireEvent.click(t.tag.querySelectorAll('[role="menuitem"]')[2]!);
    await waitFor(() => expect(files.length).toBe(1));
    expect(calls).toEqual([PORTABLE_ASK]);                         // one ask, session-scoped, ref and version on it
    expect(files[0].name).toBe("board-7f3a09bc-v1.zip");
    expect(files[0].blob.type).toBe("application/zip");
    expect(new Uint8Array(await files[0].blob.arrayBuffer())).toEqual(bytes);
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeNull());   // success closes like the others
    expect(document.activeElement).toBe(t.tag.querySelector(".hb-export"));         // and hands the reader back
  });
  it("a warned report still saves — and the menu stays open with the warning, readable without sight", async () => {
    const files = watchDownloads();
    const bytes = zipBytes();
    const warn = "Graph source detached. The report carries the saved text only.";
    let asked = 0;
    const t = await drawnTag([HEAD], {
      scope: SCOPE, ref: REF,
      rest: async (p) => p.includes("/portable")
        ? { ref: REF, version: 1, zip: b64(bytes), size: bytes.length, warnings: (asked += 1) === 1 ? [warn] : [] }
        : { markdown: "**x**" },
    });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(files.length).toBe(1));
    expect(files[0].name).toBe("board-7f3a09bc-v1.zip");            // warned, not failed: the file is real
    expect(t.tag.querySelector('[role="menu"]')).toBeTruthy();      // the menu stays open to say why
    const note = await waitFor(() => {
      const found = t.tag.querySelector(".hb-export-portable-note");
      if (!found) throw new Error("note not up yet");
      return found;
    });
    expect(note.getAttribute("role")).toBe("status");
    expect(note.textContent).toContain(warn);                       // the warning itself, word for word
    items[2].focus();                                               // (jsdom: a click does not move the caret)
    await waitFor(() => expect(document.activeElement).toBe(items[2]));   // nothing was grabbed away
    // A retry after a warned run is allowed and works clean: the menu closes like every success.
    const again = t.tag.querySelectorAll('[role="menuitem"]')[2]!;
    fireEvent.click(again);
    await waitFor(() => expect(files.length).toBe(2));
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeNull());
    expect(t.tag.querySelector(".hb-export-portable-note")).toBeNull();
  });
  it("an answer that names another ref is dropped: the word says so, nothing is saved, a retry succeeds", async () => {
    const files = watchDownloads();
    const bytes = zipBytes();
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: portableDoor(bytes, { ref: "b".repeat(64) }) });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toBe("The report does not match this drawing. Nothing was saved — try again."));
    expect(files).toEqual([]);
    expect(t.tag.querySelector('[role="menu"]')).toBeTruthy();      // failed answers leave the way back open
    // The door answers rightly on the retry — the menu never closed, so the way back is the item itself.
    cleanup();                                                      // the first tag's menu must not interfere
    let wrong = 0;
    const t2 = await drawnTag([HEAD], {
      scope: SCOPE, ref: REF,
      rest: async (p) => p.includes("/portable") && (wrong += 1) === 2
        ? { ref: REF, version: 1, zip: b64(bytes), size: bytes.length, warnings: [] }
        : { ref: "b".repeat(64), version: 1, zip: b64(bytes), size: bytes.length, warnings: [] },
    });
    const items2 = await openMenu(t2);
    fireEvent.click(items2[2]);
    await waitFor(() => expect(t2.tag.querySelector(".hb-export-failed")!.textContent).toContain("Nothing was saved"));
    fireEvent.click(t2.tag.querySelectorAll('[role="menuitem"]')[2]!);
    await waitFor(() => expect(files.length).toBe(1));
  });
  it("a version the screen is not looking at is dropped", async () => {
    const files = watchDownloads();
    const bytes = zipBytes();
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: portableDoor(bytes, { version: 2 }) });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toContain("Nothing was saved"));
    expect(files).toEqual([]);
  });
  it("bytes that are not a ZIP write nothing", async () => {
    const files = watchDownloads();
    const junk = new TextEncoder().encode("an honest sentence, not an archive..........");
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: portableDoor(junk) });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toBe("The file is not a ZIP archive. Nothing was saved — try again."));
    expect(files).toEqual([]);
  });
  it("a truncated ZIP writes nothing", async () => {
    const files = watchDownloads();
    const whole = zipBytes("report.md");
    const cut = whole.slice(0, whole.length - 8);
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: portableDoor(cut) });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toContain("truncated"));
    expect(files).toEqual([]);
  });
  it("an oversized report writes nothing — before atob and after", async () => {
    const files = watchDownloads();
    const big = new Uint8Array(1_048_577);
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: portableDoor(big) });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toContain("MiB"));
    expect(files).toEqual([]);
  });
  it("a refusal from the door writes nothing", async () => {
    const files = watchDownloads();
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: portableDoor(zipBytes(), { error: "not yours" }) });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toBe("The report was refused. Nothing was saved — try again."));
    expect(files).toEqual([]);
  });
  it("a door that dies writes nothing and the word offers the way back", async () => {
    const files = watchDownloads();
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: async () => { throw new Error("gone"); } });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(t.tag.querySelector(".hb-export-failed")!.textContent)
      .toBe("The report could not be fetched. Nothing was saved. Reopen the board or use the local report command."));
    expect(files).toEqual([]);
  });
  it("keeps ZIP unavailable until a pending Markdown request finishes or the menu closes", async () => {
    const files = watchDownloads();
    let finish!: (value: unknown) => void;
    const rest = vi.fn(() => new Promise<unknown>((resolve) => { finish = resolve; }));
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest });
    const [markdown, , zip] = await openMenu(t);
    fireEvent.click(markdown);
    expect(zip.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(zip);
    expect(rest).toHaveBeenCalledTimes(1);
    await act(async () => finish({ markdown: "Ready" }));
    expect(files.map((f) => f.name)).toEqual(["board-7f3a09bc.md"]);
    expect((await openMenu(t))[2].getAttribute("aria-disabled")).toBe("false");
  });
  it.each([
    [409, "reopen the current board", "Reopen the current board"],
    [413, "report too large for download", "local report command"],
  ] as const)("explains how to recover from HTTP %i", async (status, error, advice) => {
    const files = watchDownloads();
    const rest = vi.fn().mockRejectedValueOnce(Object.assign(new Error("request failed"), { status }))
      .mockResolvedValueOnce({ error });
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest });
    const zip = (await openMenu(t))[2];
    for (const count of [1, 2]) {
      fireEvent.click(zip);
      await waitFor(() => expect(t.tag.querySelector('[role="status"]')?.textContent).toContain(advice));
      expect(rest).toHaveBeenCalledTimes(count);
    }
    expect(files).toEqual([]);
  });
  it("no duplicate clicks: an ask in flight holds the item still — one ask, one file", async () => {
    const files = watchDownloads();
    const calls: string[] = [];
    let answer!: (v: unknown) => void;
    const bytes = zipBytes();
    const rest = async (p: string) => {
      calls.push(p);
      return p.includes("/portable")
        ? new Promise((resolve) => { answer = resolve; }) : { markdown: "**x**" };
    };
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: rest as (path: string) => Promise<unknown> });
    const items = await openMenu(t);
    const item = items[2];
    fireEvent.click(item);
    await waitFor(() => expect(answer).toBeTypeOf("function"));
    fireEvent.click(item);                                          // a second tap while the first waits
    await act(async () => { answer({ ref: REF, version: 1, zip: b64(bytes), size: bytes.length, warnings: [] }); });
    await waitFor(() => expect(files.length).toBe(1));
    expect(calls).toHaveLength(1);                                  // one ask, once
  });
  it("an answer that lands after Escape is dropped: no late file, and a reopened menu is left alone", async () => {
    const files = watchDownloads();
    let answer!: (v: unknown) => void;
    const bytes = zipBytes();
    const rest = async (p: string) => p.includes("/portable")
      ? new Promise((resolve) => { answer = resolve; }) : { markdown: "**x**" };
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: rest as (path: string) => Promise<unknown> });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(answer).toBeTypeOf("function"));
    fireEvent.keyDown(window, { key: "Escape" });                   // the reader walks away
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeNull());
    await act(async () => { answer({ ref: REF, version: 1, zip: b64(bytes), size: bytes.length, warnings: [] }); });
    expect(files).toEqual([]);                                      // dismissed: nothing may be saved
    fireEvent.click(t.tag.querySelector(".hb-export")!);            // and the menu reopened afterwards
    await waitFor(() => expect(t.tag.querySelector('[role="menu"]')).toBeTruthy());
    expect(t.tag.querySelector(".hb-export-failed")).toBeNull();    // keeps nothing of the dropped ask
  });
  it("allows an immediate retry after Escape and ignores the superseded response", async () => {
    const files = watchDownloads();
    const pending: Array<(answer: unknown) => void> = [];
    const rest = () => new Promise<unknown>((resolve) => pending.push(resolve));
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest });
    const first = (await openMenu(t))[2];
    first.focus();
    fireEvent.click(first);
    fireEvent.keyDown(window, { key: "Escape" });
    const retry = (await openMenu(t))[2];
    retry.focus();
    fireEvent.click(retry);
    expect(pending).toHaveLength(2);
    const bytes = zipBytes();
    const answer = { ref: REF, version: 1, zip: b64(bytes), size: bytes.length, warnings: [] };
    await act(async () => pending[0](answer));
    expect(files).toEqual([]);
    expect(document.activeElement).toBe(retry);
    await act(async () => pending[1](answer));
    expect(files).toHaveLength(1);
  });
  it("an ask outlives nothing: an unmount mid-flight saves nothing", async () => {
    const files = watchDownloads();
    let answer!: (v: unknown) => void;
    const bytes = zipBytes();
    const rest = async (p: string) => p.includes("/portable")
      ? new Promise((resolve) => { answer = resolve; }) : { markdown: "**x**" };
    const t = await drawnTag([HEAD], { scope: SCOPE, ref: REF, rest: rest as (path: string) => Promise<unknown> });
    const items = await openMenu(t);
    fireEvent.click(items[2]);
    await waitFor(() => expect(answer).toBeTypeOf("function"));
    cleanup();
    await act(async () => { answer({ ref: REF, version: 1, zip: b64(bytes), size: bytes.length, warnings: [] }); });
    expect(files).toEqual([]);
  });
  it("a chat that changed mid-flight saves nothing", async () => {
    const files = watchDownloads();
    let answer!: (v: unknown) => void;
    const bytes = zipBytes();
    const rest = async (p: string) => p.includes("/portable")
      ? new Promise((resolve) => { answer = resolve; }) : { markdown: "**x**" };
    const base = { send: async () => "nowhere" as SendResult, fill: () => {}, rest: rest as (path: string) => Promise<unknown>, blockId: "7f3a09bc" };
    const { rerender } = render(
      <BlockActions.Provider value={{ ...base, sessionScope: SCOPE }}>
        <BlockTag id="7f3a09bc" streaming={false} load={async () => ({ blocks: [HEAD], stored: { blocks: [HEAD] }, portable_ref: REF })} />
      </BlockActions.Provider>,
    );
    await waitFor(() => expect(document.querySelector(".hb-blocks")).toBeTruthy());
    fireEvent.click(document.querySelector(".hb-export")!);
    const items = await waitFor(() => {
      const found = document.querySelectorAll<HTMLElement>('[role="menuitem"]');
      if (found.length < 3) throw new Error("menu not open");
      return found;
    });
    fireEvent.click(items[2]);
    await waitFor(() => expect(answer).toBeTypeOf("function"));
    rerender(
      <BlockActions.Provider value={{ ...base, sessionScope: "sess-other" }}>
        <BlockTag id="7f3a09bc" streaming={false} load={async () => ({ blocks: [HEAD], stored: { blocks: [HEAD] }, portable_ref: REF })} />
      </BlockActions.Provider>,
    );
    await act(async () => { answer({ ref: REF, version: 1, zip: b64(bytes), size: bytes.length, warnings: [] }); });
    expect(files).toEqual([]);                                      // another chat's answer saves nowhere
  });
  it("looking at an archived version takes the item away: the reach-back ask carries no portable flag", async () => {
    const files = watchDownloads();
    const calls: string[] = [];
    const board = { version: 2, blocks: [HEAD] };
    const rest = async (path: string) => {
      calls.push(path);
      if (path === "/blocks/7f3a09bc?version=1") return { blocks: [HEAD], version: 1 };
      return { blocks: [HEAD], stored: board, portable_ref: REF, version: 2 };
    };
    const t = await drawnTag(board, { scope: SCOPE, ref: REF, version: 2, rest });
    await openMenu(t);
    expect(menuItems(t)).toEqual(["Markdown", "JSON", "Portable report (.zip)"]);
    // The board's own headless migration walked the older answers already; the walk-back ask is counted
    // from here, so the test watches the READERS ask, not the draw's.
    const before = calls.length;
    fireEvent.click(document.querySelector(".hb-live-history")!);   // "v1 ↩": the reader walks back in time
    // (The live row is the tag's sibling, drawn outside .hb-tag by design.)
    await waitFor(() => {
      expect(calls.length).toBeGreaterThan(before);
      expect(calls[calls.length - 1]).toBe("/blocks/7f3a09bc?version=1");
    });
    expect(calls.some((p) => p.includes("portable=1"))).toBe(false);
    await waitFor(() => expect(menuItems(t)).toEqual(["Markdown", "JSON"]));   // the archived screen offers none
    expect(files).toEqual([]);
  });
});

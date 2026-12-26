// Exercise the board reader and drawing together, including snapshots without a richer original.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Blocks } from "../../core/Blocks";
import { readBlocks } from "../../core/readBlocks";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const exact = "  " + "日".repeat(495) + "👩🏽\u200d💻\n**注記**\t<em>限定</em> ID-000007 FINAL QUALIFICATION  ";
const columns = [{ id: "note", label: "Note" }];
const rows = Array.from({ length: 30 }, (_, i) => ({ cells: { note: { text: i === 29 ? exact : `Row ${i + 1}` } } }));
const button = (name: string) => screen.getByRole("button", { name });

it("opens all 30 rows from a closed section and copies the saved cell, not the preview", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const snapshot = [{ type: "section", title: "Evidence", collapsed: true,
    children: [{ type: "table", columns, rows, page: 2 }] }];
  const { container } = render(<Blocks blocks={readBlocks(JSON.parse(JSON.stringify(snapshot)))} />);
  expect(screen.queryByRole("table")).toBeNull();
  fireEvent.click(button("Evidence"));
  expect(container.querySelectorAll("tbody tr")).toHaveLength(30);
  expect(container.textContent).not.toContain("FINAL QUALIFICATION");
  expect(container.querySelector(".hb-cell-text")?.textContent).toBe("  " + "日".repeat(495) + "…");
  expect(writeText).not.toHaveBeenCalled();
  fireEvent.click(button("Copy cell, row 30, Note"));
  expect(await screen.findByText("Copied")).toBeTruthy();
  expect(writeText).toHaveBeenCalledExactlyOnceWith(exact);
  const expand = button("Expand cell, row 30, Note");
  fireEvent.click(expand);
  expect(expand.getAttribute("aria-expanded")).toBe("true");
  expect(container.querySelector("em, strong")).toBeNull();
  expect(screen.getByText((_, node) => node?.textContent === exact)).toBeTruthy();
  fireEvent.click(button("Collapse cell, row 30, Note"));
  expect(container.textContent).not.toContain("FINAL QUALIFICATION");
});

it("keeps word boundaries in the legacy preview and offers manual copy when denied", async () => {
  vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
  const long = Array.from({ length: 120 }, (_, i) => `word${i}`).join(" ");
  const { container } = render(<Blocks blocks={readBlocks([{ type: "table", columns: ["Note"], rows: [[long]] }])} />);
  const preview = screen.getByText(/word0.*…$/).textContent!;
  expect(preview.length).toBeLessThanOrEqual(500);
  expect(preview.endsWith("…")).toBe(true);
  expect(long.startsWith(preview.slice(0, -1))).toBe(true);
  expect(long[preview.length - 1]).toBe(" ");
  fireEvent.click(button("Copy cell, row 1, Note"));
  expect(await screen.findByText(/Copy unavailable/)).toBeTruthy();
  expect(container.textContent).toContain(long);
  expect(screen.queryByText("Copied")).toBeNull();
});

it("shows all pages in one action, filters on the suffix and keeps the link separate from its controls", () => {
  const url = "https://example.org/" + "x".repeat(510);
  const label = "ID_" + "0".repeat(600) + "7_suffix";
  const { container } = render(<Blocks blocks={readBlocks([{ type: "table", filterable: true,
    columns: [{ ...columns[0], kind: "link" }], rows: [...rows.slice(0, 29), { note: { label, url } }],
  }])} />);
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10);
  fireEvent.click(button("Show all 30 rows"));
  expect(container.querySelectorAll("tbody tr")).toHaveLength(30);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "7_suffix" } });
  expect(container.querySelectorAll("tbody tr")).toHaveLength(1);
  const expand = button("Expand cell, row 30, Note");
  expect(expand.closest("a")).toBeNull();
  fireEvent.click(expand);
  expect(screen.getByRole("link").textContent).toBe(label);
  expect(screen.getByRole("link").getAttribute("href")).toBe(url);
});

it("retains long source labels and formatted values with a separate qualification", async () => {
  vi.stubGlobal("navigator", {});
  render(<Blocks blocks={readBlocks([{ type: "table", columns: [
    { id: "n", label: "Count", kind: "number" }, { id: "ref", label: "Ref", kind: "sources" },
  ], rows: [{ n: { text: exact, value: 17 }, ref: [exact] }] }])} />);
  expect(screen.getByText("17")).toBeTruthy();
  fireEvent.click(button("Expand cell, row 1, Count"));
  fireEvent.click(button("Copy cell, row 1, Ref, source 1"));
  expect(await screen.findByText(/Copy unavailable/)).toBeTruthy();
  expect(screen.getAllByText((_, node) => node?.textContent === exact)).toHaveLength(2);
});

it("keeps a long qualification beside a numeric gap without counting it as money", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { language: "en-US", clipboard: { writeText } });
  const { container } = render(<Blocks blocks={readBlocks([{ type: "table", filterable: true,
    columns: [{ id: "spend", label: "Spend", kind: "currency", unit: "$" }],
    rows: [{ cells: { spend: { value: 1200 } } }, { spend: 1800 }, { spend: { value: null, text: exact } }],
    aggregates: [{ column: "spend", op: "sum" }],
  }])} />);
  const footer = () => container.querySelector("tfoot")?.textContent;
  expect(footer()).toContain("Subtotal: $3,000 (All rows; 2 of 3, 1 omitted (1 null))");
  expect(container.querySelector("tbody tr:last-child")?.textContent).toContain("null");
  fireEvent.click(button("Expand cell, row 3, Spend"));
  expect(container.querySelector(".hb-cell-text")?.textContent).toBe(exact);
  fireEvent.click(button("Copy cell, row 3, Spend"));
  expect(await screen.findByText("Copied")).toBeTruthy();
  expect(writeText).toHaveBeenCalledExactlyOnceWith(exact);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "QUALIFICATION" } });
  expect(footer()).toContain("Withheld · Sum (Filter “QUALIFICATION”; 0 of 1, 1 omitted (1 null))");
});

it("does not invent a missing original or offer the previous board's text after refresh", () => {
  const board = (note: string) => <Blocks blocks={readBlocks([{ type: "table", columns: ["Note"], rows: [[note]] }])} />;
  const { rerender } = render(board(exact));
  fireEvent.click(button("Expand cell, row 1, Note"));
  const partial = "日".repeat(499) + "…";
  rerender(board(partial));
  expect(screen.getByRole("cell").textContent).toBe(partial);
  expect(screen.queryByRole("button", { name: /Copy|Expand/ })).toBeNull();
});

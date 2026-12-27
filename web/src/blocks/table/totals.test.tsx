// Hand-checked amounts, every scope, the visible footer and actual file bytes.
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import corpus from "../../../../tests/fixtures/table.corpus.json";
import { readBlocks, readBlocksNoted } from "../../core/readBlocks";
import { csvCell } from "../../lib/csv";
import { jsonFile, tableCsvBlob } from "../../lib/export";
import { pinLocale } from "../../lib/locale.testing";
import { StructuredTable } from "./StructuredTable";
import { rowMatches } from "./pick";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function money(n: number | string, unit: string) {
  return typeof n === "string" ? n : `${n < 0 ? "-" : ""}${unit}${Math.abs(n).toLocaleString("en-US")}`;
}

for (const { name, block, cells, notes, all, filters = [] } of corpus) {
  const { label, unit = "" } = block.columns.at(-1)!;
  const target = block.aggregates[0].column;
  it(`${name}: keeps rows, labels and units in the drawing and downloads`, async () => {
    pinLocale("en-US");
    const [table] = readBlocks([block]);
    if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
    expect(JSON.parse(jsonFile([block]))).toEqual([block]);
    expect(table.rows).toHaveLength(cells.length);
    const view = render(<StructuredTable {...table} />);
    const amounts = () => [...view.container.querySelectorAll("tbody td:last-child")].map(td => td.textContent);
    const seen = amounts();
    if (cells.length > 10) {
      fireEvent.click(view.getByRole("button", { name: "Next page" }));
      seen.push(...amounts());
    }
    expect(seen).toEqual(cells.map(n => money(n, unit)));
    if (filters.length) fireEvent.change(view.getByRole("searchbox"), { target: { value: "west" } });
    const lines = (await tableCsvBlob(table).text()).trimEnd().split("\r\n");
    const amount = block.columns.length - 1;
    expect(lines[0].split(",")[amount]).toBe(`${label} (${unit})`);
    expect(lines.slice(1).map(line => line.split(",")[amount])).toEqual(
      cells.map(n => typeof n === "number" && n < 0 ? `'${n}` : String(n)));
    if (notes) {
      expect(lines[0]).toBe(`${label} (${unit}),${label} note`);
      expect(lines.slice(1)).toEqual(cells.map((cell, i) => `${cell},${csvCell(notes[i])}`));
    } else {
      expect(lines.every(line => line.split(",").length === block.columns.length)).toBe(true);
    }
    if (name === "filtered") expect(lines[3]).toBe("east,0");
  });

  it.each(["sum", "count", "avg", "min", "max"] as const)(`${name}: %s covers every matching row`, op => {
    pinLocale("en-US");
    const [table] = readBlocks([op === "sum" ? block : { ...block, aggregates: [{ column: target, op }] }]);
    if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
    const view = render(<StructuredTable {...table} />);
    const check = (expected: typeof all, indices: number[], query = "") => {
      const footer = view.container.querySelector("tfoot")?.textContent ?? "";
      expect(footer).toContain(query ? `Filter “${query}”` : "All rows");
      const value = expected[op];
      if (expected.status !== "total") {
        expect(footer).toContain(expected.status === "subtotal" ? "Subtotal" : "Withheld");
        expect(footer).not.toContain("Total");
        expect(footer).toContain(`${expected.count} of ${indices.length}`);
        expect(footer).toContain(`${expected.omitted} omitted`);
        for (const reason of ["null", "unreadable", "missing", "conflict"]) {
          const count = indices.filter(i => cells[i] === reason).length;
          if (count) expect(footer).toContain(`${count} ${reason}`);
        }
        if (!indices.length) expect(footer).toContain("no matches");
      } else if (op === "sum") expect(footer).toContain("Total");
      if (value === null) expect(footer).not.toContain(": ");
      else expect(footer).toContain(`: ${money(value, op === "count" ? "" : unit)} `);
      if (value === null || op === "count") expect(footer).not.toContain(unit);
    };
    const every = cells.map((_, i) => i);
    check(all, every);
    for (const { query, indices, expected } of filters) {
      fireEvent.change(view.getByRole("searchbox"), { target: { value: query } });
      expect(table.rows.flatMap((row, i) => rowMatches(row, table.columns, query) ? [i] : [])).toEqual(indices);
      check(expected, indices, query);
      fireEvent.change(view.getByRole("searchbox"), { target: { value: "" } });
      check(all, every);
    }
  });
}

it.each([
  ["Amount paid ", "$1,200", "1200", "Total: $3,000"],
  ["Amount paid", "missing", "missing", "Subtotal: $1,800"],
])("matches the exact declared label for key %j", async (key, first, csv, result) => {
  pinLocale("en-US");
  const { block } = corpus[0];
  const [table] = readBlocks([{ ...block, columns: [{ ...block.columns[0], label: "Amount paid " }],
    rows: [{ [key]: 1200 }, { spend: 1800 }] }]);
  if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
  const view = render(<StructuredTable {...table} />);
  expect([...view.container.querySelectorAll("tbody td")].map(td => td.textContent)).toEqual([first, "$1,800"]);
  expect(view.container.querySelector("tfoot")?.textContent).toContain(result);
  expect((await tableCsvBlob(table).text()).trim()).toBe(`Amount paid ($)\r\n${csv}\r\n1800`);
});

it.each([
  { cells: [], gap: "unreadable" },
  { cells: null, gap: "unreadable" },
  { cells: {}, gap: "missing" },
])("keeps the flat shop name with cells=$cells", async ({ cells, gap }) => {
  pinLocale("en-US");
  const filtered = corpus.find(c => c.name === "filtered")!.block;
  const [table] = readBlocks([{ ...filtered, rows: [{ cells, shop: "East" }, { shop: "West", spend: 1800 }] }]);
  if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
  const view = render(<StructuredTable {...table} />);
  expect([...view.container.querySelectorAll("tbody td")].map(td => td.textContent))
    .toEqual(["East", gap, "West", "$1,800"]);
  expect(view.container.querySelector("tfoot")?.textContent)
    .toContain(`Subtotal: $1,800 (All rows; 1 of 2, 1 omitted (1 ${gap}))`);
  expect((await tableCsvBlob(table).text()).trim()).toBe(`Shop,Spend ($)\r\nEast,${gap}\r\nWest,1800`);
});

it("keeps shop names when a count has no readable amounts", async () => {
  const [table] = readBlocks([{ type: "table", columns: [{ id: "shop", label: "Shop", kind: "text" }],
    rows: [{ cells: { shop: { text: "East" } } }, { shop: "West" }], aggregates: [{ column: "shop", op: "count" }] }]);
  if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
  const view = render(<StructuredTable {...table} />);
  expect([...view.container.querySelectorAll("tbody td")].map(td => td.textContent)).toEqual(["East", "West"]);
  expect(view.container.querySelector("tfoot")?.textContent).toContain("Withheld · Count: 0 (All rows; 0 of 2, 2 omitted (2 unreadable)");
  expect((await tableCsvBlob(table).text()).trim()).toBe("Shop\r\nEast\r\nWest");
});

it("prefers nonblank text and keeps scalar fallbacks in cells and source labels", async () => {
  const [table] = readBlocks([{ type: "table", columns: [{ id: "tag", label: "Tag" },
    { id: "sources", label: "Sources", kind: "sources" }], rows: [
    { tag: false, sources: [0] },
    { tag: { text: " ", value: 0 }, sources: [{ label: false }] },
    { tag: { label: true }, sources: [{ label: 12, name: "  Log  " }] },
    { tag: { text: 0, number: "  original  " }, sources: [{ title: 42 }] },
  ] }]);
  if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
  expect((await tableCsvBlob(table).text())).toBe("Tag,Sources\r\nNo,0\r\n0,No\r\nYes,  Log  \r\n  original  ,42\r\n");
});

it("reads each source once, including separate nested sources", async () => {
  const { block } = corpus[0];
  const sources = [{ label: "POS" }];
  const [table] = readBlocks([{ ...block, columns: [...block.columns, { id: "sources", label: "Sources", kind: "sources" }],
    rows: [{ cells: { spend: 1200 }, sources }, { cells: { spend: 1800, sources: [{ label: "Bank" }] }, sources }] }]);
  if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
  expect(table.rows.map(row => row.sources)).toEqual([sources, [...sources, { label: "Bank" }]]);
  expect((await tableCsvBlob(table).text()).trim()).toBe('Spend ($),Sources\r\n1200,POS\r\n1800,"POS, Bank"');
});

it("never substitutes a column by position or guesses between normalized ids", () => {
  const { block } = corpus[0];
  const invalid = { ...block, aggregates: [{ column: "ghost", op: "sum" }] };
  expect(readBlocksNoted([invalid]).dropped.some(d => d.why.includes("unknown column"))).toBe(true);
  for (const id of ["", " SPEND "]) {
    expect(readBlocks([{ ...block, columns: [...block.columns, { id }] }])).toEqual([]);
  }
});

it("checks bounds before rounding and cancels decimal adjustments", () => {
  const { block } = corpus[0];
  const rows = ["0.1", "0.2", "-0.3", "9007199254740991.1"].map(spend => ({ spend }));
  const [table] = readBlocks([{ ...block, rows }]);
  if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
  const view = render(<StructuredTable {...table} />);
  expect(view.container.querySelector("tfoot")?.textContent).toContain("Subtotal: $0 (All rows; 3 of 4");
});

it("names custom statistics and includes matches beyond the first page", () => {
  const { block } = corpus[0];
  const [table] = readBlocks([{ ...block, filterable: true, rows: Array(11).fill({ spend: 2 }),
    aggregates: [{ column: "spend", op: "sum", label: "Paid" }, { column: "spend", op: "avg" }] }]);
  if (table?.type !== "table" || !("structured" in table)) throw Error("lost table");
  const view = render(<StructuredTable {...table} />);
  fireEvent.change(view.getByRole("searchbox"), { target: { value: "2" } });
  expect(view.container.querySelector("tfoot")?.textContent).toContain("Paid · Total: $22");
  expect(view.container.querySelector("tfoot")?.textContent).toContain("Average: $2");
});

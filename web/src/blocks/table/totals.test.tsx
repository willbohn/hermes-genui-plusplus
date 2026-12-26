// Hand-checked amounts, every scope, the visible footer and actual file bytes.
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import corpus from "../../../../tests/fixtures/table.corpus.json";
import { readBlocks, readBlocksNoted } from "../../core/readBlocks";
import { jsonFile, tableCsvBlob } from "../../lib/export";
import { pinLocale } from "../../lib/locale.testing";
import { StructuredTable } from "./StructuredTable";
import { rowMatches } from "./pick";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function money(n: number | string, unit: string) {
  return typeof n === "string" ? n : `${n < 0 ? "-" : ""}${unit}${Math.abs(n).toLocaleString("en-US")}`;
}

for (const { name, block, cells, all, filters = [] } of corpus) {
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
    expect(lines[0].split(",").at(-1)).toBe(`${label} (${unit})`);
    expect(lines.slice(1).map(line => line.split(",").at(-1))).toEqual(
      cells.map(n => typeof n === "number" && n < 0 ? `'${n}` : String(n)));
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

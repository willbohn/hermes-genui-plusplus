// A bad date must leave the entire legacy schedule visible, not shorten a task.
import { expect, test } from "vitest";
import cases from "../../../tests/fixtures/gantt.json";
import { readBlocksNoted } from "../core/readBlocks";

const blocks = cases.ganttText.map(text => ({ type: "text", text }));
const pp_graph = cases.gantt;

test("a complete calendar retains the exact source", () => {
  expect(readBlocksNoted({ blocks, pp_graph }).graph).toEqual(pp_graph);
});

test("invalid schedules keep every text line", () => {
  for (const change of [...cases.invalid, { items: [...pp_graph.items, pp_graph.items[0]] }, { items: [null] }]) {
    expect(readBlocksNoted({ blocks, pp_graph: { ...pp_graph, ...change } })).toEqual({ blocks, dropped: [] });
  }
});

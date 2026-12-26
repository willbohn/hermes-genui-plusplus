import { expect, test } from "vitest";
import cases from "../../../tests/fixtures/graphs.json";
import { readBlocksNoted } from "../core/readBlocks";

const blocks = cases.impactText.map(text => ({ type: "text", text }));
const board = { blocks, pp_graph: cases.impact };

test("only a whole dependency source can enhance the legacy projection", () => {
  expect(readBlocksNoted(board)).toMatchObject({ graph: cases.impact, blocks });
  for (const pp_graph of [cases.malformed, cases.unknown, cases.series, null,
    { ...cases.impact, failed: "Build" }, { ...cases.impact, nodes: [...cases.impact.nodes, cases.impact.nodes[0]] },
    { ...cases.impact, edges: [...cases.impact.edges, cases.impact.edges[0]] },
    { ...cases.impact, edges: [["b", "absent"]] }, { ...cases.impact, nodes: [null] },
  ]) {
    expect(readBlocksNoted({ blocks, pp_graph })).toEqual({ blocks, dropped: [] });
  }
  expect(readBlocksNoted({ blocks, stored: board })).toEqual({ blocks, dropped: [] });
});

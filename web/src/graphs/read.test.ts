import { expect, test } from "vitest";
import cases from "../../../tests/fixtures/graphs.json";
import { readBlocksNoted } from "../core/readBlocks";

test("a sequence keeps tied events in trace order or falls back as a whole", () => {
  const blocks = cases.sequenceText.map(text => ({ type: "text", text }));
  const { actors, events } = cases.sequence;
  expect(readBlocksNoted({ blocks, pp_graph: cases.sequence }).graph).toEqual(cases.sequence);
  for (const pp_graph of [cases.invalidSequence, { ...cases.sequence, actors: [...actors, actors[0]] },
    ...[{ id: "start" }, { at: events[0].at }, { at: "2028-02-29T24:00:00Z" }, { at: "2028-02-31T00:00:00Z" },
      { receiver: "absent" }, { ref: "start" }, { ref: "again" }, { ref: "late" }, { type: "call" }, { ref: null },
    ].map(change => ({ ...cases.sequence, events: events.map((e, i) => i === 2 ? { ...e, ...change } : e) })),
  ]) expect(readBlocksNoted({ blocks, pp_graph })).toEqual({ blocks, dropped: [] });
});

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

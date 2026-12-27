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

test("incompatible panels fall back together, never to a partial comparison", () => {
  const blocks = cases.multiplesText.map(text => ({ type: "text", text }));
  const source = cases.multiples;
  const [web, api] = source.panels;
  expect(readBlocksNoted({ blocks, pp_graph: source }).graph).toEqual(source);
  for (const pp_graph of [cases.mixedUnits, { ...source, comparable: 1 }, { ...source, finding: "web wins" },
    { ...source, schedule: ["a", "a", "b", "c"] }, { ...source, panels: [web, web] },
    { ...source, panels: [web, { ...api, scale: 1 }] },
    ...[[1], [0, false, 1, 2], [0, 1, 2, Infinity], [0, 1, 2, 2 ** 53]].map(values =>
      ({ ...source, panels: [web, { ...api, values }] })),
  ]) expect(readBlocksNoted({ blocks, pp_graph })).toEqual({ blocks, dropped: [] });
});

const blocks = cases.impactText.map(text => ({ type: "text", text }));
const board = { blocks, pp_graph: cases.impact };

test("keep both return conditions or show the original text without a partial diagram", () => {
  const blocks = cases.orderText.map(text => ({ type: "text", text }));
  const order = cases.order;
  expect(readBlocksNoted({ blocks, pp_graph: order })).toMatchObject({ graph: order, blocks });
  for (const pp_graph of [cases.terminalExit, { ...order, initial: "Review" }, { ...order, terminals: ["sent"] },
    { ...order, terminals: ["void", "sent", "sent"] }, { ...order, nodes: [...order.nodes, order.nodes[0]] },
    ...[null, order.transitions[0], ["check", "ready", " "], ["ready", "missing", "Edited"], ["check", "ready"]]
      .map(edge => ({ ...order, transitions: [...order.transitions, edge] })),
  ]) expect(readBlocksNoted({ blocks, pp_graph })).toEqual({ blocks, dropped: [] });
});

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

test("a Sankey keeps every measured flow or falls back as a whole", () => {
  const blocks = cases.sankeyText.map(text => ({ type: "text", text }));
  const source = cases.sankey;
  const { stages, flows } = source;
  expect(readBlocksNoted({ blocks, pp_graph: source }).graph).toEqual(source);
  for (const pp_graph of [cases.invalidSankey, { ...source, unit: "" }, { ...source, stages: [...stages, []] },
    { ...source, stages: [...stages, ...stages] }, { ...source, flows: [...flows, flows[0]] },
    ...[{ target: "wash" }, { target: "unknown" }, { unit: "mL" }, { source: [] },
      ...[true, null, -1, .5, "1", Number.MAX_SAFE_INTEGER, Infinity].map(value => ({ value })),
    ].map(change => ({ ...source, flows: [{ ...flows[0], ...change }, ...flows.slice(1)] })),
  ]) expect(readBlocksNoted({ blocks, pp_graph })).toEqual({ blocks, dropped: [] });
});

// Reject the entire enhancement rather than silently dropping a gap or one end of a band.
import { expect, test } from "vitest";
import cases from "../../../tests/fixtures/uncertainty.json";
import { readBlocksNoted } from "../core/readBlocks";

const blocks = cases.fallback.map(text => ({ type: "text", text }));
const { valid } = cases;

test("uncertainty preserves zero, equal endpoints, missing observations and unbounded readings", () => {
  expect(readBlocksNoted({ blocks, pp_graph: valid })).toMatchObject({ graph: valid, blocks });
  const point = valid.points[0];
  for (const pp_graph of [cases.inverted, { ...valid, bounds: " " }, { ...valid, unit: "" },
    { ...valid, points: [point, point] }, { ...valid, points: [] },
    ...[{ lower: true }, { lower: null }, { upper: undefined }, { value: null }, { value: 4 },
      { upper: Infinity }, { lower: NaN }, { upper: 2 ** 53 }, { unit: "K" },
      { at: "2027-02-29T01:00:00Z" }, { at: "2028-02-29T24:00:00Z" },
    ].map(change => ({ ...valid, points: [{ ...point, ...change }] })),
  ]) expect(readBlocksNoted({ blocks, pp_graph })).toEqual({ blocks, dropped: [] });
});

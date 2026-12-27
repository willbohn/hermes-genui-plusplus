// A rejected sample must not silently change the group's count or shape.
import { expect, test } from "vitest";
import cases from "../../../tests/fixtures/graphs.json";
import { profile } from "./Violin";
import { readBlocksNoted } from "../core/readBlocks";

test("density needs ten samples and five distinct readings, even at extreme scales", () => {
  expect(profile([]).mode).toBe("No samples");
  expect(profile([0]).mode).toContain("small sample");
  expect(profile(Array(24).fill(-2)).mode).toContain("constant");
  expect(profile([0,1,2,3,4,5,6,7,8]).mode).toContain("small sample");
  expect(profile([0,1,2,3,0,1,2,3,0,1]).mode).toContain("few distinct");
  for (const step of [Number.MIN_VALUE, 1, 1e15]) {
    const values = [0,1,2,3,4,0,1,2,3,4].map(n => n * step);
    const { heights } = profile(values);
    expect(heights).toHaveLength(101);
    expect(Math.max(...heights)).toBe(1);
    // Bandwidth = range / 10. At the endpoint, neighbors are 2.5 bandwidths apart.
    const near = Math.exp(-(2.5 ** 2) / 2), far = Math.exp(-12.5);
    expect(heights[0]).toBeCloseTo((1 + near + far) / (1 + 2 * near + 2 * far), 10);
    expect(heights[0]).toBeCloseTo(heights[100], 12);
  }
});

test("violin groups survive intact or the full text takes over", () => {
  const blocks = cases.violinText.map(text => ({ type: "text", text }));
  const { violin } = cases;
  const group = violin.groups[0];
  expect(readBlocksNoted({ blocks, pp_graph: violin }).graph).toEqual(violin);
  for (const pp_graph of [cases.invalidViolin, { ...violin, groups: [] }, { ...violin, unit: "two units" },
    { ...violin, groups: [group, group] }, { ...violin, groups: [{ ...group, count: 12 }] },
    ...[null, "12", [false], ["0"], [NaN], [Infinity], [2 ** 53], Array(25).fill(1)].map(values =>
      ({ ...violin, groups: [{ ...group, values }] })),
  ]) expect(readBlocksNoted({ blocks, pp_graph })).toEqual({ blocks, dropped: [] });
});

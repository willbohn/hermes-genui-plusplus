// Shared horizontal scale. Stack nearby points vertically without changing their values.
import type { Violin } from "./read";

type Profile = { mode: string; heights: number[] };

export function profile(values: number[]): Profile {
  const distinct = new Set(values).size;
  if (!values.length) return { mode: "No samples", heights: [] };
  if (distinct === 1 && values.length > 1) return { mode: "Raw points only (constant)", heights: [] };
  if (values.length < 10) return { mode: "Raw points only (small sample)", heights: [] };
  if (distinct < 5) return { mode: "Raw points only (few distinct values)", heights: [] };

  // Work in fractions of the observed range so even a subnormal bandwidth stays usable.
  const low = Math.min(...values), span = Math.max(...values) - low;
  const positions = values.map(v => (v - low) / span);
  const density = Array.from({ length: 101 }, (_, i) => positions.reduce((sum, x) => {
    const z = (i / 100 - x) / 0.1;
    return sum + Math.exp(-0.5 * z * z);
  }, 0));
  const peak = Math.max(...density);
  return { mode: "Gaussian density and raw points", heights: density.map(d => d / peak) };
}

function Marks({ xs, heights }: { xs: number[]; heights: number[] }) {
  const left = Math.min(...xs), right = Math.max(...xs);
  const side = (sign: number) => heights.map((h, i) => `${left + (right - left) * i / 100},${50 + sign * h * 46}`);
  const points = [...side(-1), ...side(1).reverse()].join(" ");
  // Give close or identical observations separate lanes, keeping source order in the DOM.
  const lanes: number[][] = [];
  const rows = xs.map(x => {
    const free = lanes.findIndex(lane => lane.every(other => Math.abs(other - x) >= 4));
    if (free < 0) return lanes.push([x]) - 1;
    lanes[free].push(x);
    return free;
  });
  const height = Math.max(24, lanes.length * 9);
  return <>
    {heights.length > 0 && <svg width="100%" height={72} viewBox="0 0 100 100" preserveAspectRatio="none"
      aria-hidden="true">
      <polygon points={points} fill="currentColor" fillOpacity="0.12" stroke="currentColor"
        strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>}
    <svg width="100%" height={height} aria-hidden="true">
      {xs.map((x, i) => <circle key={i} cx={`${x}%`} cy={height / 2 + (rows[i] - (lanes.length - 1) / 2) * 9}
        r="3" fill="currentColor" />)}
    </svg>
  </>;
}

export function ViolinDiagram({ graph: { groups, unit } }: { graph: Violin }) {
  const all = groups.flatMap(g => g.values);
  const low = Math.min(...all), high = Math.max(...all);
  const x = (v: number) => low === high ? 50 : 100 * ((v - low) / (high - low));
  return <div className="hb-violin" dir="ltr">
    {all.length > 0 && <div>Dots show samples. Curve height shows density relative to each group's peak, not count.</div>}
    {groups.map(({ label, values }) => {
      const { mode, heights } = profile(values);
      return <section key={label}>
        <strong>Group: {label} (n={values.length}, {unit}): {mode}</strong>
        {values.length > 0 && <>
          <Marks xs={values.map(x)} heights={heights} />
          <div className="hb-violin-scale">{low === high ? <span>{low} {unit}</span> :
            <><span>{low} {unit}</span><span>{high} {unit}</span></>}</div>
        </>}
      </section>;
    })}
  </div>;
}

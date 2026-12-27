// Discrete bands: a row describes one instant, never the time between two observations.
import type { Uncertainty } from "./read";

export function UncertaintyDiagram({ graph }: { graph: Uncertainty }) {
  const { points, bounds, unit } = graph;
  const values = points.flatMap(p => p.value === null ? [] : [p.lower ?? p.value, p.upper ?? p.value]);
  const min = Math.min(...values), max = Math.max(...values);
  const percent = (v: number) => min === max ? 50 : (v - min) / (max - min) * 100;
  return (
    <div className="hb-uncertainty" role="group" aria-label="Uncertainty bands">
      <strong>Bounds ({unit}): {bounds}</strong>
      {values.length > 0 && <div>Dot: estimate. Band: lower to upper. {min === max
        ? `All reported values: ${min} ${unit}` : `Shared scale: ${min} to ${max} ${unit}`}</div>}
      {points.map(({ at, value, lower, upper }) => {
        const estimate = value === null ? "missing" : `${value} ${unit}`;
        const range = lower === null ? `bounds missing (${unit})` : `lower ${lower} ${unit}, upper ${upper} ${unit}`;
        return (
          <div className="hb-observation" key={at}>
            {`${at}: estimate ${estimate}, ${range}`}
            <div className="hb-band-track" aria-hidden="true">
              {lower !== null && <span className="hb-band" style={{
                left: `${percent(lower)}%`, width: `${percent(upper) - percent(lower)}%`,
              }} />}
              {value !== null && <span className="hb-estimate" style={{ left: `${percent(value)}%` }} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}

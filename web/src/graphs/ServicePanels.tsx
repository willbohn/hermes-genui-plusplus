// Equal ordinal slots and one linear range for the whole board. Text carries every point and gap.
import type { SmallMultiples } from "./read";

export function ServicePanels({ graph: { panels, schedule } }: { graph: SmallMultiples }) {
  const readings = panels.flatMap(panel => panel.values).filter(v => v !== null);
  const low = Math.min(0, ...readings);
  const high = Math.max(0, ...readings);
  const x = (index: number) => `${100 * (index + .5) / schedule.length}%`;
  const y = (value: number) => high === low ? "50%" : `${100 * ((high - value) / (high - low))}%`;

  return (
    <div dir="ltr" className="hb-multiples">
      {panels.map(({ service, values, unit }) => {
        const n = values.filter(v => v !== null).length;
        return (
          <section className="hb-multiple" key={service} aria-label={service}>
            <strong>{service} · {n}/{values.length} readings{n < values.length && " · Warning: missing readings"}</strong>
            <div className="hb-range">{readings.length ? `${low} to ${high} ${unit}` : `No readings (${unit})`}</div>
            <svg aria-hidden="true" fill="currentColor">
              {values.map((value, i) => {
                const previous = values[i - 1];
                return (
                  <g key={schedule[i]}>
                    {value !== null && i > 0 && previous !== null &&
                      <line x1={x(i - 1)} y1={y(previous)} x2={x(i)} y2={y(value)} stroke="currentColor" strokeWidth="2" />}
                    {value !== null && <circle cx={x(i)} cy={y(value)} r="4" />}
                    {(schedule.length <= 6 || i === 0 || i === schedule.length - 1) && (
                      <text x={x(i)} y="100%" dy="1.4em" textAnchor="middle">{i + 1}</text>
                    )}
                  </g>
                );
              })}
            </svg>
            <ol>
              {values.map((value, i) => (
                <li key={schedule[i]}>{schedule[i]}: {value === null ? "missing" : `${value} ${unit}`}</li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

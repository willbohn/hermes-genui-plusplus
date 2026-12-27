// Each stage shares a row of ID labels between incoming and outgoing ribbons.
// Both widths use the same scale even when the meters disagree.
import { Fragment } from "react";
import type { Sankey } from "./read";

export function SankeyDiagram({ graph: { stages, flows, unit } }: { graph: Sankey }) {
  const rows = stages.map(stage => stage.map(({ id }, index) => {
    const incoming = flows.filter(f => f.target === id).reduce((n, f) => n + f.value, 0);
    const outgoing = flows.filter(f => f.source === id).reduce((n, f) => n + f.value, 0);
    return { id, incoming, outgoing, center: (index + .5) * 100 / stage.length, count: stage.length };
  }));
  // Reserve a tenth of each cell for separation. Never inflate a small or zero reading.
  const scale = 90 / Math.max(1, ...rows.flat().map(n => n.count * Math.max(n.incoming, n.outgoing)));
  return (
    <div className="hb-sankey" dir="ltr" role="group" aria-label="Sankey diagram">
      <div>Flow runs top to bottom ↓. Wider bands carry more ({unit}). Exact amounts and gaps follow.</div>
      {rows.map((row, i) => {
        const next = rows[i + 1];
        const ribbons = [];
        if (next) {
          // Stack by the opposite endpoint, not by input order, so branches do not cross at a split or join.
          const ends = next.map(n => n.center - n.incoming * scale / 2);
          for (const node of row) {
            let x = node.center - node.outgoing * scale / 2;
            for (const [j, target] of next.entries()) {
              const flow = flows.find(f => f.source === node.id && f.target === target.id);
              if (!flow?.value) continue;
              const width = flow.value * scale, y = ends[j];
              ribbons.push(
                <path key={`${node.id}:${target.id}`} fill="var(--hb-accent-ink)" opacity={.55 + .35 * (j % 2)}
                  d={`M${x} 0 h${width} C${x + width} 50 ${y + width} 50 ${y + width} 100 h${-width} C${y} 50 ${x} 50 ${x} 0Z`}>
                  <title>{`${node.id} to ${target.id}: ${flow.value} ${unit}`}</title>
                </path>,
              );
              x += width;
              ends[j] += width;
            }
          }
        }
        return (
          <Fragment key={row[0].id}>
            <div className="hb-sankey-stage">{row.map(n => <strong key={n.id}>{n.id}</strong>)}</div>
            {next && <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">{ribbons}</svg>}
          </Fragment>
        );
      })}
    </div>
  );
}

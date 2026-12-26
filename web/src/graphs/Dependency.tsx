// One branch per prerequisite. A shared dependent appears on every incoming edge,
// but has just one row of its own. Never expand a cycle into a tree.
import type { Dependency } from "./read";

function reachable(id: string, edges: Dependency["edges"]) {
  const seen = new Set<string>();
  const pending = [id];
  while (pending.length) {
    const job = pending.pop();
    for (const [from, to] of edges) {
      if (from === job && !seen.has(to)) {
        seen.add(to);
        pending.push(to);
      }
    }
  }
  return seen;
}

export function DependencyDiagram({ graph }: { graph: Dependency }) {
  const { nodes, edges, failed } = graph;
  const names = new Map(nodes.map(({ id, label }) => [id, `${label} (${id})`]));
  const affected = failed && reachable(failed, edges);
  return (
    <div className="hb-dependency" dir="ltr">
      <strong>Job dependencies</strong>
      <div>Arrows point from each prerequisite to the jobs that need it.</div>
      {nodes.map(({ id }) => {
        const cycle = reachable(id, edges).has(id);
        const status = !affected ? "" : id === failed ? "Failed" :
          affected.has(id) ? "Downstream" : `No path from ${failed}`;
        const next = edges.filter(([from]) => from === id);
        return (
          <div key={id} className="hb-branch">
            <div className="hb-job" data-failed={id === failed}>
              <strong>{names.get(id)}</strong>
              <div>{[status, cycle && "Cycle"].filter(Boolean).join(" · ")}</div>
            </div>
            <div className="hb-branches">
              {next.map(([, to]) => (
                <div key={to} className="hb-dependent">
                  <svg viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M0 8 H22 M15 1 L22 8 L15 15" />
                  </svg>
                  <span>{names.get(to)}</span>
                </div>
              ))}
              {!next.length && "No dependents"}
            </div>
          </div>
        );
      })}
    </div>
  );
}

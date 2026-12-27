// Group by origin, not destination. Several conditions can lead back to the same state.
import type { StateGraph } from "./read";

export function StateDiagram({ graph }: { graph: StateGraph }) {
  const { nodes, initial, terminals, transitions } = graph;
  const names = new Map(nodes.map(({ id, label }) => [id, `${label} (${id})`]));
  return (
    <div className="hb-state-diagram" dir="ltr">
      <strong>State transitions</strong>
      <div>Follow the matching condition to the next state. Terminal states have no exits.</div>
      {nodes.map(({ id }) => {
        const terminal = terminals.includes(id);
        return (
          <section key={id} data-terminal={terminal}>
            <h4>{names.get(id)}{initial === id && " · Initial"}{terminal && " · Terminal"}</h4>
            {!terminal && <ul role="list">
              {transitions.filter(([from]) => from === id).map(([, to, condition]) => (
                <li key={`${to}:${condition}`}>
                  <span>{condition}</span>
                  <svg viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M0 8 H22 M15 1 L22 8 L15 15" />
                  </svg>
                  <b>{id === to ? "Stay in" : "Go to"} {names.get(to)}</b>
                </li>
              ))}
            </ul>}
          </section>
        );
      })}
    </div>
  );
}

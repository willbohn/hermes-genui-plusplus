// One row per trace event, not per timestamp. A later attempt can reply first.
import type { Sequence } from "./read";

export function SequenceDiagram({ graph: { actors, events } }: { graph: Sequence }) {
  const center = (index: number) => `${(index + .5) * 100 / actors.length}%`;
  const lane = (id: string) => actors.findIndex(actor => actor.id === id);
  return (
    <div className="hb-sequence" dir="ltr">
      <div className="hb-actors">
        {actors.map(actor => <strong key={actor.id}>{actor.label} ({actor.id})</strong>)}
      </div>
      <ol aria-label="Events in trace order" role="list">
        {events.map((event, index) => {
          const { id, at, sender, receiver, label } = event;
          const from = lane(sender), to = lane(receiver);
          const relation = event.type === "call" ? "call" :
            event.type === "retry" ? `retry of ${event.ref}` : `response to ${event.ref}`;
          return (
            <li key={id}>
              <span>{`Event ${index + 1} (${id}) ${at}: ${sender} to ${receiver}, ${relation}: ${label}`}</span>
              <svg width="100%" height="24" aria-hidden="true">
                {actors.map((actor, i) => (
                  <rect key={actor.id} x={center(i)} width="1" height="24" fill="currentColor" opacity=".45" />
                ))}
                <line x1={center(from)} x2={center(to)} y1="12" y2="12" stroke="currentColor" strokeWidth="2"
                  strokeDasharray={event.type === "response" ? "5 3" : undefined} />
                <circle cx={center(from)} cy="12" r="3" fill="currentColor" />
                <svg x={center(to)} overflow="visible">
                  <path d={from < to ? "M0 12L-9 6V18Z" : "M0 12L9 6V18Z"} fill="currentColor" />
                </svg>
              </svg>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

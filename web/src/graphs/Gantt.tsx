// Use UTC only as a ruler for date labels. A spring-forward Sunday still fills one day.
import type { Gantt } from "./read";

export function GanttDiagram({ graph }: { graph: Gantt }) {
  const { items, zone } = graph;
  const boundaries = items.flatMap(item => "at" in item ? [item.at] : [item.start, item.end]).sort();
  const first = boundaries[0], last = boundaries[boundaries.length - 1];
  const span = Date.parse(last) - Date.parse(first);
  const position = (date: string) => `${100 * (Date.parse(date) - Date.parse(first)) / span}%`;
  return (
    <div className="hb-gantt" dir="ltr">
      <strong>Schedule · {zone}</strong>
      <div>All days count. Start included, end excluded. Diamonds mark milestones.</div>
      <div className="hb-gantt-axis"><span>{first}</span><span>{last}</span></div>
      {items.map(item => {
        const others = "at" in item ? [] : items.filter(other => "start" in other && other.id !== item.id &&
          other.start < item.end && item.start < other.end);
        return (
          <div className="hb-gantt-row" key={item.id}>
            <strong>{item.label} ({item.id})</strong>
            <div>{"at" in item ? `Milestone · ${item.at}` : `${item.start} to ${item.end}`}</div>
            <div className="hb-gantt-track" aria-hidden="true">
              {"at" in item ? <span className="hb-gantt-milestone" style={{ left: position(item.at) }} /> :
                <span style={{ left: position(item.start), right: `calc(100% - ${position(item.end)})` }} />}
            </div>
            {"start" in item && <div>{others.length ? `Overlaps: ${others.map(t => t.id).join(", ")}` : "No overlaps"}</div>}
          </div>
        );
      })}
    </div>
  );
}

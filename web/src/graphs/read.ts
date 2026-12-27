// The board routes verify the source binding. Reject a broken graph as a whole:
// dropping one bad edge from [["b", "t"], ["t", "b"]] could hide a cycle.
type Header = { schema: 2; finding: string; caveat: string; source: string };
type Node = { id: string; label: string };
export type Dependency = Header & {
  kind: "dependency"; failed?: string; nodes: Node[]; edges: [string, string][];
};
type Message = Node & { at: string; sender: string; receiver: string } & (
  { type: "call" } | { type: "retry" | "response"; ref: string }
);
export type Sequence = Header & { kind: "sequence"; actors: Node[]; events: Message[] };
export type StateGraph = Header & {
  kind: "state"; nodes: Node[]; initial: string; terminals: string[]; transitions: [string, string, string][];
};
export type Gantt = Header & {
  kind: "gantt"; calendar: "all-days"; zone: string;
  items: (Node & ({ start: string; end: string } | { at: string }))[];
};
export type SmallMultiples = {
  schema: 2; kind: "small_multiples"; metric: string; comparable: boolean; caveat: string; source: string;
  schedule: string[]; panels: { service: string; unit: string; values: (number | null)[] }[];
};
export type Violin = Header & {
  kind: "violin"; unit: string; groups: { label: string; values: number[] }[];
};
type Estimate = { at: string } & (
  | { value: number; lower: number; upper: number }
  | { value: number | null; lower: null; upper: null }
);
export type Uncertainty = Header & {
  kind: "uncertainty";
  unit: string; bounds: string; points: Estimate[];
};
export type Sankey = Header & {
  kind: "sankey"; unit: string; stages: Node[][];
  flows: { source: string; target: string; value: number }[];
};
export type Graph = Dependency | Sequence | SmallMultiples | Uncertainty | Gantt | StateGraph | Violin | Sankey;

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function words(value: unknown): value is string {
  return typeof value === "string" && !!value.trim() && value.length <= 600;
}

function identifier(id: unknown): id is string {
  return typeof id === "string" && /^[A-Za-z][A-Za-z0-9-]{0,39}$/.test(id);
}

function nodeIds(nodes: unknown[]): Set<string> | undefined {
  const ids = new Set<string>();
  for (const node of nodes) {
    if (!record(node) || !identifier(node.id) || ids.has(node.id) || !words(node.label)) return;
    ids.add(node.id);
  }
  return ids;
}

function state(value: Record<string, unknown>): value is StateGraph {
  const { nodes, initial, terminals, transitions } = value;
  if (!Array.isArray(nodes) || !nodes.length || !Array.isArray(transitions) || !transitions.length ||
      nodes.length + transitions.length > 37 || !Array.isArray(terminals)) return false;
  const ids = nodeIds(nodes);
  if (!ids || typeof initial !== "string" || !ids.has(initial) || terminals.length > ids.size) return false;
  const sinks = new Set(ids);
  const seen = new Set<string>();
  for (const edge of transitions) {
    if (!Array.isArray(edge) || edge.length !== 3 || !ids.has(edge[0]) || !ids.has(edge[1]) || !words(edge[2]))
      return false;
    const key = edge.join(":"); // Only the last field (condition) can contain a colon.
    if (seen.has(key)) return false;
    seen.add(key);
    sinks.delete(edge[0]);
  }
  return terminals.every(id => sinks.delete(id)) && !sinks.size;
}

// Match whole UTC seconds exactly. Date.parse alone normalizes invalid dates and 24:00.
function instant(at: unknown): at is string {
  if (typeof at !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(at) || at.startsWith("0000")) return false;
  const time = Date.parse(at);
  return Number.isFinite(time) && new Date(time).toISOString() === at.slice(0, -1) + ".000Z";
}

function sequence(value: Record<string, unknown>): value is Sequence {
  const { actors, events } = value;
  if (!Array.isArray(actors) || actors.length < 2 || actors.length > 8 || !Array.isArray(events) ||
      !events.length || actors.length + events.length > 37) return false;
  const ids = nodeIds(actors);
  if (!ids) return false;
  const attempts = new Map<string, [string, string]>();
  const seen = new Set<string>();
  let previous = "";
  for (const event of events) {
    if (!record(event)) return false;
    const { id, label, at, sender, receiver, type, ref } = event;
    if (!identifier(id) || seen.has(id) || !words(label) || !instant(at) || at < previous ||
        !identifier(sender) || !identifier(receiver) || !ids.has(sender) || !ids.has(receiver) || sender === receiver)
      return false;
    if (type === "call") {
      if ("ref" in event) return false;
    } else {
      if ((type !== "response" && type !== "retry") || !identifier(ref)) return false;
      const pair = attempts.get(ref);
      if (!pair || (type === "retry" ? pair[0] !== sender || pair[1] !== receiver
                                     : pair[0] !== receiver || pair[1] !== sender)) return false;
    }
    if (type !== "response") attempts.set(id, [sender, receiver]);
    seen.add(id);
    previous = at;
  }
  return true;
}

function dependency(value: Record<string, unknown>): value is Dependency {
  const { nodes, edges, failed } = value;
  if (!Array.isArray(nodes) || !Array.isArray(edges) || !nodes.length || !edges.length ||
      nodes.length + edges.length > 37) return false;
  const ids = nodeIds(nodes);
  if (!ids) return false;
  if (failed !== undefined && (typeof failed !== "string" || !ids.has(failed))) return false;
  const seen = new Set<string>();
  for (const edge of edges) {
    if (!Array.isArray(edge) || edge.length !== 2 || !edge.every(id => ids.has(id))) return false;
    const key = edge.join(":");
    if (seen.has(key)) return false;
    seen.add(key);
  }
  return true;
}

function measurementID(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9.:-]{0,39}$/.test(value);
}

// [0, null, 3] is three scheduled slots. Never filter or slide readings past a gap.
function multiples(raw: Record<string, unknown>): raw is SmallMultiples {
  const { schedule, panels } = raw;
  if (Object.keys(raw).length !== 8 || !words(raw.metric) || typeof raw.comparable !== "boolean" ||
      !Array.isArray(schedule) || schedule.length < 2 || schedule.length > 12 ||
      !schedule.every(measurementID) || new Set(schedule).size !== schedule.length ||
      !Array.isArray(panels) || panels.length < 2 || panels.length > 12) return false;
  const services = new Set<string>();
  for (const panel of panels) {
    if (!record(panel) || Object.keys(panel).length !== 3 || !measurementID(panel.service) || services.has(panel.service) ||
        !measurementID(panel.unit) || panel.unit !== panels[0].unit || !Array.isArray(panel.values) ||
        panel.values.length !== schedule.length || !panel.values.every(v =>
          v === null || (typeof v === "number" && Math.abs(v) <= Number.MAX_SAFE_INTEGER))) return false;
    services.add(panel.service);
  }
  return true;
}

function reading(value: unknown): value is number {
  return typeof value === "number" && Math.abs(value) <= Number.MAX_SAFE_INTEGER;
}

function uncertainty(raw: Record<string, unknown>): raw is Uncertainty {
  const { unit, bounds, points } = raw;
  if (Object.keys(raw).length !== 8 || typeof unit !== "string" || !/^[A-Za-z0-9%°][A-Za-z0-9%°./-]{0,19}$/.test(unit) ||
      !words(bounds) || !Array.isArray(points) || !points.length || points.length > 36) return false;
  let previous = "";
  for (const point of points) {
    if (!record(point) || Object.keys(point).length !== 4) return false;
    const { at, value, lower, upper } = point;
    if (!instant(at) || at <= previous) return false;
    previous = at;
    if (lower === null && upper === null && (value === null || reading(value))) continue;
    if (!reading(lower) || !reading(value) || !reading(upper) || lower > value || value > upper) return false;
  }
  return true;
}

// Round-trip to reject dates that Date.parse silently carries into the next month.
function day(value: unknown): value is string {
  return typeof value === "string" && /^\d{4}-\d\d-\d\d$/.test(value) && !value.startsWith("0000") &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

function gantt(value: Record<string, unknown>): value is Gantt {
  const { zone, calendar, items } = value;
  if (Object.keys(value).length !== 8 || calendar !== "all-days" || typeof zone !== "string" || zone.length > 80 ||
      !/^(UTC|[A-Z][a-z]+(?:\/[A-Za-z0-9_+-]+){1,2})$/.test(zone) ||
      !Array.isArray(items) || !items.length || items.length > 36) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
  } catch {
    return false;
  }
  const ids = new Set<string>();
  const dates: number[] = [];
  for (const item of items) {
    if (!record(item) || !identifier(item.id) ||
        ids.has(item.id) || !words(item.label)) return false;
    ids.add(item.id);
    if ("at" in item) {
      if (Object.keys(item).length !== 3 || !day(item.at)) return false;
      dates.push(Date.parse(item.at));
    } else {
      if (Object.keys(item).length !== 4 || !day(item.start) || !day(item.end) || item.start >= item.end) return false;
      dates.push(Date.parse(item.start), Date.parse(item.end));
    }
  }
  return dates.length > items.length && Math.max(...dates) - Math.min(...dates) <= 92 * 86400000;
}

function violin(value: Record<string, unknown>): value is Violin {
  const { groups, unit } = value;
  if (Object.keys(value).length !== 7 || typeof unit !== "string" || !/^[A-Za-z0-9%°][A-Za-z0-9%°./-]{0,19}$/.test(unit) ||
      !Array.isArray(groups) || !groups.length || groups.length > 8) return false;
  const labels = new Set<string>();
  for (const group of groups) {
    if (!record(group) || Object.keys(group).length !== 2 || !words(group.label) || labels.has(group.label) ||
        !Array.isArray(group.values) || group.values.length > 24) return false;
    labels.add(group.label);
    for (const sample of group.values) {
      if (!reading(sample)) return false;
    }
  }
  return true;
}

// A backward edge or a second unit invalidates the whole accounting, not just that ribbon.
function sankey(raw: Record<string, unknown>): raw is Sankey {
  const { unit, stages, flows } = raw;
  if (Object.keys(raw).length !== 8 || typeof unit !== "string" || !/^[A-Za-z0-9%°][A-Za-z0-9%°./-]{0,19}$/.test(unit) ||
      !Array.isArray(stages) || stages.length < 2 || stages.length > 36 || !Array.isArray(flows) || !flows.length ||
      !stages.every(stage => Array.isArray(stage) && stage.length && stage.length <= 6)) return false;
  const nodes = stages.flat();
  if (nodes.length + flows.length > 36 || !nodeIds(nodes) || nodes.some(n => Object.keys(n).length !== 2)) return false;
  const column = new Map<string, number>();
  for (const [i, stage] of stages.entries()) for (const node of stage) column.set(node.id, i);
  const seen = new Set<string>();
  let sum = 0;
  for (const flow of flows) {
    if (!record(flow) || Object.keys(flow).length !== 3) return false;
    const { source, target, value } = flow;
    if (!identifier(source) || !identifier(target) || typeof value !== "number" || !Number.isSafeInteger(value) ||
        value < 0) return false;
    sum += value;
    if (!Number.isSafeInteger(sum)) return false;
    const start = column.get(source), pair = `${source}:${target}`;
    if (start === undefined || column.get(target) !== start + 1 || seen.has(pair)) return false;
    seen.add(pair);
  }
  return true;
}

export function readGraph(raw: unknown): Graph | undefined {
  if (!record(raw) || raw.schema !== 2 || !words(raw.caveat) || !words(raw.source)) return;
  if (raw.kind === "small_multiples" && multiples(raw)) return raw;
  if (!words(raw.finding)) return;
  if (raw.kind === "state" && state(raw)) return raw;
  if (raw.kind === "violin" && violin(raw)) return raw;
  if (raw.kind === "sankey" && sankey(raw)) return raw;
  if (raw.kind === "sequence" && sequence(raw)) return raw;
  if (raw.kind === "gantt" && gantt(raw)) return raw;
  if (raw.kind === "dependency" && dependency(raw)) return raw;
  if (raw.kind === "uncertainty" && uncertainty(raw)) return raw;
}

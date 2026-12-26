// The board routes verify the source binding. Reject a broken graph as a whole:
// dropping one bad edge from [["b", "t"], ["t", "b"]] could hide a cycle.
export type Dependency = {
  schema: 2; kind: "dependency"; finding: string; caveat: string; source: string;
  failed?: string; nodes: { id: string; label: string }[]; edges: [string, string][];
};
export type Gantt = {
  schema: 2; kind: "gantt"; finding: string; caveat: string; source: string;
  calendar: "all-days"; zone: string;
  items: ({ id: string; label: string } & ({ start: string; end: string } | { at: string }))[];
};
export type Graph = Dependency | Gantt;

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function words(value: unknown): value is string {
  return typeof value === "string" && !!value.trim() && value.length <= 600;
}

function dependency(value: Record<string, unknown>): value is Dependency {
  const { nodes, edges, failed } = value;
  if (!Array.isArray(nodes) || !Array.isArray(edges) || !nodes.length || !edges.length ||
      nodes.length + edges.length > 37) return false;
  const ids = new Set<string>();
  for (const node of nodes) {
    if (!record(node) || typeof node.id !== "string" || !/^[A-Za-z][A-Za-z0-9-]{0,39}$/.test(node.id) ||
        ids.has(node.id) || !words(node.label)) return false;
    ids.add(node.id);
  }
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
    if (!record(item) || typeof item.id !== "string" || !/^[A-Za-z][A-Za-z0-9-]{0,39}$/.test(item.id) ||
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

export function readGraph(raw: unknown): Graph | undefined {
  if (!record(raw) || raw.schema !== 2 || !words(raw.finding) || !words(raw.caveat) || !words(raw.source)) return;
  if (raw.kind === "gantt" && gantt(raw)) return raw;
  if (raw.kind === "dependency" && dependency(raw)) return raw;
}

// The board routes verify the source binding. Reject a broken graph as a whole:
// dropping one bad edge from [["b", "t"], ["t", "b"]] could hide a cycle.
export type Dependency = {
  schema: 2; kind: "dependency"; finding: string; caveat: string; source: string;
  failed?: string; nodes: { id: string; label: string }[]; edges: [string, string][];
};
type Estimate = { at: string } & (
  | { value: number; lower: number; upper: number }
  | { value: number | null; lower: null; upper: null }
);
export type Uncertainty = {
  schema: 2; kind: "uncertainty"; finding: string; caveat: string; source: string;
  unit: string; bounds: string; points: Estimate[];
};
export type Graph = Dependency | Uncertainty;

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
    if (typeof at !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(at) || at.startsWith("0000") ||
        at <= previous || !Number.isFinite(Date.parse(at)) || new Date(at).toISOString() !== at.slice(0, -1) + ".000Z") {
      return false;
    }
    previous = at;
    if (lower === null && upper === null && (value === null || reading(value))) continue;
    if (!reading(lower) || !reading(value) || !reading(upper) || lower > value || value > upper) return false;
  }
  return true;
}

export function readGraph(raw: unknown): Graph | undefined {
  if (!record(raw) || raw.schema !== 2 || !words(raw.finding) || !words(raw.caveat) || !words(raw.source)) return;
  if (raw.kind === "dependency" && dependency(raw)) return raw;
  if (raw.kind === "uncertainty" && uncertainty(raw)) return raw;
}

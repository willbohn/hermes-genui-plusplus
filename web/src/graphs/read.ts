// The board routes verify the source binding. Reject a broken graph as a whole:
// dropping one bad edge from [["b", "t"], ["t", "b"]] could hide a cycle.
export type Dependency = {
  schema: 2; kind: "dependency"; finding: string; caveat: string; source: string;
  failed?: string; nodes: { id: string; label: string }[]; edges: [string, string][];
};
export type SmallMultiples = {
  schema: 2; kind: "small_multiples"; metric: string; comparable: boolean; caveat: string; source: string;
  schedule: string[]; panels: { service: string; unit: string; values: (number | null)[] }[];
};
export type Graph = Dependency | SmallMultiples;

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

function identifier(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9.:-]{0,39}$/.test(value);
}

// [0, null, 3] is three scheduled slots. Never filter or slide readings past a gap.
function multiples(raw: Record<string, unknown>): raw is SmallMultiples {
  const { schedule, panels } = raw;
  if (Object.keys(raw).length !== 8 || !words(raw.metric) || typeof raw.comparable !== "boolean" ||
      !Array.isArray(schedule) || schedule.length < 2 || schedule.length > 12 ||
      !schedule.every(identifier) || new Set(schedule).size !== schedule.length ||
      !Array.isArray(panels) || panels.length < 2 || panels.length > 12) return false;
  const services = new Set<string>();
  for (const panel of panels) {
    if (!record(panel) || Object.keys(panel).length !== 3 || !identifier(panel.service) || services.has(panel.service) ||
        !identifier(panel.unit) || panel.unit !== panels[0].unit || !Array.isArray(panel.values) ||
        panel.values.length !== schedule.length || !panel.values.every(v =>
          v === null || (typeof v === "number" && Math.abs(v) <= Number.MAX_SAFE_INTEGER))) return false;
    services.add(panel.service);
  }
  return true;
}

export function readGraph(raw: unknown): Graph | undefined {
  if (!record(raw) || raw.schema !== 2 || !words(raw.caveat) || !words(raw.source)) return;
  if (raw.kind === "dependency" && words(raw.finding) && dependency(raw)) return raw;
  if (raw.kind === "small_multiples" && multiples(raw)) return raw;
}

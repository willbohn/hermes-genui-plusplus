// The board routes verify the source binding. Reject a broken graph as a whole:
// dropping one bad edge from [["b", "t"], ["t", "b"]] could hide a cycle.
export type Dependency = {
  schema: 2; kind: "dependency"; finding: string; caveat: string; source: string;
  failed?: string; nodes: { id: string; label: string }[]; edges: [string, string][];
};
export type Graph = Dependency;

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

export function readGraph(raw: unknown): Graph | undefined {
  if (!record(raw) || raw.schema !== 2 || !words(raw.finding) || !words(raw.caveat) || !words(raw.source)) return;
  if (raw.kind === "dependency" && dependency(raw)) return raw;
}

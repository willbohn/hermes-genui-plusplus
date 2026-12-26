// The board routes verify the source binding. Reject a broken graph as a whole:
// dropping one bad edge from [["b", "t"], ["t", "b"]] could hide a cycle.
type NodeGraph = {
  schema: 2; finding: string; caveat: string; source: string; nodes: { id: string; label: string }[];
};
export type Dependency = NodeGraph & {
  kind: "dependency"; failed?: string; edges: [string, string][];
};
export type StateGraph = NodeGraph & {
  kind: "state"; initial: string; terminals: string[]; transitions: [string, string, string][];
};
export type Graph = Dependency | StateGraph;

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function words(value: unknown): value is string {
  return typeof value === "string" && !!value.trim() && value.length <= 600;
}

function nodeIds(nodes: unknown, edges: unknown[]): Set<string> | undefined {
  if (!Array.isArray(nodes) || !nodes.length || !edges.length || nodes.length + edges.length > 37) return;
  const ids = new Set<string>();
  for (const node of nodes) {
    if (!record(node) || typeof node.id !== "string" || !/^[A-Za-z][A-Za-z0-9-]{0,39}$/.test(node.id) ||
        ids.has(node.id) || !words(node.label)) return;
    ids.add(node.id);
  }
  return ids;
}

function state(value: Record<string, unknown>): value is StateGraph {
  const { nodes, initial, terminals, transitions } = value;
  if (!Array.isArray(transitions) || !Array.isArray(terminals)) return false;
  const ids = nodeIds(nodes, transitions);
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

function dependency(value: Record<string, unknown>): value is Dependency {
  const { nodes, edges, failed } = value;
  if (!Array.isArray(edges)) return false;
  const ids = nodeIds(nodes, edges);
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

export function readGraph(raw: unknown): Graph | undefined {
  if (!record(raw) || raw.schema !== 2 || !words(raw.finding) || !words(raw.caveat) || !words(raw.source)) return;
  if (raw.kind === "state" && state(raw)) return raw;
  if (raw.kind === "dependency" && dependency(raw)) return raw;
}

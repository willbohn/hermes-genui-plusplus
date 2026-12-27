// Both clients keep the verified projection outside the drawing's error boundary.
import { useState, type ReactNode } from "react";
import { DependencyDiagram } from "./Dependency";
import { StateDiagram } from "./StateDiagram";
import { SankeyDiagram } from "./Sankey";
import { SequenceDiagram } from "./Sequence";
import { ServicePanels } from "./ServicePanels";
import { UncertaintyDiagram } from "./Uncertainty";
import { GanttDiagram } from "./Gantt";
import { ViolinDiagram } from "./Violin";
import type { Graph } from "./read";

export function Diagram({ graph }: { graph: Graph }) {
  switch (graph.kind) {
    case "state": return <StateDiagram graph={graph} />;
    case "sankey": return <SankeyDiagram graph={graph} />;
    case "sequence": return <SequenceDiagram graph={graph} />;
    case "small_multiples": return <ServicePanels graph={graph} />;
    case "gantt": return <GanttDiagram graph={graph} />;
    case "violin": return <ViolinDiagram graph={graph} />;
    case "dependency": return <DependencyDiagram graph={graph} />;
    case "uncertainty": return <UncertaintyDiagram graph={graph} />;
  }
}

export function GraphBoard({ graph, lines, children }: { graph: Graph; lines: ReactNode[]; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {lines.slice(0, 3)}
      {children}
      {graph.kind === "sankey" && lines.slice(3)}
      <button type="button" className="hb-graph-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        Full graph data
      </button>
      {open && <>
        {graph.kind !== "sankey" && lines.slice(3)}
        <pre className="hb-graph-data">{JSON.stringify(graph, null, 2)}</pre>
      </>}
    </>
  );
}

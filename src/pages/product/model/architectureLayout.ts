import type {
  ArchitectureDiagramView,
  ArchitectureEdgeView,
  ArchitectureNodeView,
} from './presenters';

export type ArchitectureLayer = {
  readonly level: number;
  readonly nodes: readonly ArchitectureNodeView[];
  /** Real edges that cross from this layer to the next rendered layer. */
  readonly connectorEdges: readonly ArchitectureEdgeView[];
};

export type ArchitectureLayout = {
  readonly layers: readonly ArchitectureLayer[];
  /** Real edges that do not connect adjacent dependency layers. */
  readonly crossEdges: readonly ArchitectureEdgeView[];
};

/**
 * Lays architecture nodes out in dependency layers using only the diagram's own edges. A cycle or
 * an unresolved graph falls back to a single flat layer rather than inventing an order that the
 * data does not support. Edge labels and direction are preserved for every rendered connector.
 */
export const layoutArchitectureDiagram = (diagram: ArchitectureDiagramView): ArchitectureLayout => {
  const nodeIds = new Set(diagram.nodes.map((node) => node.id));
  const outgoing = new Map<string, string[]>();
  const indegree = new Map<string, number>(diagram.nodes.map((node) => [node.id, 0]));
  const edges = diagram.edges.filter((edge) => nodeIds.has(edge.from) && nodeIds.has(edge.to));

  for (const edge of edges) {
    const targets = outgoing.get(edge.from) ?? [];
    targets.push(edge.to);
    outgoing.set(edge.from, targets);
    indegree.set(edge.to, (indegree.get(edge.to) ?? 0) + 1);
  }

  const levelOf = new Map<string, number>(diagram.nodes.map((node) => [node.id, 0]));
  const queue = diagram.nodes
    .filter((node) => (indegree.get(node.id) ?? 0) === 0)
    .map((node) => node.id);
  let processed = 0;

  while (queue.length > 0) {
    const id = queue.shift();

    if (id === undefined) {
      break;
    }

    processed += 1;

    for (const target of outgoing.get(id) ?? []) {
      levelOf.set(target, Math.max(levelOf.get(target) ?? 0, (levelOf.get(id) ?? 0) + 1));
      const remaining = (indegree.get(target) ?? 1) - 1;
      indegree.set(target, remaining);

      if (remaining === 0) {
        queue.push(target);
      }
    }
  }

  if (processed !== diagram.nodes.length) {
    return {
      layers: [{ level: 0, nodes: diagram.nodes, connectorEdges: [] }],
      crossEdges: edges,
    };
  }

  const maxLevel = Math.max(0, ...diagram.nodes.map((node) => levelOf.get(node.id) ?? 0));
  const rawLayers = Array.from({ length: maxLevel + 1 }, (_value, level) => ({
    level,
    nodes: diagram.nodes.filter((node) => (levelOf.get(node.id) ?? 0) === level),
  })).filter((layer) => layer.nodes.length > 0);

  const adjacent = new Set<ArchitectureEdgeView>();
  const layers = rawLayers.map<ArchitectureLayer>((layer, index) => {
    const next = rawLayers[index + 1];
    const connectorEdges =
      next === undefined
        ? []
        : edges.filter(
            (edge) => levelOf.get(edge.from) === layer.level && levelOf.get(edge.to) === next.level,
          );

    for (const edge of connectorEdges) {
      adjacent.add(edge);
    }

    return { level: layer.level, nodes: layer.nodes, connectorEdges };
  });

  return { layers, crossEdges: edges.filter((edge) => !adjacent.has(edge)) };
};

import type { ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { ChevronDownIcon, ChevronRightIcon } from '@/shared/ui/icons';

import { layoutArchitectureDiagram } from '../../model/architectureLayout';
import type {
  ArchitectureDiagramView,
  ArchitectureEdgeView,
  ArchitectureNodeView,
} from '../../model/presenters';

export type ArchitectureDiagramProps = {
  readonly diagram: ArchitectureDiagramView;
};

const NodeCard = ({
  node,
  emphasis,
}: {
  readonly node: ArchitectureNodeView;
  readonly emphasis: boolean;
}): ReactElement => (
  <li
    data-architecture-node={node.id}
    className={`flex min-w-0 flex-col gap-(--space-1) break-words rounded-card border border-solid p-(--space-4) ${
      emphasis
        ? 'border-teal-primary bg-(--surface-pale-teal)'
        : 'border-border-subtle bg-(--surface-section-white)'
    }`}
  >
    <p className="font-nav break-words text-navy-800">{node.label}</p>
    {node.description === null ? null : (
      <p className="text-sm break-words text-text-muted">{node.description}</p>
    )}
  </li>
);

const Connector = ({
  edges,
  connectionLabel,
}: {
  readonly edges: readonly ArchitectureEdgeView[];
  readonly connectionLabel: string;
}): ReactElement => (
  <div className="flex flex-col items-center gap-(--space-1) py-(--space-2)">
    <span className="h-(--space-4) w-px bg-teal-primary" />
    {edges.length === 0 ? null : (
      <p className="flex flex-wrap justify-center gap-(--space-2) text-xs text-text-muted">
        {edges.map((edge) => (
          <span key={`${edge.from}-${edge.to}-${edge.label ?? ''}`} className="break-words">
            {edge.label ?? `${edge.from} ${connectionLabel} ${edge.to}`}
          </span>
        ))}
      </p>
    )}
    <ChevronDownIcon className="text-teal-primary" width={16} height={16} />
  </div>
);

const CrossConnections = ({
  edges,
}: {
  readonly edges: readonly ArchitectureEdgeView[];
}): ReactElement | null => {
  if (edges.length === 0) {
    return null;
  }

  return (
    <ul className="mt-(--space-3) flex flex-col gap-(--space-1)">
      {edges.map((edge) => (
        <li
          key={`${edge.from}-${edge.to}-${edge.label ?? ''}`}
          className="flex flex-wrap items-center gap-(--space-1) break-words text-xs text-text-muted"
        >
          <span>{edge.from}</span>
          <ChevronRightIcon width={12} height={12} />
          <span>{edge.to}</span>
          {edge.label === null ? null : <span>({edge.label})</span>}
        </li>
      ))}
    </ul>
  );
};

/**
 * Accessible, responsive architecture flow built with HTML and CSS only. Nodes are grouped into
 * dependency layers derived from the diagram's own edges, and directional connectors carry the
 * real relationship labels. The visual layout is hidden from assistive technology; the same nodes
 * and relationships are exposed through a readable text alternative. No diagram, graph, canvas, or
 * chart library is introduced.
 */
export const ArchitectureDiagram = ({ diagram }: ArchitectureDiagramProps): ReactElement => {
  const messages = useMessages();
  const titleId = `architecture-diagram-${diagram.id}`;
  const layout = layoutArchitectureDiagram(diagram);

  return (
    <figure
      aria-labelledby={titleId}
      data-architecture-diagram={diagram.id}
      className="mt-(--space-4) flex min-w-0 flex-col gap-(--space-3)"
    >
      <figcaption className="flex flex-col gap-(--space-1)">
        <h4 id={titleId} className="text-h6 font-heading text-navy-800">
          {diagram.title}
        </h4>
        <p className="text-sm text-text-muted">{diagram.description}</p>
      </figcaption>
      <div aria-hidden="true" className="flex min-w-0 flex-col">
        {layout.layers.map((layer, index) => (
          <div key={layer.level} className="flex min-w-0 flex-col">
            <ul className="grid min-w-0 gap-(--space-3)">
              {layer.nodes.map((node) => (
                <NodeCard key={node.id} node={node} emphasis={index === 0} />
              ))}
            </ul>
            {layer.connectorEdges.length === 0 ? null : (
              <Connector
                edges={layer.connectorEdges}
                connectionLabel={messages.product.architectureConnectionLabel}
              />
            )}
          </div>
        ))}
        <CrossConnections edges={layout.crossEdges} />
      </div>
      <p className="sr-only">{diagram.textAlternative}</p>
    </figure>
  );
};

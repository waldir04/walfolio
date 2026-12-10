import type { ReactElement } from 'react';

import { hoverShadow, RevealItem } from '@/features/section-motion';
import { cx } from '@/shared/lib/cx';
import { useMessages } from '@/shared/i18n/locale';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@/shared/ui/icons';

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
  index,
}: {
  readonly node: ArchitectureNodeView;
  readonly emphasis: boolean;
  readonly index: number;
}): ReactElement => (
  <li
    data-architecture-node={node.id}
    {...hoverShadow}
    className={cx(
      hoverShadow.className,
      'flex min-w-0 flex-col gap-(--space-1) break-words rounded-card border border-solid p-(--space-4)',
      emphasis
        ? 'border-teal-primary bg-(--surface-pale-teal)'
        : 'border-border-subtle bg-(--surface-section-white)',
    )}
  >
    <RevealItem
      index={index}
      variant="fade-translate"
      className="flex min-w-0 flex-col gap-(--space-1)"
    >
      <p className="font-nav break-words text-navy-800">{node.label}</p>
      {node.description === null ? null : (
        <p className="text-sm break-words text-text-muted">{node.description}</p>
      )}
    </RevealItem>
  </li>
);

const Connector = ({
  edges,
  connectionLabel,
  labelFor,
}: {
  readonly edges: readonly ArchitectureEdgeView[];
  readonly connectionLabel: string;
  readonly labelFor: (id: string) => string;
}): ReactElement => {
  const bidirectional = edges.some((edge) => edge.bidirectional);

  return (
    <div className="flex flex-col items-center gap-(--space-1) py-(--space-2)">
      <span className="h-(--space-4) w-px bg-teal-primary" />
      {edges.length === 0 ? null : (
        <p className="flex flex-wrap justify-center gap-(--space-2) text-xs text-text-muted">
          {edges.map((edge) => (
            <span key={`${edge.from}-${edge.to}-${edge.label ?? ''}`} className="break-words">
              {edge.label ?? `${labelFor(edge.from)} ${connectionLabel} ${labelFor(edge.to)}`}
            </span>
          ))}
        </p>
      )}
      <div
        className="flex flex-col items-center"
        data-architecture-connector={bidirectional ? 'bidirectional' : 'forward'}
      >
        {bidirectional ? (
          <ChevronDownIcon className="rotate-180 text-teal-primary" width={16} height={16} />
        ) : null}
        <ChevronDownIcon className="text-teal-primary" width={16} height={16} />
      </div>
    </div>
  );
};

const CrossConnections = ({
  edges,
  labelFor,
}: {
  readonly edges: readonly ArchitectureEdgeView[];
  readonly labelFor: (id: string) => string;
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
          <span>{labelFor(edge.from)}</span>
          {edge.bidirectional ? (
            <span className="inline-flex items-center" data-architecture-cross="bidirectional">
              <ChevronLeftIcon width={12} height={12} />
              <ChevronRightIcon width={12} height={12} />
            </span>
          ) : (
            <ChevronRightIcon width={12} height={12} />
          )}
          <span>{labelFor(edge.to)}</span>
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
  const labelsById = new Map(diagram.nodes.map((node) => [node.id, node.label]));
  const labelFor = (id: string): string => labelsById.get(id) ?? id;
  const nodeIndexById = new Map<string, number>();

  for (const layer of layout.layers) {
    for (const node of layer.nodes) {
      nodeIndexById.set(node.id, nodeIndexById.size);
    }
  }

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
                <NodeCard
                  key={node.id}
                  node={node}
                  emphasis={index === 0}
                  index={nodeIndexById.get(node.id) ?? 0}
                />
              ))}
            </ul>
            {layer.connectorEdges.length === 0 ? null : (
              <Connector
                edges={layer.connectorEdges}
                connectionLabel={messages.product.architectureConnectionLabel}
                labelFor={labelFor}
              />
            )}
          </div>
        ))}
        <CrossConnections edges={layout.crossEdges} labelFor={labelFor} />
      </div>
      <p className="sr-only">{diagram.textAlternative}</p>
    </figure>
  );
};

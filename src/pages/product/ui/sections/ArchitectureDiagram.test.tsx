import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { productContent, productEvidence } from '@/pages/product/model/content';
import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { layoutArchitectureDiagram } from '../../model/architectureLayout';
import { toArchitectureDiagramView, type ArchitectureDiagramView } from '../../model/presenters';

import { ArchitectureDiagram } from './ArchitectureDiagram';

import { approvedArchitectureDiagram } from '@/test/fixtures/productRefinement';
import { approvedEvidence } from '@/test/fixtures/products';

const messages = resolveMessages('en');

const resolveView = () => {
  const view = toArchitectureDiagramView(approvedArchitectureDiagram, messages, approvedEvidence);

  if (view === null) {
    throw new Error('Expected a resolved architecture diagram');
  }

  return view;
};

describe('ArchitectureDiagram', () => {
  it('renders a semantic figure and figcaption with the visible title and description', () => {
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={resolveView()} />);

    const figure = container.querySelector('figure');
    const caption = container.querySelector('figcaption');

    expect(figure).not.toBeNull();
    expect(caption).not.toBeNull();
    expect(caption?.textContent).toContain(
      getMessage(messages, 'product.technicalKinds.architecture'),
    );
    expect(caption?.textContent).toContain(getMessage(messages, 'product.technicalHeading'));
  });

  it('exposes node and relationship text and a text alternative', () => {
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={resolveView()} />);

    expect(
      screen.getAllByText(getMessage(messages, 'product.featuresHeading')).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(getMessage(messages, 'product.technicalKinds.stack')).length,
    ).toBeGreaterThan(0);
    expect(container.querySelectorAll('[data-architecture-node]')).toHaveLength(2);
    expect(container.querySelector('.sr-only')?.textContent).toContain(
      getMessage(messages, 'product.architectureConnectionLabel'),
    );
  });

  it('conveys meaning with text and borders rather than color alone', () => {
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={resolveView()} />);
    const node = container.querySelector('[data-architecture-node]');

    expect(node?.textContent?.trim()).not.toBe('');
    expect(node?.className).toContain('border');
  });

  it('wraps long labels without fixed heights or focusable elements', () => {
    const view = {
      ...resolveView(),
      nodes: [
        {
          id: 'long',
          label: 'Etiqueta muy larga de arquitectura que debe envolver',
          description: null,
        },
      ],
      edges: [],
      textAlternative: 'Long Spanish label alternative.',
    };
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={view} />);

    expect(container.querySelector('[data-architecture-node]')?.className).toContain('break-words');
    expect(container.querySelector('button, a, input, [tabindex]')).toBeNull();
  });

  it('orders nodes by dependency layers and renders labeled directional connectors', () => {
    const chain: ArchitectureDiagramView = {
      id: 'chain',
      title: 'Flow',
      description: 'Representative flow.',
      nodes: [
        { id: 'alpha', label: 'Alpha', description: null },
        { id: 'beta', label: 'Beta', description: null },
        { id: 'gamma', label: 'Gamma', description: null },
      ],
      edges: [
        { from: 'alpha', to: 'beta', label: 'reads', bidirectional: false },
        { from: 'beta', to: 'gamma', label: 'syncs', bidirectional: false },
      ],
      textAlternative: 'Alpha reads Beta. Beta syncs Gamma.',
    };
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={chain} />);
    const nodeIds = Array.from(container.querySelectorAll('[data-architecture-node]')).map((node) =>
      node.getAttribute('data-architecture-node'),
    );

    expect(nodeIds).toEqual(['alpha', 'beta', 'gamma']);
    expect(screen.getByText('reads')).toBeInTheDocument();
    expect(screen.getByText('syncs')).toBeInTheDocument();
    expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(2);
  });

  it('groups sibling components into the same dependency layer', () => {
    const branch: ArchitectureDiagramView = {
      id: 'branch',
      title: 'Branch',
      description: 'Representative branch.',
      nodes: [
        { id: 'root', label: 'Root', description: null },
        { id: 'left', label: 'Left', description: null },
        { id: 'right', label: 'Right', description: null },
      ],
      edges: [
        { from: 'root', to: 'left', label: null, bidirectional: false },
        { from: 'root', to: 'right', label: null, bidirectional: false },
      ],
      textAlternative: 'Root connects to Left and Right.',
    };
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={branch} />);
    const node = (id: string) => container.querySelector(`[data-architecture-node="${id}"]`);

    expect(node('left')?.parentElement).toBe(node('right')?.parentElement);
    expect(node('root')?.parentElement).not.toBe(node('left')?.parentElement);
  });

  it('falls back to a readable single layer when the edges form a cycle', () => {
    const cyclic: ArchitectureDiagramView = {
      id: 'cycle',
      title: 'Cycle',
      description: 'Representative cycle.',
      nodes: [
        { id: 'a', label: 'A', description: null },
        { id: 'b', label: 'B', description: null },
      ],
      edges: [
        { from: 'a', to: 'b', label: 'next', bidirectional: false },
        { from: 'b', to: 'a', label: 'back', bidirectional: false },
      ],
      textAlternative: 'A and B reference each other.',
    };
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={cyclic} />);

    expect(container.querySelectorAll('[data-architecture-node]')).toHaveLength(2);
    expect(container.textContent).toContain('next');
    expect(container.textContent).toContain('back');
  });

  it('renders the Spanish relationship connector without breaking', () => {
    const spanish = resolveMessages('es');
    const view = toArchitectureDiagramView(approvedArchitectureDiagram, spanish, approvedEvidence);

    if (view === null) {
      throw new Error('Expected a resolved Spanish architecture diagram');
    }

    const { container } = renderWithProviders(<ArchitectureDiagram diagram={view} />);

    expect(container.querySelectorAll('[data-architecture-node]')).toHaveLength(2);
  });
});

describe('Walday production architecture diagram', () => {
  const productionView = (): ArchitectureDiagramView => {
    const view = toArchitectureDiagramView(
      productContent.walday.architectureDiagram,
      messages,
      productEvidence,
    );

    if (view === null) {
      throw new Error('Expected the approved Walday diagram');
    }

    return view;
  };

  it('renders the four approved nodes and a double-headed connector for every reciprocal flow', () => {
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={productionView()} />);

    expect(
      container.querySelector('[data-architecture-diagram="walday-architecture"]'),
    ).not.toBeNull();
    expect(container.querySelectorAll('[data-architecture-node]')).toHaveLength(4);
    expect(screen.getByText('React Frontend')).toBeInTheDocument();
    expect(screen.getByText('Local Storage')).toBeInTheDocument();
    expect(screen.getByText('Express API')).toBeInTheDocument();
    expect(screen.getByText('Open-Meteo')).toBeInTheDocument();
    expect(
      container.querySelectorAll('[data-architecture-connector="bidirectional"]'),
    ).toHaveLength(2);
    expect(container.querySelectorAll('[data-architecture-connector="forward"]')).toHaveLength(0);
  });

  it('keeps the reciprocal relationships layered instead of collapsing into one cycle', () => {
    const layout = layoutArchitectureDiagram(productionView());

    expect(layout.layers.map((layer) => layer.level)).toEqual([0, 1, 2]);
    expect(layout.layers.map((layer) => layer.nodes.map((node) => node.id))).toEqual([
      ['frontend'],
      ['storage', 'express'],
      ['openMeteo'],
    ]);
    expect(layout.crossEdges).toEqual([]);
  });

  it('states both directions with resolved node labels in the text alternative', () => {
    const view = productionView();

    expect(view.textAlternative).toContain(
      'React Frontend connects to Local Storage (Reads and writes local data)',
    );
    expect(view.textAlternative).toContain('Local Storage connects to React Frontend');
    expect(view.textAlternative).toContain(
      'Express API connects to Open-Meteo (Weather and geocoding requests and responses)',
    );
    expect(view.textAlternative).toContain('Open-Meteo connects to Express API');
  });

  it('resolves visible endpoint names from node ids when a relationship label is absent', () => {
    const view: ArchitectureDiagramView = {
      id: 'unlabeled',
      title: 'Unlabeled',
      description: 'Fallback connector',
      nodes: [
        { id: 'alpha', label: 'Alpha', description: null },
        { id: 'beta', label: 'Beta', description: null },
      ],
      edges: [{ from: 'alpha', to: 'beta', label: null, bidirectional: false }],
      textAlternative: 'Alpha connects to Beta.',
    };

    const { container } = renderWithProviders(<ArchitectureDiagram diagram={view} />);

    expect(container.textContent).toContain('Alpha connects to Beta');
    expect(container.textContent).not.toContain('alpha connects to beta');
  });
});

const resolveProductionDiagram = (
  content: Parameters<typeof toArchitectureDiagramView>[0],
): ArchitectureDiagramView => {
  const view = toArchitectureDiagramView(content, messages, productEvidence);

  if (view === null) {
    throw new Error('Expected an approved production diagram');
  }

  return view;
};

describe('ArchitectureDiagram motion wrappers', () => {
  it('wraps each of the four Walday node contents without changing parentage or connectors', () => {
    const { container } = renderWithProviders(
      <ArchitectureDiagram
        diagram={resolveProductionDiagram(productContent.walday.architectureDiagram)}
      />,
    );
    const nodes = Array.from(container.querySelectorAll('[data-architecture-node]'));

    expect(nodes.map((node) => node.getAttribute('data-architecture-node'))).toEqual([
      'frontend',
      'storage',
      'express',
      'openMeteo',
    ]);

    nodes.forEach((node, index) => {
      const item = node.querySelector(':scope > [data-motion-item="true"]');

      expect(item).not.toBeNull();
      expect(item).toHaveAttribute('data-motion-item-variant', 'fade-translate');
      expect(item).toHaveAttribute('data-motion-item-index', String(index));
      expect(node.parentElement?.tagName).toBe('UL');
    });

    expect(
      container.querySelectorAll('[data-architecture-connector="bidirectional"]'),
    ).toHaveLength(2);
    expect(container.querySelectorAll('svg[aria-hidden="true"]').length).toBeGreaterThan(0);
  });

  it('wraps the five Walplay nodes with running indices through the final batch', () => {
    const { container } = renderWithProviders(
      <ArchitectureDiagram
        diagram={resolveProductionDiagram(productContent.walplay.architectureDiagram)}
      />,
    );
    const nodes = Array.from(container.querySelectorAll('[data-architecture-node]'));

    expect(nodes).toHaveLength(5);
    expect(
      nodes.map((node) =>
        node
          .querySelector(':scope > [data-motion-item="true"]')
          ?.getAttribute('data-motion-item-index'),
      ),
    ).toEqual(['0', '1', '2', '3', '4']);
  });
});

describe('ArchitectureDiagram hover contract', () => {
  it('marks each node with the non-translating shadow hook and keeps first-layer emphasis', () => {
    const { container } = renderWithProviders(<ArchitectureDiagram diagram={resolveView()} />);
    const nodes = Array.from(container.querySelectorAll('[data-architecture-node]'));

    expect(nodes.length).toBeGreaterThan(0);

    for (const node of nodes) {
      expect(node).toHaveAttribute('data-hover-shadow', 'true');
      expect(node.className).toContain('motion-hover-shadow');
      expect(node).not.toHaveAttribute('tabindex');
    }

    const [firstLayerNode] = nodes;

    expect(firstLayerNode?.className).toContain('border-teal-primary');
    expect(firstLayerNode?.className).toContain('bg-(--surface-pale-teal)');
    expect(container.querySelector('[data-architecture-node] a')).toBeNull();
    expect(container.querySelector('[data-architecture-node] button')).toBeNull();
    expect(container.querySelector('[data-architecture-node] [tabindex]')).toBeNull();
  });
});

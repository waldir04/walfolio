import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { productContent, productEvidence } from '@/pages/product/model/content';
import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toArchitectureDiagramView, toTechnicalGroups } from '../../model/presenters';

import { ProductTechnical } from './ProductTechnical';

import {
  approvedArchitectureDiagram,
  categorizedTechnical,
} from '@/test/fixtures/productRefinement';
import {
  approvedEvidence,
  waldayContentFixture,
  walplayContentFixture,
} from '@/test/fixtures/products';

const messages = resolveMessages('en');

describe('ProductTechnical', () => {
  it('renders technology and architecture without inferred technology', () => {
    const groups = toTechnicalGroups(waldayContentFixture, messages, approvedEvidence);

    renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={groups}
      />,
    );

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: getMessage(messages, 'product.technicalHeading'),
      }),
    ).toBeInTheDocument();

    const stack = screen.getByRole('group', {
      name: getMessage(messages, 'product.technicalKinds.stack'),
    });
    const architecture = screen.getByRole('group', {
      name: getMessage(messages, 'product.technicalKinds.architecture'),
    });

    expect(
      within(stack).getAllByText(getMessage(messages, 'product.technicalKinds.stack')).length,
    ).toBeGreaterThan(0);
    expect(
      within(architecture).getByRole('heading', {
        level: 3,
        name: getMessage(messages, 'product.technicalKinds.architecture'),
      }),
    ).toBeInTheDocument();
    expect(
      within(architecture).getByText(getMessage(messages, 'product.technicalHeading')),
    ).toBeInTheDocument();
    expect(screen.queryByText(/secret|password|api key|internal hostname/i)).toBeNull();
  });

  it('places Technology before Architecture in one two-column desktop layout', () => {
    const groups = toTechnicalGroups(waldayContentFixture, messages, approvedEvidence);
    const { container } = renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={groups}
      />,
    );
    const layout = container.querySelector('[data-technical-layout]');
    const columns = Array.from(container.querySelectorAll('[data-technical-column]')).map(
      (column) => column.getAttribute('data-technical-column'),
    );

    expect(layout).toHaveAttribute('data-technical-layout', 'two-column');
    expect(layout?.className).toContain('md:grid-cols-2');
    expect(columns).toEqual(['technology', 'architecture']);
  });

  it('uses a single column when only one technical block exists', () => {
    const groups = toTechnicalGroups(walplayContentFixture, messages, approvedEvidence);
    const { container } = renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={groups}
      />,
    );
    const layout = container.querySelector('[data-technical-layout]');

    expect(layout).toHaveAttribute('data-technical-layout', 'single-column');
    expect(layout?.className).not.toContain('md:grid-cols-2');
    expect(container.querySelector('[data-technical-column="technology"]')).toBeNull();
    expect(container.querySelector('[data-technical-column="architecture"]')).not.toBeNull();
  });

  it('renders one badge per technology under its category label', () => {
    const groups = toTechnicalGroups(
      { ...waldayContentFixture, technical: categorizedTechnical },
      messages,
      approvedEvidence,
    );
    const { container } = renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={groups}
      />,
    );
    const technology = container.querySelector('[data-technical-column="technology"]');

    if (technology === null) {
      throw new Error('Expected the technology column');
    }

    expect(
      within(technology as HTMLElement).getAllByText(
        getMessage(messages, 'product.technicalKinds.stack'),
      ).length,
    ).toBeGreaterThan(0);
    expect(
      within(technology as HTMLElement).getByText(
        getMessage(messages, 'product.technicalKinds.architecture'),
      ),
    ).toBeInTheDocument();

    const items = within(technology as HTMLElement).getAllByRole('listitem');

    expect(items.map((item) => item.textContent?.trim())).toEqual([
      'Technology',
      'Features & Capabilities',
    ]);

    for (const item of items) {
      expect(item).toHaveAttribute('data-technology-badge', 'true');
      expect(item.className).toContain('rounded-pill');
      expect(item.className).toContain('break-words');
      expect(item.parentElement?.className).toContain('flex');
      expect(item.parentElement?.className).toContain('flex-wrap');
    }
  });

  it('splits comma-separated stack labels into ordered badges and leaves architecture intact', () => {
    const groups = toTechnicalGroups(productContent.walday, messages, productEvidence);
    const stack = groups.find((group) => group.kind === 'stack');
    const expected =
      stack?.items.flatMap((item) =>
        item.label
          .split(',')
          .map((segment) => segment.trim())
          .filter((segment) => segment.length > 0),
      ) ?? [];

    expect(expected.length).toBeGreaterThan(stack?.items.length ?? 0);

    const { container } = renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={groups}
      />,
    );
    const technology = container.querySelector('[data-technical-column="technology"]');
    const architecture = container.querySelector('[data-technical-column="architecture"]');

    if (technology === null) {
      throw new Error('Expected the technology column');
    }

    expect(
      within(technology as HTMLElement)
        .getAllByRole('listitem')
        .map((item) => item.textContent?.trim()),
    ).toEqual(expected);
    expect(architecture?.querySelector('[data-technology-badge]')).toBeNull();
  });

  it('groups stack records by approved category while preserving source order', () => {
    const groups = toTechnicalGroups(
      { ...waldayContentFixture, technical: categorizedTechnical },
      messages,
      approvedEvidence,
    );
    const stack = groups.find((group) => group.kind === 'stack');

    expect(stack?.categories.map((category) => category.label)).toEqual([
      getMessage(messages, 'product.technicalKinds.stack'),
      getMessage(messages, 'product.technicalKinds.architecture'),
    ]);
    expect(stack?.categories[0]?.items[0]?.label).toBe(
      getMessage(messages, 'product.technicalKinds.stack'),
    );
  });

  it('renders the approved architecture diagram and omits it when absent', () => {
    const groups = toTechnicalGroups(waldayContentFixture, messages, approvedEvidence);
    const diagram = toArchitectureDiagramView(
      approvedArchitectureDiagram,
      messages,
      approvedEvidence,
    );

    const withDiagram = renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={groups}
        architecture={diagram}
      />,
    );

    expect(
      withDiagram.container.querySelector('[data-architecture-diagram="walday-architecture"]'),
    ).not.toBeNull();
    withDiagram.unmount();

    const withoutDiagram = renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={groups}
        architecture={null}
      />,
    );

    expect(withoutDiagram.container.querySelector('[data-architecture-diagram]')).toBeNull();
  });

  it('never renders a Challenge block from compatible records', () => {
    const challengeOnly = toTechnicalGroups(
      {
        ...waldayContentFixture,
        technical: waldayContentFixture.technical.map((record) => ({
          ...record,
          kind: 'challenge' as const,
        })),
      },
      messages,
      approvedEvidence,
    );

    const { container } = renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={challengeOnly}
      />,
    );

    expect(container.textContent).not.toContain(
      getMessage(messages, 'product.technicalKinds.challenge'),
    );
  });
});

describe('ProductTechnical motion items', () => {
  it('uses stagger and wraps each architecture node content with a running fade-translate item', () => {
    const groups = toTechnicalGroups(waldayContentFixture, messages, approvedEvidence);
    const diagram = toArchitectureDiagramView(
      approvedArchitectureDiagram,
      messages,
      approvedEvidence,
    );
    const { container } = renderWithProviders(
      <ProductTechnical
        heading={getMessage(messages, 'product.technicalHeading')}
        groups={groups}
        architecture={diagram}
      />,
    );
    const boundary = container.querySelector('[data-motion-section="technical"]');
    const nodes = Array.from(container.querySelectorAll('[data-architecture-node]'));

    expect(boundary).toHaveAttribute('data-motion-recipe', 'stagger');
    expect(nodes.length).toBeGreaterThan(0);

    nodes.forEach((node, index) => {
      const item = node.querySelector(':scope > [data-motion-item="true"]');

      expect(item).not.toBeNull();
      expect(item).toHaveAttribute('data-motion-item-variant', 'fade-translate');
      expect(item).toHaveAttribute('data-motion-item-index', String(index));
      expect(node.parentElement?.tagName).toBe('UL');
    });
  });
});

import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { resolveProductionPageView } from '../../model/pageView';
import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toCapabilityGroups } from '../../model/presenters';

import { ProductFeatures } from './ProductFeatures';

import { approvedEvidence, waldayContentFixture } from '@/test/fixtures/products';

const messages = resolveMessages('en');
const walplayView = resolveProductionPageView({ messages, productId: 'walplay' });

describe('ProductFeatures', () => {
  it('renders H2, non-heading group labels, H3 item titles, and textual states', () => {
    const groups = toCapabilityGroups(waldayContentFixture, messages, approvedEvidence);

    renderWithProviders(
      <ProductFeatures heading={getMessage(messages, 'product.featuresHeading')} groups={groups} />,
    );

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: getMessage(messages, 'product.featuresHeading'),
      }),
    ).toBeInTheDocument();

    const implemented = screen.getByRole('group', {
      name: getMessage(messages, 'product.capabilityStates.implemented'),
    });
    const planned = screen.getByRole('group', {
      name: getMessage(messages, 'product.capabilityStates.planned'),
    });

    expect(
      within(implemented).getByRole('heading', {
        level: 3,
        name: getMessage(messages, 'product.featuresHeading'),
      }),
    ).toBeInTheDocument();
    expect(
      within(planned).getByRole('heading', {
        level: 3,
        name: getMessage(messages, 'product.technicalKinds.architecture'),
      }),
    ).toBeInTheDocument();

    expect(
      within(implemented).queryByText(getMessage(messages, 'product.capabilityStates.planned')),
    ).toBeNull();
    expect(
      within(planned).getAllByText(getMessage(messages, 'product.capabilityStates.planned')).length,
    ).toBeGreaterThan(0);
  });

  it('uses an intrinsic adaptive grid that fits the actual card count', () => {
    for (const count of [1, 2, 3, 4]) {
      const groups = [
        {
          state: 'implemented' as const,
          label: getMessage(messages, 'product.capabilityStates.implemented'),
          items: Array.from({ length: count }, (_value, index) => ({
            id: `cap-${count}-${index}`,
            title: `Capability ${index + 1}`,
            description: 'Description',
            state: 'implemented' as const,
            stateLabel: getMessage(messages, 'product.capabilityStates.implemented'),
          })),
        },
      ];
      const { container, unmount } = renderWithProviders(
        <ProductFeatures
          heading={getMessage(messages, 'product.featuresHeading')}
          groups={groups}
        />,
      );
      const list = container.querySelector('ul');

      expect(list?.className).toContain('product-grid');
      expect(container.querySelectorAll('li')).toHaveLength(count);
      expect(container.querySelectorAll('h3')).toHaveLength(count);
      unmount();
    }
  });

  it('renders implemented and planned items in separate structural groups', () => {
    const groups = toCapabilityGroups(waldayContentFixture, messages, approvedEvidence);

    renderWithProviders(
      <ProductFeatures heading={getMessage(messages, 'product.featuresHeading')} groups={groups} />,
    );

    expect(screen.getAllByRole('group')).toHaveLength(2);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
  });

  it('renders Walplay capabilities as 12 implemented, 2 planned, and 1 exploration', () => {
    const groups = walplayView.capabilities;

    expect(groups.map((group) => group.state)).toEqual(['implemented', 'planned', 'exploration']);
    expect(groups.map((group) => group.items.length)).toEqual([12, 2, 1]);

    const titles = groups.flatMap((group) => group.items.map((item) => item.title));

    expect(titles).toEqual([
      'Movie and TV Show Discovery',
      'Category Browsing',
      'Unified Search',
      'Detailed Title Information',
      'Streaming Availability',
      'Guest Personal Collections',
      'Promotional Trailers',
      'Discovery Recommendations',
      'Responsive Experience',
      'Bilingual Experience',
      'Accessibility Foundations',
      'Provider Attribution',
      'User Accounts and Authentication',
      'User Preferences',
      'Live TV',
    ]);
  });

  it('classifies flag-controlled features as implemented with honest release qualifiers', () => {
    const implemented = walplayView.capabilities.find((group) => group.state === 'implemented');
    const text =
      implemented?.items.map((item) => `${item.title} ${item.description}`).join(' ') ?? '';
    const implementedTitles = implemented?.items.map((item) => item.title) ?? [];

    expect(implemented?.label).toBe('Implemented');
    expect(implementedTitles).toEqual(
      expect.arrayContaining([
        'Streaming Availability',
        'Promotional Trailers',
        'Discovery Recommendations',
      ]),
    );
    expect(text).toContain('selected region, where provider data is available');
    expect(text).toContain('promotional previews, not in-app');
    expect(text).toContain('not personalized');
    expect(text).not.toContain('disabled by default');
    expect(text).not.toContain('feature flag');
  });

  it('renders only the three public status groups without presenting future work as available', () => {
    renderWithProviders(
      <ProductFeatures
        heading={getMessage(messages, 'product.featuresHeading')}
        groups={walplayView.capabilities}
      />,
    );

    const groups = screen.getAllByRole('group');
    const labels = groups.map((group) => {
      const labelId = group.getAttribute('aria-labelledby');

      return labelId === null ? null : document.getElementById(labelId)?.textContent?.trim();
    });

    expect(labels).toEqual(['Implemented', 'Planned', 'Future Exploration']);
    expect(screen.queryByText(/Implemented in code but disabled by default/)).toBeNull();
    expect(screen.queryByText('In Progress')).toBeNull();

    const nonImplemented = groups
      .slice(1)
      .map((group) => group.textContent ?? '')
      .join(' ');

    expect(nonImplemented).toContain('Live TV');
    expect(nonImplemented).not.toMatch(/\bAvailable\b/);
    expect(nonImplemented).not.toMatch(/\bLaunched\b/);
  });

  it('fills the row and ends each card with one trailing metadata block', () => {
    const groups = toCapabilityGroups(waldayContentFixture, messages, approvedEvidence);
    const { container } = renderWithProviders(
      <ProductFeatures heading={getMessage(messages, 'product.featuresHeading')} groups={groups} />,
    );
    const cards = Array.from(container.querySelectorAll('article'));

    expect(cards.length).toBeGreaterThan(0);

    for (const card of cards) {
      const listItem = card.closest('li');
      const wrapper = card.parentElement;

      expect(card.className).toContain('h-full');
      expect(card.className).toContain('flex-col');
      expect(listItem?.className).toContain('h-full');
      expect(wrapper?.className).toContain('h-full');

      const trailing = card.lastElementChild;

      expect(trailing).toHaveAttribute('data-capability-metadata', 'true');
      expect(trailing?.className).toContain('mt-(--space-4)');
    }
  });
});

describe('ProductFeatures motion items', () => {
  it('orchestrates one fade-translate item per card with a running index across groups', () => {
    const groups = [
      {
        state: 'implemented' as const,
        label: getMessage(messages, 'product.capabilityStates.implemented'),
        items: [
          {
            id: 'cap-implemented-1',
            title: 'Implemented one',
            description: 'Description',
            state: 'implemented' as const,
            stateLabel: getMessage(messages, 'product.capabilityStates.implemented'),
          },
          {
            id: 'cap-implemented-2',
            title: 'Implemented two',
            description: 'Description',
            state: 'implemented' as const,
            stateLabel: getMessage(messages, 'product.capabilityStates.implemented'),
          },
        ],
      },
      {
        state: 'planned' as const,
        label: getMessage(messages, 'product.capabilityStates.planned'),
        items: [
          {
            id: 'cap-planned-1',
            title: 'Planned one',
            description: 'Description',
            state: 'planned' as const,
            stateLabel: getMessage(messages, 'product.capabilityStates.planned'),
          },
          {
            id: 'cap-planned-2',
            title: 'Planned two',
            description: 'Description',
            state: 'planned' as const,
            stateLabel: getMessage(messages, 'product.capabilityStates.planned'),
          },
        ],
      },
    ];
    const { container } = renderWithProviders(
      <ProductFeatures heading={getMessage(messages, 'product.featuresHeading')} groups={groups} />,
    );
    const boundary = container.querySelector('[data-motion-section="features"]');
    const items = Array.from(container.querySelectorAll('[data-motion-item="true"]'));

    expect(boundary).toHaveAttribute('data-motion-recipe', 'stagger');
    expect(items).toHaveLength(4);
    expect(items.map((item) => item.getAttribute('data-motion-item-index'))).toEqual([
      '0',
      '1',
      '2',
      '3',
    ]);
    expect(
      items.every((item) => item.getAttribute('data-motion-item-variant') === 'fade-translate'),
    ).toBe(true);
    expect(container.querySelectorAll('ul > li')).toHaveLength(4);
    expect(container.querySelectorAll('[role="group"]')).toHaveLength(2);
    expect(container.querySelectorAll('[data-hover-lift="true"]')).toHaveLength(4);
  });

  it('marks each feature card wrapper with the pointer-only hover lift', () => {
    const groups = [
      {
        state: 'implemented' as const,
        label: getMessage(messages, 'product.capabilityStates.implemented'),
        items: [
          {
            id: 'cap-implemented-1',
            title: 'Implemented one',
            description: 'Description',
            state: 'implemented' as const,
            stateLabel: getMessage(messages, 'product.capabilityStates.implemented'),
          },
          {
            id: 'cap-implemented-2',
            title: 'Implemented two',
            description: 'Description',
            state: 'implemented' as const,
            stateLabel: getMessage(messages, 'product.capabilityStates.implemented'),
          },
        ],
      },
    ];
    const { container } = renderWithProviders(
      <ProductFeatures heading={getMessage(messages, 'product.featuresHeading')} groups={groups} />,
    );
    const cards = Array.from(container.querySelectorAll('article'));

    expect(cards).toHaveLength(2);

    for (const card of cards) {
      const wrapper = card.parentElement;

      expect(wrapper).toHaveAttribute('data-hover-lift', 'true');
      expect(wrapper?.className).toContain('motion-hover-lift');
    }
  });
});

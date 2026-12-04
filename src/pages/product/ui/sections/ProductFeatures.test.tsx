import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toCapabilityGroups } from '../../model/presenters';

import { ProductFeatures } from './ProductFeatures';

import { approvedEvidence, waldayContentFixture } from '@/test/fixtures/products';

const messages = resolveMessages('en');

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
    expect(
      screen.queryByText(getMessage(messages, 'product.capabilityStates.in-progress')),
    ).toBeNull();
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
});

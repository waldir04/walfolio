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

  it('renders implemented and planned items in separate structural groups', () => {
    const groups = toCapabilityGroups(waldayContentFixture, messages, approvedEvidence);

    renderWithProviders(
      <ProductFeatures heading={getMessage(messages, 'product.featuresHeading')} groups={groups} />,
    );

    expect(screen.getAllByRole('group')).toHaveLength(2);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
  });
});

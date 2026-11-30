import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toTechnicalGroups } from '../../model/presenters';

import { ProductTechnical } from './ProductTechnical';

import { approvedEvidence, waldayContentFixture } from '@/test/fixtures/products';

const messages = resolveMessages('en');

describe('ProductTechnical', () => {
  it('renders stack tags and documented architecture records without inferred technology', () => {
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
});

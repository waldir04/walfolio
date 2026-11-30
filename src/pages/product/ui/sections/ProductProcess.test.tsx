import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toProcessViews } from '../../model/presenters';

import { ProductProcess } from './ProductProcess';

import { approvedEvidence, waldayContentFixture } from '@/test/fixtures/products';

const messages = resolveMessages('en');

describe('ProductProcess', () => {
  it('renders an H2, H3 process title, body, and an approved artifact link', () => {
    const items = toProcessViews(waldayContentFixture, messages, approvedEvidence);

    renderWithProviders(
      <ProductProcess heading={getMessage(messages, 'product.processHeading')} items={items} />,
    );

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: getMessage(messages, 'product.processHeading'),
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: getMessage(messages, 'product.processHeading'),
      }),
    ).toBeInTheDocument();

    const link = screen.getByRole('link', {
      name: new RegExp(getMessage(messages, 'product.linkKinds.source')),
    });
    expect(link).toHaveAttribute('href', 'https://example.test/walday/source');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(screen.queryByText(/mockup/i)).toBeNull();
  });
});

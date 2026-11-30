import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toProjectLinkViews } from '../../model/presenters';

import { ProductLinks } from './ProductLinks';

import { waldayContentFixture, walplayContentFixture } from '@/test/fixtures/products';

const messages = resolveMessages('en');

describe('ProductLinks', () => {
  it('renders one labeled action per approved link with its kind', () => {
    const links = toProjectLinkViews(walplayContentFixture, messages);

    renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={links} />,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: getMessage(messages, 'product.linksHeading') }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(
      screen.getAllByText(getMessage(messages, 'product.linkKinds.source')).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(getMessage(messages, 'product.linkKinds.docs')).length,
    ).toBeGreaterThan(0);
  });

  it('adds rel safety only to new-context links', () => {
    const links = toProjectLinkViews(walplayContentFixture, messages);

    renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={links} />,
    );

    const source = screen.getByRole('link', {
      name: new RegExp(getMessage(messages, 'product.linkKinds.source')),
    });
    const docs = screen.getByRole('link', {
      name: new RegExp(getMessage(messages, 'product.linkKinds.docs')),
    });

    expect(source).toHaveAttribute('target', '_blank');
    expect(source).toHaveAttribute('rel', 'noopener noreferrer');
    expect(docs).not.toHaveAttribute('target');
  });

  it('renders no demo substitute when no demo is approved', () => {
    const links = toProjectLinkViews(waldayContentFixture, messages);
    const { container } = renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={links} />,
    );

    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryByText(getMessage(messages, 'product.linkKinds.demo'))).toBeNull();
    expect(container.querySelector('button, [aria-disabled="true"]')).toBeNull();
    expect(within(container).queryByText(/coming soon/i)).toBeNull();
  });
});

import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toProductionLinkRows, toProjectLinkViews } from '../../model/presenters';

import { ProductLinks } from './ProductLinks';

import { descriptiveProjectLink } from '@/test/fixtures/productRefinement';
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

  it('uses the descriptive display label while the kind tag stays independent', () => {
    const links = toProjectLinkViews(
      { ...waldayContentFixture, links: [descriptiveProjectLink] },
      messages,
    );

    renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={links} />,
    );

    expect(
      screen.getByRole('link', {
        name: new RegExp(getMessage(messages, 'product.featuresHeading')),
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(getMessage(messages, 'product.linkKinds.source')).length).toBe(1);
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

describe('ProductLinks gating', () => {
  it('enables source and demo independently', () => {
    const withDemo = {
      ...walplayContentFixture,
      links: walplayContentFixture.links,
    };
    const rows = toProductionLinkRows(withDemo, messages);

    expect(rows.filter((row) => row.status === 'link')).toHaveLength(2);

    renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={rows} />,
    );

    expect(screen.getByRole('link', { name: /Source code/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Documentation/ })).toBeInTheDocument();
  });

  it('omits a row whose destination is missing or unapproved', () => {
    const unverified = {
      ...waldayContentFixture,
      links: waldayContentFixture.links.map((link) => ({ ...link, href: null })),
    };
    const rows = toProductionLinkRows(unverified, messages);
    const { container } = renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={rows} />,
    );

    expect(rows).toEqual([]);
    expect(container.querySelectorAll('a')).toHaveLength(0);
    expect(container.querySelector('[aria-disabled="true"]')).toBeNull();
  });

  it('renders review example rows without a destination', () => {
    const rows = [
      {
        status: 'example' as const,
        id: 'example-link',
        kindLabel: 'Source code',
        label: 'Representative source example',
        marker: 'Review example',
      },
    ];
    const { container } = renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={rows} />,
    );

    expect(container.querySelectorAll('a')).toHaveLength(0);
    expect(container.querySelector('[data-link-example="true"]')).not.toBeNull();
  });
});

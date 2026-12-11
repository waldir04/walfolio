import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { toProductionLinkRows } from '../../model/presenters';

import { ProductLinks } from './ProductLinks';

import { waldayContentFixture, walplayContentFixture } from '@/test/fixtures/products';

const messages = resolveMessages('en');

describe('ProductLinks', () => {
  it('renders one card per approved link in a list with the shared heading', () => {
    const links = toProductionLinkRows(walplayContentFixture, messages, 'Walplay');

    const { container } = renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={links} />,
    );

    expect(
      screen.getByRole('heading', { level: 2, name: getMessage(messages, 'product.linksHeading') }),
    ).toBeInTheDocument();
    expect(container.querySelector('#links')).not.toBeNull();
    expect(container.querySelectorAll('#links li')).toHaveLength(2);
    expect(screen.getAllByRole('link')).toHaveLength(2);
    expect(container.querySelectorAll('[data-project-link-card]')).toHaveLength(2);
    expect(
      screen.getAllByText(getMessage(messages, 'product.linkCards.github.label')),
    ).toHaveLength(1);
    expect(screen.getAllByText(getMessage(messages, 'product.linkKinds.docs'))).toHaveLength(1);
  });

  it('adds target and rel safety only to external new-context cards', () => {
    const links = toProductionLinkRows(walplayContentFixture, messages, 'Walplay');

    renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={links} />,
    );

    const source = screen.getByRole('link', { name: /GitHub, Walplay/ });
    const docs = screen.getByRole('link', { name: /Documentation, Walplay/ });

    expect(source).toHaveAttribute('target', '_blank');
    expect(source).toHaveAttribute('rel', 'noopener noreferrer');
    expect(docs).not.toHaveAttribute('target');
    expect(docs).not.toHaveAttribute('rel');
    expect(docs).toHaveAttribute('data-external', 'true');
  });

  it('uses the descriptive card label and description while retaining kind labels in the view', () => {
    const rows = toProductionLinkRows(waldayContentFixture, messages, 'Walday');

    renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={rows} />,
    );

    const card = screen.getByRole('link', { name: /GitHub, Walday/ });

    expect(card).toHaveAttribute('data-project-link-card');
    expect(
      screen.getByText(getMessage(messages, 'product.linkCards.github.description')),
    ).toBeVisible();
    expect(screen.queryByText(getMessage(messages, 'product.linkKinds.source'))).toBeNull();
    expect(rows[0]?.status === 'link' ? rows[0].kindLabel : null).toBe(
      getMessage(messages, 'product.linkKinds.source'),
    );
  });

  it('renders no demo substitute when no demo is approved', () => {
    const links = toProductionLinkRows(waldayContentFixture, messages, 'Walday');
    const { container } = renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={links} />,
    );

    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryByText(getMessage(messages, 'product.linkKinds.demo'))).toBeNull();
    expect(screen.queryByText('Live Demo')).toBeNull();
    expect(container.querySelector('button, [aria-disabled="true"]')).toBeNull();
    expect(within(container).queryByText(/coming soon/i)).toBeNull();
  });
});

describe('ProductLinks gating', () => {
  it('renders every approved production row', () => {
    const rows = toProductionLinkRows(walplayContentFixture, messages, 'Walplay');

    expect(rows.filter((row) => row.status === 'link')).toHaveLength(2);

    renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={rows} />,
    );

    expect(screen.getByRole('link', { name: /GitHub, Walplay/ })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Documentation, Walplay/ })).toBeInTheDocument();
  });

  it('omits a row whose destination is missing or unapproved', () => {
    const unverified = {
      ...waldayContentFixture,
      links: waldayContentFixture.links.map((link) => ({ ...link, href: null })),
    };
    const rows = toProductionLinkRows(unverified, messages, 'Walday');
    const { container } = renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={rows} />,
    );

    expect(rows).toEqual([]);
    expect(container.querySelectorAll('a')).toHaveLength(0);
    expect(container.querySelector('[aria-disabled="true"]')).toBeNull();
  });

  it('renders review example rows as dashed non-link cards', () => {
    const rows = [
      {
        status: 'example' as const,
        id: 'example-link',
        kindLabel: 'Source code',
        label: 'Representative source example',
        description: null,
        icon: 'link' as const,
        marker: 'Review example',
      },
    ];
    const { container } = renderWithProviders(
      <ProductLinks heading={getMessage(messages, 'product.linksHeading')} links={rows} />,
    );

    expect(container.querySelectorAll('a')).toHaveLength(0);
    expect(container.querySelectorAll('li')).toHaveLength(1);
    expect(container.querySelector('[data-link-example="true"]')).not.toBeNull();
    expect(container.querySelector('[data-link-example="true"]')?.textContent).toContain(
      'Representative source example',
    );
  });
});

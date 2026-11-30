import { screen } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { getDetailHref, getProduct, products } from '@/entities/product';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { ProductCard } from '@/shared/ui/ProductCard';
import { renderWithProviders } from '@/test/render';

import type { ProductEntry } from './content';
import { productEntries } from './content';
import { toProductViews } from './presenters';

import { waldayProductFixture } from '@/test/fixtures/products';

const messages = resolveMessages('en');

const entryFrom = (overrides: Partial<ProductEntry> = {}): ProductEntry => ({
  id: waldayProductFixture.id,
  nameKey: waldayProductFixture.nameKey,
  descriptionKey: waldayProductFixture.summaryKey,
  statusKey: waldayProductFixture.statusKey,
  detailHref: getDetailHref(waldayProductFixture),
  visual: null,
  approval: waldayProductFixture.approval,
  ...overrides,
});

describe('landing product presenters', () => {
  it('derives identity, status, and path from the shared catalog', () => {
    for (const entry of productEntries) {
      const product = getProduct(entry.id === 'walday' ? 'walday' : 'walplay');

      expect(entry.nameKey).toBe(product.nameKey);
      expect(entry.statusKey).toBe(product.statusKey);
      expect(entry.detailHref).toBe(getDetailHref(product));
      expect(entry.approval).toEqual(product.approval);
    }

    expect(productEntries.every((entry) => entry.detailHref === null)).toBe(true);
    expect(products.every((product) => product.publication === 'unpublished')).toBe(true);
  });

  it('renders no product views while the shared records are pending', () => {
    expect(toProductViews(productEntries, messages, [])).toEqual([]);
  });

  it('renders an approved card with status parity and no link while unpublished', () => {
    const entry = entryFrom();
    const views = toProductViews([entry], messages, []);

    expect(views).toHaveLength(1);
    expect(views[0]?.status).toBe(getMessage(messages, 'product.capabilityStates.implemented'));
    expect(views[0]?.detailLink).toBeNull();
  });

  it('activates the detail link only for a published destination', () => {
    const entry = entryFrom({ detailHref: '/products/walday' });
    const views = toProductViews([entry], messages, []);

    expect(views[0]?.detailLink).toEqual({
      href: '/products/walday',
      label: getMessage(messages, 'ecosystem.products.walday.name'),
    });
  });

  it('renders no link or disabled substitute on an unpublished card', () => {
    const view = toProductViews([entryFrom()], messages, [])[0];

    if (view === undefined) {
      throw new Error('Expected a product view');
    }

    const { container } = renderWithProviders(
      createElement(ProductCard, {
        name: view.name,
        description: view.description,
        status: view.status,
        detailLink: view.detailLink,
        visual: null,
      }),
    );

    expect(screen.queryByRole('link')).toBeNull();
    expect(container.querySelector('button, [aria-disabled="true"]')).toBeNull();
  });

  it('points the published card link at the approved path', () => {
    const view = toProductViews([entryFrom({ detailHref: '/products/walday' })], messages, [])[0];

    if (view === undefined) {
      throw new Error('Expected a product view');
    }

    renderWithProviders(
      createElement(ProductCard, {
        name: view.name,
        description: view.description,
        status: view.status,
        detailLink: view.detailLink,
        visual: null,
      }),
    );

    const link = screen.getByRole('link', {
      name: getMessage(messages, 'ecosystem.products.walday.name'),
    });
    expect(link).toHaveAttribute('href', '/products/walday');
  });
});

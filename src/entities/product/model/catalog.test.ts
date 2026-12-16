import { describe, expect, it } from 'vitest';

import {
  getDetailHref,
  getProduct,
  getProductByPath,
  getPublishedSibling,
  isApproved,
  isLinkEnabled,
  products,
  publishedProducts,
  type ProductIdentity,
} from './catalog';

const approvedProduct = (overrides: Partial<ProductIdentity> = {}): ProductIdentity => ({
  id: 'walday',
  path: '/products/walday',
  nameKey: 'ecosystem.products.walday.name',
  statusKey: 'product.capabilityStates.implemented',
  summaryKey: 'ecosystem.products.walday.name',
  publication: 'published',
  approval: { status: 'approved', approvalReference: 'WLD-99', notes: null },
  ...overrides,
});

describe('product catalog', () => {
  it('contains exactly two unique product identities', () => {
    expect(products).toHaveLength(2);
    expect(new Set(products.map((product) => product.id)).size).toBe(2);
    expect(new Set(products.map((product) => product.path)).size).toBe(2);
  });

  it('uses the exact approved paths', () => {
    expect(getProduct('walday').path).toBe('/products/walday');
    expect(getProduct('walplay').path).toBe('/products/walplay');
    expect(getProductByPath('/products/walday')?.id).toBe('walday');
    expect(getProductByPath('/products/unknown')).toBeNull();
  });

  it('publishes both products in the order Walplay, Walday with Available status under D-025', () => {
    expect(products.map((product) => product.id)).toEqual(['walplay', 'walday']);
    expect(products.every((product) => product.publication === 'published')).toBe(true);
    expect(
      products.every((product) => product.statusKey === 'ecosystem.availability.available'),
    ).toBe(true);
    expect(
      products.every(
        (product) =>
          product.approval.status === 'approved' &&
          product.approval.approvalReference === 'D-025' &&
          product.approval.notes === null,
      ),
    ).toBe(true);
    expect(publishedProducts()).toHaveLength(2);
  });

  it('exposes landing and sibling links for both published products', () => {
    for (const product of products) {
      expect(isLinkEnabled(product)).toBe(true);
      expect(getDetailHref(product)).toBe(product.path);
      expect(getPublishedSibling(product.id)?.id).not.toBe(product.id);
    }
  });

  it('enables a link only for a published product and selects a published sibling', () => {
    const published = approvedProduct();

    expect(isLinkEnabled(published)).toBe(true);
    expect(getDetailHref(published)).toBe('/products/walday');
    expect(getPublishedSibling('walplay', [published])?.id).toBe('walday');
    expect(getPublishedSibling('walday', [published])).toBeNull();
  });

  it('requires a non-empty approval reference for an approved identity', () => {
    expect(isApproved(approvedProduct().approval)).toBe(true);
    expect(isApproved({ status: 'approved', approvalReference: '  ', notes: null })).toBe(false);
    expect(isApproved({ status: 'pending', approvalReference: 'WLD-1', notes: null })).toBe(false);
  });
});

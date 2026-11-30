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

  it('keeps both products unpublished in construction', () => {
    expect(products.every((product) => product.publication === 'unpublished')).toBe(true);
    expect(publishedProducts()).toEqual([]);
  });

  it('exposes no landing or sibling link while unpublished', () => {
    for (const product of products) {
      expect(isLinkEnabled(product)).toBe(false);
      expect(getDetailHref(product)).toBeNull();
      expect(getPublishedSibling(product.id)).toBeNull();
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

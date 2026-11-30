import { describe, expect, it } from 'vitest';

import { getProduct, products } from '@/entities/product';

import { productContent, productEvidence } from './content';
import {
  areRenderedRecordsApproved,
  derivePublication,
  isMinimumPublishableSetApproved,
  publicationAgreesWithCatalog,
  type PublicationGateInput,
} from './publication';

import {
  approvedEvidence,
  publishedCatalog,
  waldayContentFixture,
  waldayProductFixture,
} from '@/test/fixtures/products';

const completeGates: PublicationGateInput = {
  product: waldayProductFixture,
  content: waldayContentFixture,
  evidence: approvedEvidence,
  designApproved: true,
  chromeFinal: true,
  baseUrl: 'https://walfolio.example.test',
  shareMetadataApproved: true,
  ownerSignOff: true,
};

describe('publication aggregate', () => {
  it('is publishable only when every gate and content record is present', () => {
    expect(isMinimumPublishableSetApproved(waldayProductFixture, waldayContentFixture)).toBe(true);
    expect(areRenderedRecordsApproved(waldayContentFixture, approvedEvidence)).toBe(true);
    expect(derivePublication(completeGates)).toBe(true);
  });

  it('is false while the minimum publishable set is pending', () => {
    const pendingProblem = {
      ...waldayContentFixture,
      problem: {
        key: null,
        approval: { status: 'pending' as const, approvalReference: null, notes: 'WLD-01' },
      },
    };

    expect(isMinimumPublishableSetApproved(waldayProductFixture, pendingProblem)).toBe(false);
    expect(derivePublication({ ...completeGates, content: pendingProblem })).toBe(false);
  });

  it('is false while any Section 13 gate is missing', () => {
    expect(derivePublication({ ...completeGates, designApproved: false })).toBe(false);
    expect(derivePublication({ ...completeGates, chromeFinal: false })).toBe(false);
    expect(derivePublication({ ...completeGates, baseUrl: null })).toBe(false);
    expect(derivePublication({ ...completeGates, shareMetadataApproved: false })).toBe(false);
    expect(derivePublication({ ...completeGates, ownerSignOff: false })).toBe(false);
  });

  it('is false when a rendered claim loses its evidence', () => {
    expect(areRenderedRecordsApproved(waldayContentFixture, [])).toBe(false);
    expect(derivePublication({ ...completeGates, evidence: [] })).toBe(false);
  });

  it('is false when an approved link has no verified destination', () => {
    const unverified = {
      ...waldayContentFixture,
      links: waldayContentFixture.links.map((link) => ({
        ...link,
        href: null,
        lastVerified: null,
      })),
    };

    expect(areRenderedRecordsApproved(unverified, approvedEvidence)).toBe(false);
  });

  it('agrees with the catalog publication flag', () => {
    const walday = getProduct('walday');
    const realPublishable = derivePublication({
      product: walday,
      content: productContent.walday,
      evidence: productEvidence,
      designApproved: false,
      chromeFinal: false,
      baseUrl: null,
      shareMetadataApproved: false,
      ownerSignOff: false,
    });

    expect(walday.publication).toBe('unpublished');
    expect(realPublishable).toBe(false);
    expect(publicationAgreesWithCatalog(walday, realPublishable)).toBe(true);

    const publishedWalday = publishedCatalog.find((product) => product.id === 'walday');
    expect(publishedWalday).toBeDefined();

    if (publishedWalday !== undefined) {
      expect(publicationAgreesWithCatalog(publishedWalday, false)).toBe(false);
      expect(publicationAgreesWithCatalog(publishedWalday, true)).toBe(true);
    }

    expect(products.every((product) => product.publication === 'unpublished')).toBe(true);
  });
});

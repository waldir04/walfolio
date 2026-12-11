import { describe, expect, it } from 'vitest';

import { getProduct, isApproved } from '@/entities/product';
import { derivePublication } from '@/pages/product/model/publication';
import { productContent, productEvidence } from '@/pages/product/model/content';
import { resolveMessages } from '@/shared/i18n/es';

import { toProductionLinkRows } from '@/pages/product/model/presenters';

const messages = resolveMessages('en');

describe('Walday project links and publication contract', () => {
  it('enables the approved GitHub card and keeps the demo pending', () => {
    const source = productContent.walday.links.find((link) => link.kind === 'source');
    const demo = productContent.walday.links.find((link) => link.kind === 'demo');

    expect(source?.href).toBe('https://github.com/waldir04/walday');
    expect(source?.lastVerified).toBe('2026-12-04');
    expect(source === undefined ? false : isApproved(source.approval)).toBe(true);
    expect(source?.newContext).toBe(true);
    expect(demo?.href).toBeNull();
    expect(demo?.lastVerified).toBeNull();
    expect(demo?.approval.status).toBe('pending');

    const rows = toProductionLinkRows(productContent.walday, messages, 'Walday');

    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      status: 'link',
      id: 'walday-link-source',
      cardLabel: 'GitHub',
      description: 'Explore the source code and development history.',
      icon: 'github',
      href: 'https://github.com/waldir04/walday',
      accessibleName: 'GitHub, Walday, opens in a new tab',
    });
  });

  it('keeps approved metadata while the readiness aggregate stays gated by content records', () => {
    const publishable = derivePublication({
      product: getProduct('walday'),
      content: productContent.walday,
      evidence: productEvidence,
      designApproved: true,
      chromeFinal: true,
      baseUrl: 'https://example.test',
      shareMetadataApproved: true,
      ownerSignOff: true,
    });

    expect(productContent.walday.metadata.status).toBe('approved');
    expect(productContent.walday.metadata.approvalReference).toBe('SEO-OD-01');
    expect(getProduct('walday').approval.status).toBe('approved');
    expect(getProduct('walday').approval.approvalReference).toBe('D-018');
    expect(publishable).toBe(false);
  });
});

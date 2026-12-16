import { describe, expect, it } from 'vitest';

import { getProduct, isApproved } from '@/entities/product';
import { derivePublication } from '@/pages/product/model/publication';
import { productContent, productEvidence } from '@/pages/product/model/content';
import { resolveMessages } from '@/shared/i18n/es';

import { toProductionLinkRows } from '@/pages/product/model/presenters';

const messages = resolveMessages('en');

describe('Walday project links and publication contract', () => {
  it('enables the approved GitHub and Live Demo cards', () => {
    const source = productContent.walday.links.find((link) => link.kind === 'source');
    const demo = productContent.walday.links.find((link) => link.kind === 'demo');

    expect(source?.id).toBe('walday-link-source');
    expect(source?.href).toBe('https://github.com/waldir04/walday');
    expect(source?.lastVerified).toBe('2026-12-04');
    expect(source === undefined ? false : isApproved(source.approval)).toBe(true);
    expect(source?.newContext).toBe(true);

    expect(demo?.id).toBe('walday-link-demo');
    expect(demo?.href).toBe('https://walday.waldir04.workers.dev/');
    expect(demo?.lastVerified).toBe('2026-12-15');
    expect(demo?.external).toBe(true);
    expect(demo?.newContext).toBe(true);
    expect(demo?.approval).toEqual({
      status: 'approved',
      approvalReference: 'D-025',
      notes: null,
    });

    const rows = toProductionLinkRows(productContent.walday, messages, 'Walday');

    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({
      status: 'link',
      id: 'walday-link-source',
      cardLabel: 'GitHub',
      description: 'Explore the source code and development history.',
      icon: 'github',
      href: 'https://github.com/waldir04/walday',
      accessibleName: 'GitHub, Walday, opens in a new tab',
    });
    expect(rows[1]).toMatchObject({
      status: 'link',
      id: 'walday-link-demo',
      cardLabel: 'Live Demo',
      description: 'Explore the deployed application.',
      icon: 'globe',
      href: 'https://walday.waldir04.workers.dev/',
      accessibleName: 'Live Demo, Walday, opens in a new tab',
    });
  });

  it('keeps approved metadata while the readiness aggregate requires every gate', () => {
    const input = {
      product: getProduct('walday'),
      content: productContent.walday,
      evidence: productEvidence,
      designApproved: true,
      chromeFinal: true,
      baseUrl: 'https://example.test',
      shareMetadataApproved: true,
      ownerSignOff: true,
    };
    const publishable = derivePublication(input);

    expect(productContent.walday.metadata.status).toBe('approved');
    expect(productContent.walday.metadata.approvalReference).toBe('SEO-OD-01');
    expect(getProduct('walday').approval.status).toBe('approved');
    expect(getProduct('walday').approval.approvalReference).toBe('D-025');
    expect(getProduct('walday').statusKey).toBe('ecosystem.availability.available');
    expect(publishable).toBe(true);
    expect(derivePublication({ ...input, ownerSignOff: false })).toBe(false);
    expect(derivePublication({ ...input, evidence: [] })).toBe(false);
  });
});

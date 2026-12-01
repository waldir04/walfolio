import { describe, expect, it } from 'vitest';

import { getDetailHref, getProduct, products } from '@/entities/product';

import {
  capabilityEntries,
  capabilityCountInRange,
  computeReleaseReady,
  isApproved,
  productEntries,
  releaseReady,
  roleCountInRange,
  roleCountIssue,
  roleEntries,
  type Approval,
  type Asset,
  type CapabilityEntry,
  type ContactDestination,
  type ProductEntry,
  type RoleEntry,
  canApproveRole,
} from './content';
import { pageSections } from './sections';

const approved: Approval = { status: 'approved', approvalReference: 'OQ-99 approved', notes: null };

const roleFixture = (overrides: Partial<RoleEntry> = {}): RoleEntry => {
  const base: RoleEntry = {
    id: 'role-fixture',
    organization: 'Example Org',
    organizationMark: null,
    titleKey: 'experience.heading',
    startDate: { year: 2020, month: 1 },
    endDate: { year: 2021, month: 6 },
    descriptionKey: 'experience.heading',
    technologies: ['TypeScript'],
    approval: approved,
  };

  return { ...base, ...overrides };
};

describe('content records', () => {
  it('has unique ids across capabilities, roles, and products', () => {
    const ids = [
      ...capabilityEntries.map((entry) => entry.id),
      ...roleEntries.map((entry) => entry.id),
      ...productEntries.map((entry) => entry.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the capability count in range and the role count in range', () => {
    expect(capabilityCountInRange(capabilityEntries.length)).toBe(true);
    expect(roleCountInRange(roleEntries.length)).toBe(true);
    expect(roleCountIssue(roleEntries.length)).toBeNull();
  });

  it('rejects a role whose end precedes its start', () => {
    expect(
      canApproveRole(
        roleFixture({ startDate: { year: 2022, month: 6 }, endDate: { year: 2021, month: 1 } }),
      ),
    ).toBe(false);
  });

  it('blocks approval of a role without representable dates or an approved reference', () => {
    expect(canApproveRole(roleFixture({ startDate: null }))).toBe(false);
    expect(canApproveRole(roleFixture({ endDate: null }))).toBe(false);
    expect(
      canApproveRole(
        roleFixture({ approval: { status: 'pending', approvalReference: null, notes: 'OQ-11' } }),
      ),
    ).toBe(false);
    expect(canApproveRole(roleFixture({ organization: null }))).toBe(false);
  });

  it('accepts a complete, approved role', () => {
    expect(canApproveRole(roleFixture())).toBe(true);
  });

  it('requires a non-empty approval reference for an approved record', () => {
    expect(isApproved(approved)).toBe(true);
    expect(isApproved({ status: 'approved', approvalReference: '   ', notes: null })).toBe(false);
    expect(isApproved({ status: 'approved', approvalReference: null, notes: null })).toBe(false);
    expect(isApproved({ status: 'pending', approvalReference: 'OQ-99', notes: null })).toBe(false);
  });

  it('flags more than six roles as an owner-approved adaptation', () => {
    expect(roleCountIssue(6)).toBeNull();
    expect(roleCountIssue(7)).toMatch(/owner-approved adaptation/);
    expect(roleCountInRange(7)).toBe(false);
  });

  it('carries an open-item note on every pending record', () => {
    const pendingRecords = [
      ...capabilityEntries.map((entry) => entry.approval),
      ...roleEntries.map((role) => role.approval),
      ...productEntries.map((product) => product.approval),
    ];

    for (const record of pendingRecords) {
      expect(record.status).toBe('pending');
      expect(record.notes).toMatch(/OQ-/);
    }
  });

  it('is never release-ready while real content, assets, and the base URL are pending', () => {
    expect(releaseReady).toBe(false);
  });

  it('derives product name, status, and detail activation from the shared catalog', () => {
    for (const entry of productEntries) {
      const product = getProduct(entry.id === 'walday' ? 'walday' : 'walplay');

      expect(entry.nameKey).toBe(product.nameKey);
      expect(entry.statusKey).toBe(product.statusKey);
      expect(entry.detailHref).toBe(getDetailHref(product));
      expect(entry.detailHref).toBeNull();
    }

    expect(products.every((product) => product.publication === 'unpublished')).toBe(true);
  });
});

describe('release readiness aggregate', () => {
  const approvedProduct: ProductEntry = {
    id: 'walday',
    nameKey: 'ecosystem.products.walday.name',
    descriptionKey: 'ecosystem.heading',
    statusKey: 'ecosystem.heading',
    detailHref: null,
    visual: null,
    approval: approved,
  };
  const approvedContact: ContactDestination = {
    id: 'contact',
    kind: 'email',
    labelKey: 'header.contactCta',
    href: 'mailto:hello@example.test',
    external: true,
    newContext: false,
    approval: approved,
  };
  const approvedCapability: CapabilityEntry = {
    id: 'capability',
    titleKey: 'skills.heading',
    descriptionKey: 'skills.heading',
    icon: null,
    approval: approved,
  };
  const approvedAsset: Asset = {
    id: 'asset',
    role: 'decorative',
    altKey: null,
    source: 'approved',
    rights: 'owner',
    approvalReference: 'OQ-17',
    aspectRatio: '1 / 1',
    context: 'decoration',
  };

  const approvedContentRecord = {
    id: 'meta-title',
    sectionId: 'meta' as const,
    field: 'meta.title',
    status: 'approved' as const,
    approvalReference: 'OQ-15',
    notes: null,
  };

  const baseInput = {
    content: [approvedContentRecord],
    capabilities: [approvedCapability],
    roles: [roleFixture()],
    products: [approvedProduct],
    contacts: [approvedContact],
    assets: [approvedAsset],
    baseUrl: 'https://walfolio.example.test',
    navResolved: true,
    sectionCount: pageSections.length,
  };

  it('is ready only for a fully approved fixture with all nine sections', () => {
    expect(pageSections).toHaveLength(9);
    expect(computeReleaseReady(baseInput)).toBe(true);
  });

  it('is false when any record, asset, URL, nav, or section count is unresolved', () => {
    expect(computeReleaseReady({ ...baseInput, baseUrl: null })).toBe(false);
    expect(computeReleaseReady({ ...baseInput, navResolved: false })).toBe(false);
    expect(computeReleaseReady({ ...baseInput, sectionCount: 8 })).toBe(false);
    expect(computeReleaseReady({ ...baseInput, sectionCount: 7 })).toBe(false);
    expect(
      computeReleaseReady({ ...baseInput, assets: [{ ...approvedAsset, source: 'pending' }] }),
    ).toBe(false);
    expect(
      computeReleaseReady({
        ...baseInput,
        content: [{ ...approvedContentRecord, status: 'pending' }],
      }),
    ).toBe(false);
    expect(
      computeReleaseReady({
        ...baseInput,
        products: [
          {
            ...approvedProduct,
            approval: { status: 'pending', approvalReference: null, notes: 'OQ-05' },
          },
        ],
      }),
    ).toBe(false);
  });
});

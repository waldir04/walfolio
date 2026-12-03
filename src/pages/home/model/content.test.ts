import { describe, expect, it } from 'vitest';

import { getDetailHref, getProduct, products } from '@/entities/product';

import {
  assets,
  capabilityCountInRange,
  canApproveAchievement,
  canApproveEmployer,
  canApproveProject,
  computeReleaseReady,
  employerEntries,
  EXPECTED_GLOBANT_PROJECTS,
  hasExpectedExperienceStructure,
  isApproved,
  productEntries,
  releaseReady,
  type AchievementEntry,
  type Approval,
  type Asset,
  type CapabilityEntry,
  type ContactDestination,
  type EmployerEntry,
  type ProductEntry,
  type ProjectEntry,
  capabilityEntries,
} from './content';
import { pageSections } from './sections';

const approved: Approval = { status: 'approved', approvalReference: 'OQ-99 approved', notes: null };

const achievementFixture = (
  id: string,
  overrides: Partial<AchievementEntry> = {},
): AchievementEntry => ({
  id,
  titleKey: 'experience.heading',
  descriptionKey: 'experience.heading',
  approval: approved,
  ...overrides,
});

const projectFixture = (
  client: string,
  id: string,
  overrides: Partial<ProjectEntry> = {},
): ProjectEntry => ({
  id,
  client,
  contextKey: 'experience.heading',
  startDate: { year: 2020, month: 1 },
  endDate: { year: 2021, month: 6 },
  technologies: ['TypeScript'],
  responsibilitiesKey: 'experience.heading',
  achievements: [achievementFixture(`${id}-achievement`)],
  approval: approved,
  ...overrides,
});

const employerFixture = (
  organization: string,
  id: string,
  overrides: Partial<EmployerEntry> = {},
): EmployerEntry => ({
  id,
  organization,
  organizationMark: null,
  titleKey: 'experience.heading',
  startDate: { year: 2018, month: 1 },
  endDate: { year: 2022, month: 12 },
  descriptionKey: 'experience.heading',
  technologies: ['TypeScript'],
  projects: [],
  approval: approved,
  ...overrides,
});

const approvedEmployers: readonly EmployerEntry[] = [
  employerFixture('Globant', 'employer-globant', {
    projects: EXPECTED_GLOBANT_PROJECTS.map((client, index) =>
      projectFixture(client, `project-${index + 1}`),
    ),
  }),
  employerFixture('Scotiabank Colpatria', 'employer-scotiabank'),
  employerFixture('Domicilios.com', 'employer-domicilios'),
  employerFixture('Joonik', 'employer-joonik'),
];

describe('content records', () => {
  it('has unique ids across capabilities, employers, projects, achievements, and products', () => {
    const ids = [
      ...capabilityEntries.map((entry) => entry.id),
      ...employerEntries.flatMap((employer) => [
        employer.id,
        ...employer.projects.flatMap((project) => [
          project.id,
          ...project.achievements.map((achievement) => achievement.id),
        ]),
      ]),
      ...productEntries.map((entry) => entry.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps the portrait as the only Hero asset with unchanged pending behavior', () => {
    const heroAssets = assets.filter((asset) => asset.context === 'hero-portrait');

    expect(heroAssets).toHaveLength(1);
    expect(heroAssets[0]?.id).toBe('asset-hero-portrait');
    expect(heroAssets[0]?.source).toBe('pending');
    expect(assets.some((asset) => asset.id === 'asset-hero-brush')).toBe(false);
  });

  it('requires five or six capability cards', () => {
    expect(capabilityCountInRange(5)).toBe(true);
    expect(capabilityCountInRange(6)).toBe(true);
    expect(capabilityCountInRange(4)).toBe(false);
    expect(capabilityCountInRange(7)).toBe(false);
    expect(capabilityEntries).toHaveLength(5);
  });

  it('models four employers with Globant as the only project holder and five engagements', () => {
    expect(hasExpectedExperienceStructure(employerEntries)).toBe(true);

    const globant = employerEntries.find((employer) => employer.organization === 'Globant');
    expect(globant?.projects.map((project) => project.client)).toEqual([
      'Aeroméxico',
      'Pluto TV',
      'Disney Parks',
      'Royal Caribbean',
      'Sportian',
    ]);

    for (const employer of employerEntries.filter(
      (candidate) => candidate.organization !== 'Globant',
    )) {
      expect(employer.projects).toHaveLength(0);
    }
  });

  it('rejects a structure with a non-Globant project or a missing employer', () => {
    const globant = employerEntries.at(0);

    if (globant === undefined) {
      throw new Error('Expected the Globant record.');
    }

    expect(
      hasExpectedExperienceStructure([...employerEntries.slice(1), { ...globant, projects: [] }]),
    ).toBe(false);

    expect(
      hasExpectedExperienceStructure([
        employerFixture('Globant', 'employer-globant', {
          projects: EXPECTED_GLOBANT_PROJECTS.map((client, index) =>
            projectFixture(client, `project-${index + 1}`),
          ),
        }),
        employerFixture('Scotiabank Colpatria', 'employer-scotiabank', {
          projects: [projectFixture('Unexpected client', 'project-unexpected')],
        }),
        employerFixture('Domicilios.com', 'employer-domicilios'),
        employerFixture('Joonik', 'employer-joonik'),
      ]),
    ).toBe(false);
  });

  it('requires approved minimum facts and a valid range for employers', () => {
    expect(canApproveEmployer(employerFixture('Example', 'e1'))).toBe(true);
    expect(
      canApproveEmployer(
        employerFixture('Example', 'e1', {
          startDate: { year: 2022, month: 6 },
          endDate: { year: 2021, month: 1 },
        }),
      ),
    ).toBe(false);
    expect(canApproveEmployer(employerFixture('Example', 'e1', { startDate: null }))).toBe(false);
    expect(canApproveEmployer(employerFixture('Example', 'e1', { organization: null }))).toBe(
      false,
    );
    expect(
      canApproveEmployer(
        employerFixture('Example', 'e1', {
          approval: { status: 'pending', approvalReference: null, notes: 'OQ-11' },
        }),
      ),
    ).toBe(false);
  });

  it('requires approved project and achievement facts', () => {
    expect(canApproveProject(projectFixture('Client', 'p1'))).toBe(true);
    expect(canApproveProject(projectFixture('Client', 'p1', { client: null }))).toBe(false);
    expect(
      canApproveProject(
        projectFixture('Client', 'p1', {
          approval: { status: 'pending', approvalReference: null, notes: 'OQ-11' },
        }),
      ),
    ).toBe(false);
    expect(canApproveAchievement(achievementFixture('a1'))).toBe(true);
    expect(canApproveAchievement(achievementFixture('a1', { descriptionKey: null }))).toBe(false);
  });

  it('requires a non-empty approval reference for an approved record', () => {
    expect(isApproved(approved)).toBe(true);
    expect(isApproved({ status: 'approved', approvalReference: '   ', notes: null })).toBe(false);
    expect(isApproved({ status: 'approved', approvalReference: null, notes: null })).toBe(false);
    expect(isApproved({ status: 'pending', approvalReference: 'OQ-99', notes: null })).toBe(false);
  });

  it('carries an open-item note on every pending production record', () => {
    const pendingRecords = [
      ...capabilityEntries.map((entry) => entry.approval),
      ...employerEntries.flatMap((employer) => [
        employer.approval,
        ...employer.projects.flatMap((project) => [
          project.approval,
          ...project.achievements.map((achievement) => achievement.approval),
        ]),
      ]),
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
    statusKey: 'ecosystem.availability.inDevelopment',
    detailHref: '/products/walday',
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
  const approvedCapabilities: readonly CapabilityEntry[] = Array.from(
    { length: 5 },
    (_, index) => ({
      id: `capability-${index + 1}`,
      titleKey: 'skills.heading',
      descriptionKey: 'skills.heading',
      icon: null,
      technologies: [],
      approval: approved,
    }),
  );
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
    capabilities: approvedCapabilities,
    employers: approvedEmployers,
    products: [approvedProduct],
    contacts: [approvedContact],
    assets: [approvedAsset],
    baseUrl: 'https://walfolio.example.test',
    navResolved: true,
    sectionCount: pageSections.length,
  };

  it('is ready only for a fully approved fixture with all ten sections', () => {
    expect(pageSections).toHaveLength(10);
    expect(computeReleaseReady(baseInput)).toBe(true);
  });

  it('is false when any record, asset, URL, nav, section count, or hierarchy is unresolved', () => {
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
      computeReleaseReady({ ...baseInput, capabilities: approvedCapabilities.slice(0, 4) }),
    ).toBe(false);
    expect(
      computeReleaseReady({
        ...baseInput,
        employers: approvedEmployers.map((employer) =>
          employer.organization === 'Globant' ? { ...employer, projects: [] } : employer,
        ),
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

import { describe, expect, it } from 'vitest';

import { getDetailHref, getProduct, products } from '@/entities/product';

import {
  approvalManifest,
  assets,
  capabilityCountInRange,
  canApproveAchievement,
  canApproveEmployer,
  canApproveProject,
  computeReleaseReady,
  contactDestinations,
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
  location: 'Bogotá, Colombia',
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

  it('wires the approved Hero and About photographs', () => {
    const hero = assets.find((asset) => asset.id === 'asset-hero-portrait');
    const about = assets.find((asset) => asset.id === 'asset-about-photo');

    expect(hero).toMatchObject({
      source: 'approved',
      src: '/images/home/hero-portrait.jpeg',
      aspectRatio: '1 / 1',
      altKey: 'hero.portraitAlt',
    });
    expect(about).toMatchObject({
      source: 'approved',
      src: '/images/home/about-me.jpeg',
      aspectRatio: '3 / 4',
      altKey: 'about.photoAlt',
    });
    expect(assets).toHaveLength(4);
  });

  it('defines exactly six approved capabilities with the six distinct icons', () => {
    expect(capabilityCountInRange(5)).toBe(true);
    expect(capabilityCountInRange(6)).toBe(true);
    expect(capabilityCountInRange(4)).toBe(false);
    expect(capabilityCountInRange(7)).toBe(false);
    expect(capabilityEntries).toHaveLength(6);
    expect(capabilityEntries.every((entry) => isApproved(entry.approval))).toBe(true);
    expect(new Set(capabilityEntries.map((entry) => entry.iconName)).size).toBe(6);

    for (const entry of capabilityEntries) {
      expect(entry).not.toHaveProperty('percentage');
      expect(entry).not.toHaveProperty('level');
      expect(entry.technologies.length).toBeGreaterThan(0);
    }
  });

  it('puts the Full-Stack capability tags in the learning category, not Globant', () => {
    const fullStack = capabilityEntries.find((entry) => entry.id === 'capability-full-stack');
    const globant = employerEntries.find((employer) => employer.organization === 'Globant');

    expect(fullStack?.technologies).toContain('Node.js');
    expect(globant?.technologies).not.toContain('Node.js');
  });

  it('models four approved employers with Globant as the only project holder and five engagements', () => {
    expect(hasExpectedExperienceStructure(employerEntries)).toBe(true);

    const globant = employerEntries.find((employer) => employer.organization === 'Globant');
    expect(globant?.projects.map((project) => project.client)).toEqual([
      'Pluto TV',
      'Aeroméxico',
      'Royal Caribbean',
      'Disney Parks',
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

  it('approves an employer without documented dates but still requires organization and role', () => {
    expect(canApproveEmployer(employerFixture('Example', 'e1'))).toBe(true);
    expect(
      canApproveEmployer(
        employerFixture('Example', 'e1', { startDate: null, endDate: null, location: null }),
      ),
    ).toBe(true);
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

  it('approves a project without documented dates and still requires client and context', () => {
    expect(canApproveProject(projectFixture('Client', 'p1'))).toBe(true);
    expect(
      canApproveProject(projectFixture('Client', 'p1', { startDate: null, endDate: null })),
    ).toBe(true);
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

  it('records the corrected Domicilios.com and Joonik facts', () => {
    const domicilios = employerEntries.find(
      (employer) => employer.organization === 'Domicilios.com',
    );
    const joonik = employerEntries.find((employer) => employer.organization === 'Joonik');

    expect(domicilios?.location).toBe('Bogotá, Colombia');
    expect(domicilios?.startDate).toEqual({ year: 2016, month: 3 });
    expect(domicilios?.endDate).toEqual({ year: 2018, month: 9 });
    expect(joonik?.location).toBe('Barranquilla, Colombia');
  });

  it('records the September 19, 2026 fact only under the Aeroméxico project', () => {
    const aeromexico = employerEntries
      .find((employer) => employer.organization === 'Globant')
      ?.projects.find((project) => project.client === 'Aeroméxico');

    expect(aeromexico?.contextKey).toBe('experience.employers.globant.projects.aeromexico.context');
  });

  it('requires a non-empty approval reference for an approved record', () => {
    expect(isApproved(approved)).toBe(true);
    expect(isApproved({ status: 'approved', approvalReference: '   ', notes: null })).toBe(false);
    expect(isApproved({ status: 'approved', approvalReference: null, notes: null })).toBe(false);
    expect(isApproved({ status: 'pending', approvalReference: 'OQ-99', notes: null })).toBe(false);
  });

  it('keeps only metadata pending while approved content carries a reference', () => {
    const metadata = approvalManifest.filter((record) => record.sectionId === 'meta');
    const content = approvalManifest.filter((record) => record.sectionId !== 'meta');

    expect(metadata.every((record) => record.status === 'pending')).toBe(true);
    expect(content.every((record) => record.status === 'approved')).toBe(true);
    expect(
      content.every(
        (record) => record.approvalReference !== null && record.approvalReference.trim() !== '',
      ),
    ).toBe(true);
  });

  it('is never release-ready while metadata and the base URL are pending', () => {
    expect(releaseReady).toBe(false);
  });

  it('derives the published product order, status, summaries, and detail activation from the catalog', () => {
    expect(products.map((product) => product.id)).toEqual(['walplay', 'walday']);

    for (const entry of productEntries) {
      const product = getProduct(entry.id === 'walday' ? 'walday' : 'walplay');

      expect(entry.nameKey).toBe(product.nameKey);
      expect(entry.statusKey).toBe('ecosystem.availability.functionalPrototype');
      expect(entry.descriptionKey).toBe(product.summaryKey);
      expect(entry.detailHref).toBe(getDetailHref(product));
      expect(entry.detailHref).toBe(`/products/${product.id}`);
      expect(isApproved(entry.approval)).toBe(true);
    }

    expect(products.every((product) => product.publication === 'published')).toBe(true);
  });

  it('exposes exactly the three approved contact destinations with their ranks', () => {
    expect(contactDestinations.map((destination) => destination.href)).toEqual([
      'mailto:waldir04@gmail.com',
      'https://www.linkedin.com/in/waldirmartinez',
      'https://github.com/waldir04',
    ]);
    expect(contactDestinations.map((destination) => destination.rank)).toEqual([
      'primary',
      'primary',
      'complementary',
    ]);
    expect(contactDestinations.every((destination) => isApproved(destination.approval))).toBe(true);
  });
});

describe('release readiness aggregate', () => {
  const approvedProduct: ProductEntry = {
    id: 'walday',
    nameKey: 'ecosystem.products.walday.name',
    descriptionKey: 'ecosystem.heading',
    statusKey: 'ecosystem.availability.functionalPrototype',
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
    rank: 'primary',
    approval: approved,
  };
  const approvedCapabilities: readonly CapabilityEntry[] = Array.from(
    { length: 5 },
    (_, index) => ({
      id: `capability-${index + 1}`,
      titleKey: 'skills.heading',
      descriptionKey: 'skills.heading',
      iconName: 'code-2',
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
    src: '/photo.png',
    srcByLocale: null,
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

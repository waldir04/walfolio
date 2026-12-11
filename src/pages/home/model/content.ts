import { getDetailHref, isApproved, products } from '@/entities/product';
import type { Approval, ApprovalStatus } from '@/entities/product';
import { contactDestinations as contactConfig } from '@/shared/config/contact';
import type { Locale, TranslationKey } from '@/shared/i18n/messages';
import type { DatePoint, DateRangeEnd } from '@/shared/lib/formatDateRange';
import type { CapabilityIconName } from '@/shared/ui/CapabilityIcon';

import type { PageSection } from './sections';
import { pageSections } from './sections';

export type { Approval, ApprovalStatus, CapabilityIconName };
export { isApproved };

/*
 * Page content model and approval manifest.
 *
 * Copy, organizations, roles, dates, products, statuses, destinations, and assets come from the
 * canonical owner-approved sources (`docs/content/home-content-v1.md`, the product content
 * documents, and D-011/D-018/D-019). Null or omitted fields mean "not documented", never "empty
 * value that may be guessed".
 */

export type AssetRef = { readonly id: string };

export type AssetContext =
  | 'wordmark'
  | 'hero-portrait'
  | 'about-photo'
  | 'experience-photo'
  | 'organization-mark'
  | 'capability-icon'
  | 'product-visual'
  | 'social-icon'
  | 'share-image'
  | 'decoration';

export type LocalizedAssetSource = {
  readonly src: string;
  readonly aspectRatio: string;
};

export type Asset = {
  readonly id: string;
  readonly role: 'meaningful' | 'decorative';
  readonly altKey: TranslationKey | null;
  readonly source: 'approved' | 'pending';
  readonly rights: string | null;
  readonly approvalReference: string | null;
  readonly aspectRatio: string;
  readonly context: AssetContext;
  /** Locale-neutral approved path, or null when only per-locale sources exist. */
  readonly src: string | null;
  /** Per-locale source and exact aspect ratio, or null for locale-neutral assets. */
  readonly srcByLocale: Readonly<Record<Locale, LocalizedAssetSource>> | null;
};

export type ApprovedContentRecord = {
  readonly id: string;
  readonly sectionId: PageSection['id'] | 'meta';
  readonly field: string;
  readonly status: ApprovalStatus;
  readonly approvalReference: string | null;
  readonly notes: string | null;
};

export type CapabilityEntry = {
  readonly id: string;
  readonly titleKey: TranslationKey | null;
  readonly descriptionKey: TranslationKey | null;
  readonly iconName: CapabilityIconName | null;
  readonly technologies: readonly string[];
  readonly approval: Approval;
};

export type DevelopmentTools = {
  readonly headingKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly technologies: readonly string[];
  readonly approval: Approval;
};

export type AchievementEntry = {
  readonly id: string;
  readonly titleKey: TranslationKey | null;
  readonly descriptionKey: TranslationKey | null;
  readonly approval: Approval;
};

export type ProjectEntry = {
  readonly id: string;
  readonly client: string | null;
  readonly contextKey: TranslationKey | null;
  readonly startDate?: DatePoint | null;
  readonly endDate?: DateRangeEnd | null;
  readonly technologies: readonly string[];
  readonly responsibilitiesKey: TranslationKey | null;
  readonly achievements: readonly AchievementEntry[];
  readonly approval: Approval;
};

export type EmployerEntry = {
  readonly id: string;
  readonly organization: string | null;
  readonly organizationMark: AssetRef | null;
  readonly titleKey: TranslationKey | null;
  readonly location: string | null;
  readonly startDate?: DatePoint | null;
  readonly endDate?: DateRangeEnd | null;
  readonly descriptionKey: TranslationKey | null;
  readonly technologies: readonly string[];
  readonly projects: readonly ProjectEntry[];
  readonly approval: Approval;
};

/** The required Ecosystem detail action, resolved to a real link or a disabled non-link. */
export type ProductDetailAction =
  | { readonly status: 'published'; readonly href: string; readonly labelKey: TranslationKey }
  | {
      readonly status: 'pending';
      readonly labelKey: TranslationKey;
      readonly comingSoonKey: TranslationKey;
    };

export type ProductEntry = {
  readonly id: string;
  readonly nameKey: TranslationKey | null;
  readonly descriptionKey: TranslationKey | null;
  readonly statusKey: TranslationKey | null;
  readonly detailHref: string | null;
  readonly visual: AssetRef | null;
  readonly approval: Approval;
};

export type ContactDestination = {
  readonly id: string;
  readonly kind: 'email' | 'profile';
  readonly labelKey: TranslationKey;
  readonly href: string;
  readonly external: boolean;
  readonly newContext: boolean;
  readonly rank: 'primary' | 'complementary';
  readonly approval: Approval;
};

const approved = (approvalReference: string): Approval => ({
  status: 'approved',
  approvalReference,
  notes: null,
});

export const MIN_CAPABILITIES = 5;
export const MAX_CAPABILITIES = 6;

/** Capability groups must number five or six when any entry exists. */
export const capabilityCountInRange = (count: number): boolean =>
  count >= MIN_CAPABILITIES && count <= MAX_CAPABILITIES;

/** The four owner-approved employers and the five Globant client engagements. */
export const EXPECTED_EMPLOYER_ORGANIZATIONS = [
  'Globant',
  'Scotiabank Colpatria',
  'Domicilios.com',
  'Joonik',
] as const;

export const GLOBANT_ORGANIZATION = 'Globant';

export const EXPECTED_GLOBANT_PROJECTS = [
  'Pluto TV',
  'Aeroméxico',
  'Royal Caribbean',
  'Disney Parks',
  'Sportian',
] as const;

const hasText = (value: string | null): value is string => value !== null && value.trim() !== '';

/**
 * An employer renders with an approved organization, role title, and approval. Documented dates and
 * location are optional; an undocumented value is omitted rather than inferred.
 */
export const canApproveEmployer = (employer: EmployerEntry): boolean =>
  hasText(employer.organization) && employer.titleKey !== null && isApproved(employer.approval);

/** A project renders with an approved client, context, and approval; dates are optional. */
export const canApproveProject = (project: ProjectEntry): boolean =>
  hasText(project.client) && project.contextKey !== null && isApproved(project.approval);

/** An achievement renders only with approved title and description. */
export const canApproveAchievement = (achievement: AchievementEntry): boolean =>
  achievement.titleKey !== null &&
  achievement.descriptionKey !== null &&
  isApproved(achievement.approval);

/**
 * Structural validation for the approved experience hierarchy: exactly four employers, Globant as
 * the only employer with project sub-levels, five Globant engagements, and achievements that belong
 * to exactly one project.
 */
export const hasExpectedExperienceStructure = (employers: readonly EmployerEntry[]): boolean => {
  const organizations = employers.map((employer) => employer.organization);
  const hasExpectedEmployers =
    organizations.length === EXPECTED_EMPLOYER_ORGANIZATIONS.length &&
    EXPECTED_EMPLOYER_ORGANIZATIONS.every((organization) => organizations.includes(organization));

  if (!hasExpectedEmployers) {
    return false;
  }

  const globant = employers.find((employer) => employer.organization === GLOBANT_ORGANIZATION);
  const nonGlobant = employers.filter((employer) => employer.organization !== GLOBANT_ORGANIZATION);

  if (globant === undefined || nonGlobant.some((employer) => employer.projects.length > 0)) {
    return false;
  }

  const globantClients = globant.projects.map((project) => project.client);
  const hasExpectedProjects =
    globantClients.length === EXPECTED_GLOBANT_PROJECTS.length &&
    EXPECTED_GLOBANT_PROJECTS.every((client) => globantClients.includes(client));

  if (!hasExpectedProjects) {
    return false;
  }

  const achievementIds = employers.flatMap((employer) =>
    employer.projects.flatMap((project) =>
      project.achievements.map((achievement) => achievement.id),
    ),
  );

  return new Set(achievementIds).size === achievementIds.length;
};

const HOME_APPROVAL = 'HOME-CONTENT-V1';

/**
 * Approval manifest for the content surfaces. Metadata stays pending under FR-226; implementing
 * approved Home content updates the records rather than bypassing the gate.
 */
export const approvalManifest: readonly ApprovedContentRecord[] = [
  {
    id: 'meta-title',
    sectionId: 'meta',
    field: 'meta.title',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-15: page title copy pending owner approval.',
  },
  {
    id: 'meta-description',
    sectionId: 'meta',
    field: 'meta.description',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-15: page description pending owner approval.',
  },
  {
    id: 'meta-share',
    sectionId: 'meta',
    field: 'meta.share',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-15/OQ-23: share copy and image pending owner approval.',
  },
  {
    id: 'hero-copy',
    sectionId: 'top',
    field: 'hero.headline, hero.body, hero.githubLabel',
    status: 'approved',
    approvalReference: HOME_APPROVAL,
    notes: null,
  },
  {
    id: 'skills-copy',
    sectionId: 'skills',
    field: 'skills.capabilities, skills.tools',
    status: 'approved',
    approvalReference: HOME_APPROVAL,
    notes: null,
  },
  {
    id: 'about-copy',
    sectionId: 'about',
    field: 'about.body',
    status: 'approved',
    approvalReference: HOME_APPROVAL,
    notes: null,
  },
  {
    id: 'experience-copy',
    sectionId: 'experience',
    field: 'experience.employers',
    status: 'approved',
    approvalReference: HOME_APPROVAL,
    notes: null,
  },
  {
    id: 'ecosystem-copy',
    sectionId: 'ecosystem',
    field: 'ecosystem.products',
    status: 'approved',
    approvalReference: 'D-018',
    notes: null,
  },
  {
    id: 'contact-copy',
    sectionId: 'contact',
    field: 'contact.invitation, contact.destinations',
    status: 'approved',
    approvalReference: 'D-011',
    notes: null,
  },
  {
    id: 'footer-copy',
    sectionId: 'footer',
    field: 'footer.brand, footer.copyright',
    status: 'approved',
    approvalReference: HOME_APPROVAL,
    notes: null,
  },
];

/** Approved production assets: two personal photographs and two locale-specific screenshots. */
export const assets: readonly Asset[] = [
  {
    id: 'asset-hero-portrait',
    role: 'meaningful',
    altKey: 'hero.portraitAlt',
    source: 'approved',
    rights: 'Owner-provided personal photograph; all rights reserved.',
    approvalReference: HOME_APPROVAL,
    aspectRatio: '1 / 1',
    context: 'hero-portrait',
    src: '/images/home/hero-portrait.jpeg',
    srcByLocale: null,
  },
  {
    id: 'asset-about-photo',
    role: 'meaningful',
    altKey: 'about.photoAlt',
    source: 'approved',
    rights: 'Owner-provided personal photograph; all rights reserved.',
    approvalReference: HOME_APPROVAL,
    aspectRatio: '3 / 4',
    context: 'about-photo',
    src: '/images/home/about-me.jpeg',
    srcByLocale: null,
  },
  {
    id: 'asset-walplay-visual',
    role: 'meaningful',
    altKey: 'walplay.gallery.home.alt',
    source: 'approved',
    rights: 'Owner-provided product screenshot; all rights reserved.',
    approvalReference: 'D-018',
    aspectRatio: '1425 / 1892',
    context: 'product-visual',
    src: null,
    srcByLocale: {
      en: { src: '/projects/walplay/en/home.png', aspectRatio: '1425 / 1892' },
      es: { src: '/projects/walplay/es/home.png', aspectRatio: '1425 / 1892' },
    },
  },
  {
    id: 'asset-walday-visual',
    role: 'meaningful',
    altKey: 'walday.gallery.home.alt',
    source: 'approved',
    rights: 'Owner-provided product screenshot; all rights reserved.',
    approvalReference: 'D-018',
    aspectRatio: '1425 / 1495',
    context: 'product-visual',
    src: null,
    srcByLocale: {
      en: { src: '/projects/walday/en/home.png', aspectRatio: '1425 / 1495' },
      es: { src: '/projects/walday/es/home.png', aspectRatio: '1425 / 1527' },
    },
  },
];

/** The six approved capability categories in order, with their conceptual icons and tags. */
export const capabilityEntries: readonly CapabilityEntry[] = [
  {
    id: 'capability-frontend-development',
    titleKey: 'skills.capabilities.frontendDevelopment.title',
    descriptionKey: 'skills.capabilities.frontendDevelopment.description',
    iconName: 'code-2',
    technologies: ['React', 'TypeScript', 'JavaScript', 'Angular'],
    approval: approved(HOME_APPROVAL),
  },
  {
    id: 'capability-frontend-architecture',
    titleKey: 'skills.capabilities.frontendArchitecture.title',
    descriptionKey: 'skills.capabilities.frontendArchitecture.description',
    iconName: 'blocks',
    technologies: [
      'Component Architecture',
      'Feature-Sliced Design (FSD)',
      'Microfrontends',
      'Single-SPA',
    ],
    approval: approved(HOME_APPROVAL),
  },
  {
    id: 'capability-state-management',
    titleKey: 'skills.capabilities.stateManagement.title',
    descriptionKey: 'skills.capabilities.stateManagement.description',
    iconName: 'workflow',
    technologies: ['Redux', 'Redux-Observable', 'RxJS', 'REST APIs', 'GraphQL'],
    approval: approved(HOME_APPROVAL),
  },
  {
    id: 'capability-testing',
    titleKey: 'skills.capabilities.testing.title',
    descriptionKey: 'skills.capabilities.testing.description',
    iconName: 'test-tube',
    technologies: ['Vitest', 'Jest', 'React Testing Library', 'MSW', 'Jasmine'],
    approval: approved(HOME_APPROVAL),
  },
  {
    id: 'capability-performance',
    titleKey: 'skills.capabilities.performance.title',
    descriptionKey: 'skills.capabilities.performance.description',
    iconName: 'gauge',
    technologies: ['Lighthouse', 'React Developer Tools', 'Browser DevTools', 'Web Performance'],
    approval: approved(HOME_APPROVAL),
  },
  {
    id: 'capability-full-stack',
    titleKey: 'skills.capabilities.fullStack.title',
    descriptionKey: 'skills.capabilities.fullStack.description',
    iconName: 'layers',
    technologies: ['Node.js', 'PostgreSQL', 'Backend Fundamentals'],
    approval: approved(HOME_APPROVAL),
  },
];

/** The complementary Development Tools & Practices area, kept outside the six cards. */
export const developmentTools: DevelopmentTools = {
  headingKey: 'skills.tools.heading',
  descriptionKey: 'skills.tools.description',
  technologies: ['Kiro Specs', 'Spec-Driven Development (SDD)'],
  approval: approved(HOME_APPROVAL),
};

const globantProject = (
  id: string,
  client: string,
  contextKey: TranslationKey,
  technologies: readonly string[],
): ProjectEntry => ({
  id,
  client,
  contextKey,
  startDate: null,
  endDate: null,
  technologies,
  responsibilitiesKey: null,
  achievements: [],
  approval: approved(HOME_APPROVAL),
});

/**
 * Four approved employers. Globant nests its five documented client engagements. Undocumented
 * dates and locations stay null and are omitted rather than inferred.
 */
export const employerEntries: readonly EmployerEntry[] = [
  {
    id: 'employer-globant',
    organization: 'Globant',
    organizationMark: null,
    titleKey: 'experience.employers.globant.title',
    location: 'Bogotá, Colombia',
    startDate: { year: 2020, month: 7 },
    endDate: { year: 2026, month: 10 },
    descriptionKey: 'experience.employers.globant.description',
    technologies: [
      'React',
      'TypeScript',
      'JavaScript',
      'Angular',
      'AngularJS',
      'Redux',
      'Kiro Specs',
      'Spec-Driven Development (SDD)',
    ],
    projects: [
      globantProject(
        'globant-project-pluto-tv',
        'Pluto TV',
        'experience.employers.globant.projects.plutoTv.context',
        ['React', 'Redux', 'Redux-Saga', 'Redux-Observable'],
      ),
      globantProject(
        'globant-project-aeromexico',
        'Aeroméxico',
        'experience.employers.globant.projects.aeromexico.context',
        [
          'React 19',
          'TypeScript',
          'Vite',
          'Tailwind CSS',
          'AG Grid',
          'DMN Editor',
          'Zod',
          'React Hook Form',
          'Vitest',
          'React Testing Library',
          'MSW',
          'Kiro Specs',
        ],
      ),
      globantProject(
        'globant-project-royal-caribbean',
        'Royal Caribbean',
        'experience.employers.globant.projects.royalCaribbean.context',
        ['React', 'TypeScript', 'TanStack Virtual'],
      ),
      globantProject(
        'globant-project-disney-parks',
        'Disney Parks',
        'experience.employers.globant.projects.disneyParks.context',
        ['Angular', 'AngularJS', 'JavaScript', 'ServiceNow APIs'],
      ),
      globantProject(
        'globant-project-sportian',
        'Sportian',
        'experience.employers.globant.projects.sportian.context',
        ['React', 'Power BI Embedded'],
      ),
    ],
    approval: approved(HOME_APPROVAL),
  },
  {
    id: 'employer-scotiabank-colpatria',
    organization: 'Scotiabank Colpatria',
    organizationMark: null,
    titleKey: 'experience.employers.scotiabankColpatria.title',
    location: 'Bogotá, Colombia',
    startDate: { year: 2018, month: 9 },
    endDate: { year: 2020, month: 7 },
    descriptionKey: 'experience.employers.scotiabankColpatria.description',
    technologies: [
      'Angular',
      'React',
      'TypeScript',
      'JavaScript',
      'Single-SPA',
      'Microfrontends',
      'RxJS',
      'Sass',
      'Jasmine',
      'Lighthouse',
      'Google Analytics',
    ],
    projects: [],
    approval: approved(HOME_APPROVAL),
  },
  {
    id: 'employer-domicilios-com',
    organization: 'Domicilios.com',
    organizationMark: null,
    titleKey: 'experience.employers.domiciliosCom.title',
    location: 'Bogotá, Colombia',
    startDate: { year: 2016, month: 3 },
    endDate: { year: 2018, month: 9 },
    descriptionKey: 'experience.employers.domiciliosCom.description',
    technologies: [
      'AngularJS',
      'Angular',
      'JavaScript',
      'HTML',
      'Sass',
      'Bootstrap',
      'Socket.IO',
      'Jasmine',
    ],
    projects: [],
    approval: approved(HOME_APPROVAL),
  },
  {
    id: 'employer-joonik',
    organization: 'Joonik',
    organizationMark: null,
    titleKey: 'experience.employers.joonik.title',
    location: 'Barranquilla, Colombia',
    startDate: { year: 2014, month: 6 },
    endDate: { year: 2016, month: 2 },
    descriptionKey: 'experience.employers.joonik.description',
    technologies: [
      'Ruby on Rails',
      'Spine.js',
      'CoffeeScript',
      'Laravel',
      'PHP',
      'AngularJS',
      'Backbone.js',
      'Node.js',
      'CakePHP',
      'Knockout.js',
    ],
    projects: [],
    approval: approved(HOME_APPROVAL),
  },
];

/**
 * Landing product cards derive identity, status, path, and detail-link activation from
 * `entities/product`. Status wording is never duplicated here.
 */
export const productEntries: readonly ProductEntry[] = products.map((product) => ({
  id: product.id,
  nameKey: product.nameKey,
  descriptionKey: product.summaryKey,
  statusKey: product.statusKey,
  detailHref: getDetailHref(product),
  visual: { id: `asset-${product.id}-visual` },
  approval: product.approval,
}));

/** The three approved contact destinations, derived from the shared single source. */
export const contactDestinations: readonly ContactDestination[] = contactConfig.map(
  (destination) => ({
    id: destination.id,
    kind: destination.kind,
    labelKey: destination.labelKey,
    href: destination.href,
    external: destination.external,
    newContext: destination.newContext,
    rank: destination.rank,
    approval: approved('D-011'),
  }),
);

export type ReleaseReadinessInput = {
  readonly content: readonly ApprovedContentRecord[];
  readonly capabilities: readonly CapabilityEntry[];
  readonly employers: readonly EmployerEntry[];
  readonly products: readonly ProductEntry[];
  readonly contacts: readonly ContactDestination[];
  readonly assets: readonly Asset[];
  readonly baseUrl: string | null;
  readonly navResolved: boolean;
  readonly sectionCount: number;
};

/**
 * Derived release aggregate. A green suite is never release approval: the page is ready only when
 * every content record and asset is approved, every role is approvable, and an absolute base URL
 * exists.
 */
export const computeReleaseReady = (input: ReleaseReadinessInput): boolean => {
  const contentApproved = input.content.every(
    (record) => record.status === 'approved' && record.approvalReference?.trim(),
  );
  const assetsApproved = input.assets.every((asset) => asset.source === 'approved');
  const capabilitiesApproved =
    capabilityCountInRange(input.capabilities.length) &&
    input.capabilities.every((entry) => isApproved(entry.approval));
  const employersApproved =
    hasExpectedExperienceStructure(input.employers) &&
    input.employers.every(
      (employer) =>
        canApproveEmployer(employer) &&
        employer.projects.every(
          (project) =>
            canApproveProject(project) && project.achievements.every(canApproveAchievement),
        ),
    );
  const productsApproved = input.products.every((product) => isApproved(product.approval));
  const contactsApproved = input.contacts.every((contact) => isApproved(contact.approval));
  const baseUrlApproved = input.baseUrl !== null;

  return (
    input.sectionCount === pageSections.length &&
    input.navResolved &&
    baseUrlApproved &&
    contentApproved &&
    assetsApproved &&
    capabilitiesApproved &&
    employersApproved &&
    productsApproved &&
    contactsApproved
  );
};

/** The real content model is never release-ready while metadata and the base URL are pending. */
export const releaseReady: boolean = computeReleaseReady({
  content: approvalManifest,
  capabilities: capabilityEntries,
  employers: employerEntries,
  products: productEntries,
  contacts: contactDestinations,
  assets,
  baseUrl: null,
  navResolved: true,
  sectionCount: pageSections.length,
});

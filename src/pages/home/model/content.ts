import { getDetailHref, isApproved, products } from '@/entities/product';
import type { Approval, ApprovalStatus } from '@/entities/product';
import type { TranslationKey } from '@/shared/i18n/messages';
import type { DatePoint, DateRangeEnd } from '@/shared/lib/formatDateRange';
import { assertValidRange } from '@/shared/lib/formatDateRange';

import type { PageSection } from './sections';
import { pageSections } from './sections';

export type { Approval, ApprovalStatus };
export { isApproved };

/*
 * Page content model and approval manifest.
 *
 * No owner copy, organization, role, date, product description, status, destination, or asset is
 * invented here. Records are typed `pending` placeholders with their blocking open item; they
 * render only through `PendingContent`/`AssetSlot` markers. Null fields mean "not yet supplied by
 * the owner", never "empty value that may be guessed".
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

export type Asset = {
  readonly id: string;
  readonly role: 'meaningful' | 'decorative';
  readonly altKey: TranslationKey | null;
  readonly source: 'approved' | 'pending';
  readonly rights: string | null;
  readonly approvalReference: string | null;
  readonly aspectRatio: string;
  readonly context: AssetContext;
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
  readonly icon: AssetRef | null;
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
  readonly startDate: DatePoint | null;
  readonly endDate: DateRangeEnd | null;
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
  readonly startDate: DatePoint | null;
  readonly endDate: DateRangeEnd | null;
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
  readonly approval: Approval;
};

const pendingApproval = (notes: string): Approval => ({
  status: 'pending',
  approvalReference: null,
  notes,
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
  'Aeroméxico',
  'Pluto TV',
  'Disney Parks',
  'Royal Caribbean',
  'Sportian',
] as const;

const hasText = (value: string | null): value is string => value !== null && value.trim() !== '';

const hasValidRange = (startDate: DatePoint | null, endDate: DateRangeEnd | null): boolean => {
  if (startDate === null || endDate === null) {
    return false;
  }

  try {
    assertValidRange({ start: startDate, end: endDate });
    return true;
  } catch {
    return false;
  }
};

/** An employer renders only with approved organization, role title, and valid dates. */
export const canApproveEmployer = (employer: EmployerEntry): boolean =>
  hasText(employer.organization) &&
  employer.titleKey !== null &&
  hasValidRange(employer.startDate, employer.endDate) &&
  isApproved(employer.approval);

/** A project renders only with approved client, context, and valid dates. */
export const canApproveProject = (project: ProjectEntry): boolean =>
  hasText(project.client) &&
  project.contextKey !== null &&
  hasValidRange(project.startDate, project.endDate) &&
  isApproved(project.approval);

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
    field: 'hero.eyebrow, hero.paragraph, hero.actions',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-09: hero copy and CTA labels pending owner approval.',
  },
  {
    id: 'skills-copy',
    sectionId: 'skills',
    field: 'skills.capabilities',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-03: five or six capability groups pending owner approval.',
  },
  {
    id: 'about-copy',
    sectionId: 'about',
    field: 'about.body',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-10: first-person About copy pending owner approval.',
  },
  {
    id: 'experience-copy',
    sectionId: 'experience',
    field: 'experience.employers',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-11: employer roles, dates, projects, and achievements pending owner approval.',
  },
  {
    id: 'ecosystem-copy',
    sectionId: 'ecosystem',
    field: 'ecosystem.products',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-05/OQ-12: product descriptions and status pending owner approval.',
  },
  {
    id: 'contact-copy',
    sectionId: 'contact',
    field: 'contact.invitation, contact.destinations',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-06/OQ-13: invitation and destinations pending owner approval.',
  },
  {
    id: 'footer-copy',
    sectionId: 'footer',
    field: 'footer.line, footer.legal',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-06/OQ-14: footer line, legal wording, and Connect links pending approval.',
  },
];

/** Pending assets for the wordmark, hero, About, Experience, and product visuals. */
export const assets: readonly Asset[] = [
  {
    id: 'asset-wordmark',
    role: 'decorative',
    altKey: null,
    source: 'pending',
    rights: null,
    approvalReference: null,
    aspectRatio: '1 / 1',
    context: 'wordmark',
  },
  {
    id: 'asset-hero-portrait',
    role: 'meaningful',
    altKey: null,
    source: 'pending',
    rights: null,
    approvalReference: null,
    aspectRatio: '3 / 4',
    context: 'hero-portrait',
  },
  {
    id: 'asset-about-photo',
    role: 'meaningful',
    altKey: null,
    source: 'pending',
    rights: null,
    approvalReference: null,
    aspectRatio: '1 / 1',
    context: 'about-photo',
  },
  {
    id: 'asset-experience-photo',
    role: 'meaningful',
    altKey: null,
    source: 'pending',
    rights: null,
    approvalReference: null,
    aspectRatio: '3 / 4',
    context: 'experience-photo',
  },
  {
    id: 'asset-walday-visual',
    role: 'decorative',
    altKey: null,
    source: 'pending',
    rights: null,
    approvalReference: null,
    aspectRatio: '4 / 3',
    context: 'product-visual',
  },
  {
    id: 'asset-walplay-visual',
    role: 'decorative',
    altKey: null,
    source: 'pending',
    rights: null,
    approvalReference: null,
    aspectRatio: '4 / 3',
    context: 'product-visual',
  },
];

/** Five pending capability slots; no capability claim, percentage, or rating is authored. */
export const capabilityEntries: readonly CapabilityEntry[] = [
  {
    id: 'capability-1',
    titleKey: null,
    descriptionKey: null,
    icon: null,
    technologies: [],
    approval: pendingApproval('OQ-03: capability 1 pending owner approval.'),
  },
  {
    id: 'capability-2',
    titleKey: null,
    descriptionKey: null,
    icon: null,
    technologies: [],
    approval: pendingApproval('OQ-03: capability 2 pending owner approval.'),
  },
  {
    id: 'capability-3',
    titleKey: null,
    descriptionKey: null,
    icon: null,
    technologies: [],
    approval: pendingApproval('OQ-03: capability 3 pending owner approval.'),
  },
  {
    id: 'capability-4',
    titleKey: null,
    descriptionKey: null,
    icon: null,
    technologies: [],
    approval: pendingApproval('OQ-03: capability 4 pending owner approval.'),
  },
  {
    id: 'capability-5',
    titleKey: null,
    descriptionKey: null,
    icon: null,
    technologies: [],
    approval: pendingApproval('OQ-03: capability 5 pending owner approval.'),
  },
];

const pendingProject = (client: string, index: number): ProjectEntry => ({
  id: `globant-project-${index + 1}`,
  client,
  contextKey: null,
  startDate: null,
  endDate: null,
  technologies: [],
  responsibilitiesKey: null,
  achievements: [],
  approval: pendingApproval(
    `OQ-11: ${client} project context, period, responsibilities, and achievements pending owner approval.`,
  ),
});

/**
 * Four owner-approved employers. Organization and Globant client names are approved structural
 * facts; role titles, dates, descriptions, responsibilities, and achievements remain pending and
 * are omitted in production until the owner supplies and approves them.
 */
export const employerEntries: readonly EmployerEntry[] = [
  {
    id: 'employer-globant',
    organization: 'Globant',
    organizationMark: null,
    titleKey: null,
    startDate: null,
    endDate: null,
    descriptionKey: null,
    technologies: [],
    projects: EXPECTED_GLOBANT_PROJECTS.map((client, index) => pendingProject(client, index)),
    approval: pendingApproval(
      'OQ-11: Globant role title, dates, and project facts pending owner approval.',
    ),
  },
  {
    id: 'employer-scotiabank-colpatria',
    organization: 'Scotiabank Colpatria',
    organizationMark: null,
    titleKey: null,
    startDate: null,
    endDate: null,
    descriptionKey: null,
    technologies: [],
    projects: [],
    approval: pendingApproval(
      'OQ-11: Scotiabank Colpatria role title and dates pending owner approval.',
    ),
  },
  {
    id: 'employer-domicilios-com',
    organization: 'Domicilios.com',
    organizationMark: null,
    titleKey: null,
    startDate: null,
    endDate: null,
    descriptionKey: null,
    technologies: [],
    projects: [],
    approval: pendingApproval('OQ-11: Domicilios.com role title and dates pending owner approval.'),
  },
  {
    id: 'employer-joonik',
    organization: 'Joonik',
    organizationMark: null,
    titleKey: null,
    startDate: null,
    endDate: null,
    descriptionKey: null,
    technologies: [],
    projects: [],
    approval: pendingApproval('OQ-11: Joonik role title and dates pending owner approval.'),
  },
];

/**
 * Landing product cards derive identity, status, path, and detail-link activation from
 * `entities/product`. The card adds only its pending visual slot; status wording is never
 * duplicated here.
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

/** No contact destination is approved yet; none may be invented (OQ-06/OQ-13). */
export const contactDestinations: readonly ContactDestination[] = [];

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

/** The real, pending content model is never release-ready. */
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

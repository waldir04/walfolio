import type { TranslationKey } from '@/shared/i18n/messages';
import type { DatePoint, DateRangeEnd } from '@/shared/lib/formatDateRange';
import { assertValidRange } from '@/shared/lib/formatDateRange';

import type { PageSection } from './sections';

/*
 * Page content model and approval manifest.
 *
 * No owner copy, organization, role, date, product description, status, destination, or asset is
 * invented here. Records are typed `pending` placeholders with their blocking open item; they
 * render only through `PendingContent`/`AssetSlot` markers. Null fields mean "not yet supplied by
 * the owner", never "empty value that may be guessed".
 */

export type ApprovalStatus = 'pending' | 'approved';

export type Approval = {
  readonly status: ApprovalStatus;
  readonly approvalReference: string | null;
  readonly notes: string | null;
};

export type AssetRef = { readonly id: string };

export type AssetContext =
  | 'wordmark'
  | 'hero-portrait'
  | 'hero-brush'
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
  readonly approval: Approval;
};

export type RoleEntry = {
  readonly id: string;
  readonly organization: string | null;
  readonly organizationMark: AssetRef | null;
  readonly titleKey: TranslationKey | null;
  readonly startDate: DatePoint | null;
  readonly endDate: DateRangeEnd | null;
  readonly descriptionKey: TranslationKey | null;
  readonly technologies: readonly string[];
  readonly approval: Approval;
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

/** True only when a record is approved with a non-empty approval reference. */
export const isApproved = (approval: Approval): boolean =>
  approval.status === 'approved' &&
  approval.approvalReference !== null &&
  approval.approvalReference.trim() !== '';

export const MIN_CAPABILITIES = 3;
export const MAX_CAPABILITIES = 6;
export const MIN_ROLES = 1;
export const MAX_ROLES = 6;

/** Capability groups must number 3–6 when any entry exists. */
export const capabilityCountInRange = (count: number): boolean =>
  count >= MIN_CAPABILITIES && count <= MAX_CAPABILITIES;

/** Roles must number 1–6. */
export const roleCountInRange = (count: number): boolean =>
  count >= MIN_ROLES && count <= MAX_ROLES;

/** More than six roles requires an owner-approved adaptation; a list is never truncated. */
export const roleCountIssue = (count: number): string | null =>
  count > MAX_ROLES
    ? 'More than six roles requires an owner-approved adaptation; roles are never truncated.'
    : null;

/** A role can be approved only when all required, representable fields exist and dates are valid. */
export const canApproveRole = (role: RoleEntry): boolean => {
  if (
    role.organization === null ||
    role.organization.trim() === '' ||
    role.titleKey === null ||
    role.descriptionKey === null ||
    role.startDate === null ||
    role.endDate === null ||
    !isApproved(role.approval)
  ) {
    return false;
  }

  try {
    assertValidRange({ start: role.startDate, end: role.endDate });
    return true;
  } catch {
    return false;
  }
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
    notes: 'OQ-03: 3–6 capability groups pending owner approval.',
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
    field: 'experience.roles',
    status: 'pending',
    approvalReference: null,
    notes: 'OQ-11: roles, organizations, and dates pending owner approval.',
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
    id: 'asset-hero-brush',
    role: 'decorative',
    altKey: null,
    source: 'pending',
    rights: null,
    approvalReference: null,
    aspectRatio: '1 / 1',
    context: 'hero-brush',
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

/** Three pending capability slots; no capability claim, percentage, or rating is authored. */
export const capabilityEntries: readonly CapabilityEntry[] = [
  {
    id: 'capability-1',
    titleKey: null,
    descriptionKey: null,
    icon: null,
    approval: pendingApproval('OQ-03: capability 1 pending owner approval.'),
  },
  {
    id: 'capability-2',
    titleKey: null,
    descriptionKey: null,
    icon: null,
    approval: pendingApproval('OQ-03: capability 2 pending owner approval.'),
  },
  {
    id: 'capability-3',
    titleKey: null,
    descriptionKey: null,
    icon: null,
    approval: pendingApproval('OQ-03: capability 3 pending owner approval.'),
  },
];

/** Two pending role slots; organization, title, description, and dates are owner-supplied. */
export const roleEntries: readonly RoleEntry[] = [
  {
    id: 'role-1',
    organization: null,
    organizationMark: null,
    titleKey: null,
    startDate: null,
    endDate: null,
    descriptionKey: null,
    technologies: [],
    approval: pendingApproval(
      'OQ-11: role 1 organization, title, and dates pending owner approval.',
    ),
  },
  {
    id: 'role-2',
    organization: null,
    organizationMark: null,
    titleKey: null,
    startDate: null,
    endDate: null,
    descriptionKey: null,
    technologies: [],
    approval: pendingApproval(
      'OQ-11: role 2 organization, title, and dates pending owner approval.',
    ),
  },
];

/** Exactly Walday and Walplay; descriptions, status, and detail destinations are pending. */
export const productEntries: readonly ProductEntry[] = [
  {
    id: 'walday',
    nameKey: 'ecosystem.products.walday.name',
    descriptionKey: null,
    statusKey: null,
    detailHref: null,
    visual: { id: 'asset-walday-visual' },
    approval: pendingApproval('OQ-05/OQ-12: Walday description and status pending owner approval.'),
  },
  {
    id: 'walplay',
    nameKey: 'ecosystem.products.walplay.name',
    descriptionKey: null,
    statusKey: null,
    detailHref: null,
    visual: { id: 'asset-walplay-visual' },
    approval: pendingApproval(
      'OQ-05/OQ-12: Walplay description and status pending owner approval.',
    ),
  },
];

/** No contact destination is approved yet; none may be invented (OQ-06/OQ-13). */
export const contactDestinations: readonly ContactDestination[] = [];

export type ReleaseReadinessInput = {
  readonly content: readonly ApprovedContentRecord[];
  readonly capabilities: readonly CapabilityEntry[];
  readonly roles: readonly RoleEntry[];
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
  const capabilitiesApproved = input.capabilities.every((entry) => isApproved(entry.approval));
  const rolesApproved = input.roles.every(canApproveRole);
  const productsApproved = input.products.every((product) => isApproved(product.approval));
  const contactsApproved = input.contacts.every((contact) => isApproved(contact.approval));
  const baseUrlApproved = input.baseUrl !== null;

  return (
    input.sectionCount === 8 &&
    input.navResolved &&
    baseUrlApproved &&
    contentApproved &&
    assetsApproved &&
    capabilitiesApproved &&
    rolesApproved &&
    productsApproved &&
    contactsApproved
  );
};

/** The real, pending content model is never release-ready. */
export const releaseReady: boolean = computeReleaseReady({
  content: approvalManifest,
  capabilities: capabilityEntries,
  roles: roleEntries,
  products: productEntries,
  contacts: contactDestinations,
  assets,
  baseUrl: null,
  navResolved: true,
  sectionCount: 8,
});

import { isApproved, type Approval, type EvidenceRecord, type ProductId } from '@/entities/product';
import type { PageMetadata } from '@/shared/config/site';
import { pageMetadata } from '@/shared/config/site';
import type { TranslationKey } from '@/shared/i18n/messages';

/**
 * Product detail records.
 *
 * Every copy value, claim, link, and asset is approval-gated. Pending records carry a null key,
 * href, or evidence id and an open-item note; they never render as final copy. Approved records
 * require a non-empty approval reference, and approved claims require resolvable evidence.
 */

export type LocalizedCopy = {
  readonly key: TranslationKey | null;
  readonly approval: Approval;
};

export type ArchitectureNode = {
  readonly id: string;
  readonly labelKey: TranslationKey;
  readonly descriptionKey: TranslationKey | null;
};

export type ArchitectureEdge = {
  readonly from: string;
  readonly to: string;
  readonly labelKey: TranslationKey | null;
};

export type ArchitectureDiagram = {
  readonly id: string;
  readonly titleKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly nodes: readonly ArchitectureNode[];
  readonly edges: readonly ArchitectureEdge[];
  readonly evidenceId: string | null;
  readonly approval: Approval;
};

export type CapabilityState = 'implemented' | 'in-progress' | 'planned';

export type CapabilityClaim = {
  readonly id: string;
  readonly state: CapabilityState;
  readonly titleKey: TranslationKey | null;
  readonly descriptionKey: TranslationKey | null;
  readonly evidenceId: string | null;
  readonly approval: Approval;
};

export type TechnicalKind = 'stack' | 'architecture' | 'challenge';

export type TechnicalRecord = {
  readonly id: string;
  readonly kind: TechnicalKind;
  readonly labelKey: TranslationKey | null;
  readonly bodyKey: TranslationKey | null;
  /** Optional localized category for stack records; absence preserves the flat list. */
  readonly categoryKey?: TranslationKey | null;
  readonly evidenceId: string | null;
  readonly approval: Approval;
};

export type ProcessRecord = {
  readonly id: string;
  readonly titleKey: TranslationKey | null;
  readonly bodyKey: TranslationKey | null;
  readonly artifactLinkId: string | null;
  readonly evidenceId: string | null;
  readonly approval: Approval;
};

export type ProjectLinkKind = 'source' | 'demo' | 'docs' | 'other';

export type ProjectLink = {
  readonly id: string;
  readonly kind: ProjectLinkKind;
  readonly labelKey: TranslationKey;
  /** Optional descriptive visible label; falls back to `labelKey` when absent. */
  readonly displayLabelKey?: TranslationKey | null;
  readonly href: string | null;
  readonly external: boolean;
  readonly newContext: boolean;
  readonly lastVerified: string | null;
  readonly approval: Approval;
};

export type MediaAsset = {
  readonly id: string;
  readonly role: 'meaningful' | 'decorative';
  readonly src: string | null;
  readonly altKey: TranslationKey | null;
  readonly captionKey: TranslationKey | null;
  readonly rights: string | null;
  readonly aspectRatio: string;
  readonly approval: Approval;
};

export type ScreenshotRole = 'primary' | 'secondary';

export type ScreenshotItem = {
  readonly id: string;
  readonly role: ScreenshotRole;
  readonly src: string | null;
  readonly altKey: TranslationKey | null;
  readonly captionKey: TranslationKey | null;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly loading: 'lazy' | 'eager';
  readonly rights: string | null;
  readonly personalDataRedacted: boolean;
  /** Optional responsive raster source; omitted for SVG or single-size sources. */
  readonly srcSet?: string;
  readonly sizes?: string;
  readonly approval: Approval;
};

/** A related set of screenshots that justifies a labeled carousel. */
export type GallerySequence = {
  readonly id: string;
  readonly labelKey: TranslationKey;
  readonly itemIds: readonly string[];
  readonly carouselJustified: boolean;
  readonly approval: Approval;
};

export type ProductDetailContent = {
  readonly id: ProductId;
  readonly editorialDescription: LocalizedCopy | null;
  readonly problem: LocalizedCopy | null;
  readonly audience: LocalizedCopy | null;
  readonly overview: LocalizedCopy | null;
  readonly capabilities: readonly CapabilityClaim[];
  readonly architectureDiagram: ArchitectureDiagram | null;
  readonly technical: readonly TechnicalRecord[];
  readonly process: readonly ProcessRecord[];
  readonly links: readonly ProjectLink[];
  readonly media: MediaAsset | null;
  readonly screenshots: readonly ScreenshotItem[];
  readonly gallerySequences: readonly GallerySequence[];
  readonly metadata: PageMetadata;
  readonly approval: Approval;
};

const pending = (notes: string): Approval => ({
  status: 'pending',
  approvalReference: null,
  notes,
});

const pendingCopy = (notes: string): LocalizedCopy => ({
  key: null,
  approval: pending(notes),
});

const waldayContent: ProductDetailContent = {
  id: 'walday',
  editorialDescription: pendingCopy('WLD-11: Walday editorial description pending owner approval.'),
  problem: pendingCopy('WLD-01: Walday problem statement pending owner approval.'),
  audience: pendingCopy('WLD-02: Walday audience statement pending verification and approval.'),
  overview: pendingCopy('WLD-03: Walday overview copy pending owner approval.'),
  capabilities: [
    {
      id: 'walday-capability-1',
      state: 'planned',
      titleKey: null,
      descriptionKey: null,
      evidenceId: null,
      approval: pending('WLD-04: Walday capability claim pending evidence and owner approval.'),
    },
  ],
  architectureDiagram: null,
  technical: [
    {
      id: 'walday-technical-1',
      kind: 'stack',
      labelKey: null,
      bodyKey: null,
      evidenceId: null,
      approval: pending('WLD-05: Walday stack record pending documentation and owner approval.'),
    },
    {
      id: 'walday-technical-2',
      kind: 'architecture',
      labelKey: null,
      bodyKey: null,
      evidenceId: null,
      approval: pending(
        'WLD-06: Walday architecture record pending documentation and owner approval.',
      ),
    },
  ],
  process: [
    {
      id: 'walday-process-1',
      titleKey: null,
      bodyKey: null,
      artifactLinkId: null,
      evidenceId: null,
      approval: pending('WLD-07: Walday process record pending approved artifacts.'),
    },
  ],
  links: [
    {
      id: 'walday-link-source',
      kind: 'source',
      labelKey: 'product.linkKinds.source',
      href: null,
      external: true,
      newContext: true,
      lastVerified: null,
      approval: pending(
        'WLD-08: Walday source destination pending owner approval and verification.',
      ),
    },
    {
      id: 'walday-link-demo',
      kind: 'demo',
      labelKey: 'product.linkKinds.demo',
      href: null,
      external: true,
      newContext: true,
      lastVerified: null,
      approval: pending('WLD-09: Walday demo destination pending approval; no demo is assumed.'),
    },
  ],
  media: null,
  screenshots: [],
  gallerySequences: [],
  metadata: pageMetadata.walday,
  approval: pending('WLD-10: Walday introduction and minimum publishable set pending sign-off.'),
};

const walplayContent: ProductDetailContent = {
  id: 'walplay',
  editorialDescription: pendingCopy(
    'WLP-11: Walplay editorial description pending owner approval.',
  ),
  problem: pendingCopy('WLP-01: Walplay problem statement pending owner approval.'),
  audience: pendingCopy('WLP-02: Walplay audience statement pending verification and approval.'),
  overview: pendingCopy('WLP-03: Walplay overview copy pending owner approval.'),
  capabilities: [
    {
      id: 'walplay-capability-1',
      state: 'planned',
      titleKey: null,
      descriptionKey: null,
      evidenceId: null,
      approval: pending('WLP-04: Walplay capability claim pending evidence and owner approval.'),
    },
  ],
  architectureDiagram: null,
  technical: [
    {
      id: 'walplay-technical-1',
      kind: 'stack',
      labelKey: null,
      bodyKey: null,
      evidenceId: null,
      approval: pending('WLP-05: Walplay stack record pending documentation and owner approval.'),
    },
    {
      id: 'walplay-technical-2',
      kind: 'architecture',
      labelKey: null,
      bodyKey: null,
      evidenceId: null,
      approval: pending(
        'WLP-06: Walplay architecture record pending documentation and owner approval.',
      ),
    },
  ],
  process: [
    {
      id: 'walplay-process-1',
      titleKey: null,
      bodyKey: null,
      artifactLinkId: null,
      evidenceId: null,
      approval: pending('WLP-07: Walplay process record pending approved artifacts.'),
    },
  ],
  links: [
    {
      id: 'walplay-link-source',
      kind: 'source',
      labelKey: 'product.linkKinds.source',
      href: null,
      external: true,
      newContext: true,
      lastVerified: null,
      approval: pending(
        'WLP-08: Walplay source destination pending owner approval and verification.',
      ),
    },
    {
      id: 'walplay-link-demo',
      kind: 'demo',
      labelKey: 'product.linkKinds.demo',
      href: null,
      external: true,
      newContext: true,
      lastVerified: null,
      approval: pending('WLP-09: Walplay demo destination pending approval; no demo is assumed.'),
    },
  ],
  media: null,
  screenshots: [],
  gallerySequences: [],
  metadata: pageMetadata.walplay,
  approval: pending('WLP-10: Walplay introduction and minimum publishable set pending sign-off.'),
};

export const productContent: Readonly<Record<ProductId, ProductDetailContent>> = {
  walday: waldayContent,
  walplay: walplayContent,
};

/** No evidence record exists before any claim is approved. */
export const productEvidence: readonly EvidenceRecord[] = [];

/** Structural interface labels are approved English text; Spanish labels remain owner-gated. */
export type StructuralLabelRecord = {
  readonly id: string;
  readonly fields: readonly TranslationKey[];
  readonly status: 'approved' | 'pending';
  readonly notes: string;
};

export const structuralLabelRecords: readonly StructuralLabelRecord[] = [
  {
    id: 'product-region-labels',
    fields: [
      'product.overviewHeading',
      'product.galleryHeading',
      'product.featuresHeading',
      'product.challengeHeading',
      'product.audienceHeading',
      'product.technicalHeading',
      'product.architectureNodesLabel',
      'product.architectureEdgesLabel',
      'product.architectureConnectionLabel',
      'product.processHeading',
      'product.processStepLabel',
      'product.linksHeading',
      'product.siblingHeading',
      'product.siblingExplorePrefix',
      'product.backToEcosystem',
    ],
    status: 'approved',
    notes:
      'Permitted structural labels (A-010). Spanish translations of these keys require owner approval under D-010 before they are authored.',
  },
  {
    id: 'product-state-labels',
    fields: [
      'product.capabilityStates.implemented',
      'product.capabilityStates.in-progress',
      'product.capabilityStates.planned',
    ],
    status: 'approved',
    notes:
      'Textual capability state labels. Spanish translations require owner approval before authoring.',
  },
  {
    id: 'product-link-kind-labels',
    fields: [
      'product.linkKinds.source',
      'product.linkKinds.demo',
      'product.linkKinds.docs',
      'product.linkKinds.other',
    ],
    status: 'approved',
    notes:
      'Visible link-kind labels. Spanish translations require owner approval before authoring.',
  },
  {
    id: 'not-found-labels',
    fields: ['notFound.heading', 'notFound.description', 'notFound.backToPortfolio'],
    status: 'approved',
    notes:
      'Not-found interface copy. Spanish translations require owner approval before authoring.',
  },
];

/** Approved copy is renderable only with an approved reference and a non-null key. */
export const isApprovedCopy = (
  copy: LocalizedCopy | null,
): copy is LocalizedCopy & { key: TranslationKey } =>
  copy !== null && copy.key !== null && isApproved(copy.approval);

/** Evidence resolves only when the id is present in the approved evidence set. */
export const resolvesEvidence = (
  evidenceId: string | null,
  evidence: readonly EvidenceRecord[],
): boolean => evidenceId !== null && evidence.some((record) => record.id === evidenceId);

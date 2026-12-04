import { isApproved, type Approval, type EvidenceRecord, type ProductId } from '@/entities/product';
import type { PageMetadata } from '@/shared/config/site';
import { pageMetadata } from '@/shared/config/site';
import type { Locale, TranslationKey } from '@/shared/i18n/messages';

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
  /** True when the relationship is reciprocal (request/response or read/write). */
  readonly bidirectional?: boolean;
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

export type ScreenshotSize = {
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
};

export type ScreenshotItem = {
  readonly id: string;
  readonly role: ScreenshotRole;
  /** Fallback/monolingual source for preview, Walplay, and legacy fixtures. */
  readonly src: string | null;
  /** Locale-specific production sources; when present they take precedence over `src`. */
  readonly srcByLocale?: Readonly<Partial<Record<Locale, string>>>;
  /** Locale-specific declared dimensions; when present they take precedence over the defaults. */
  readonly sizeByLocale?: Readonly<Partial<Record<Locale, ScreenshotSize>>>;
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

const approved = (reference: string): Approval => ({
  status: 'approved',
  approvalReference: reference,
  notes: null,
});

const waldayContent: ProductDetailContent = {
  id: 'walday',
  editorialDescription: {
    key: 'walday.intro.description',
    approval: approved('v1.1'),
  },
  problem: {
    key: 'walday.intro.problem',
    approval: approved('v1.1'),
  },
  audience: {
    key: 'walday.intro.audience',
    approval: approved('v1.1'),
  },
  overview: {
    key: 'walday.overview.body',
    approval: approved('v1.1'),
  },
  capabilities: [
    {
      id: 'walday-cap-task-management',
      state: 'implemented',
      titleKey: 'walday.capabilities.task-management.title',
      descriptionKey: 'walday.capabilities.task-management.description',
      evidenceId: 'walday-evidence-task-management',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-commitment-management',
      state: 'implemented',
      titleKey: 'walday.capabilities.commitment-management.title',
      descriptionKey: 'walday.capabilities.commitment-management.description',
      evidenceId: 'walday-evidence-commitment-management',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-daily-agenda',
      state: 'implemented',
      titleKey: 'walday.capabilities.daily-agenda.title',
      descriptionKey: 'walday.capabilities.daily-agenda.description',
      evidenceId: 'walday-evidence-daily-agenda',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-available-time',
      state: 'implemented',
      titleKey: 'walday.capabilities.available-time.title',
      descriptionKey: 'walday.capabilities.available-time.description',
      evidenceId: 'walday-evidence-available-time',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-planning-suggestions',
      state: 'implemented',
      titleKey: 'walday.capabilities.planning-suggestions.title',
      descriptionKey: 'walday.capabilities.planning-suggestions.description',
      evidenceId: 'walday-evidence-planning-suggestions',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-weather',
      state: 'implemented',
      titleKey: 'walday.capabilities.weather.title',
      descriptionKey: 'walday.capabilities.weather.description',
      evidenceId: 'walday-evidence-weather',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-preferences',
      state: 'implemented',
      titleKey: 'walday.capabilities.preferences.title',
      descriptionKey: 'walday.capabilities.preferences.description',
      evidenceId: 'walday-evidence-preferences',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-bilingual',
      state: 'implemented',
      titleKey: 'walday.capabilities.bilingual.title',
      descriptionKey: 'walday.capabilities.bilingual.description',
      evidenceId: 'walday-evidence-bilingual',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-authentication',
      state: 'planned',
      titleKey: 'walday.capabilities.authentication.title',
      descriptionKey: 'walday.capabilities.authentication.description',
      evidenceId: 'walday-evidence-authentication',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-cap-cloud-pwa',
      state: 'planned',
      titleKey: 'walday.capabilities.cloud-pwa.title',
      descriptionKey: 'walday.capabilities.cloud-pwa.description',
      evidenceId: 'walday-evidence-cloud-pwa',
      approval: approved('v1.1'),
    },
  ],
  architectureDiagram: {
    id: 'walday-architecture',
    titleKey: 'walday.architecture.title',
    descriptionKey: 'walday.architecture.description',
    nodes: [
      {
        id: 'frontend',
        labelKey: 'walday.architecture.nodes.frontend.label',
        descriptionKey: 'walday.architecture.nodes.frontend.description',
      },
      {
        id: 'storage',
        labelKey: 'walday.architecture.nodes.storage.label',
        descriptionKey: 'walday.architecture.nodes.storage.description',
      },
      {
        id: 'express',
        labelKey: 'walday.architecture.nodes.express.label',
        descriptionKey: 'walday.architecture.nodes.express.description',
      },
      {
        id: 'openMeteo',
        labelKey: 'walday.architecture.nodes.openMeteo.label',
        descriptionKey: 'walday.architecture.nodes.openMeteo.description',
      },
    ],
    edges: [
      {
        from: 'frontend',
        to: 'storage',
        labelKey: 'walday.architecture.edges.frontendStorage',
        bidirectional: true,
      },
      {
        from: 'frontend',
        to: 'express',
        labelKey: 'walday.architecture.edges.frontendExpress',
        bidirectional: true,
      },
      {
        from: 'express',
        to: 'openMeteo',
        labelKey: 'walday.architecture.edges.expressOpenMeteo',
        bidirectional: true,
      },
    ],
    evidenceId: 'walday-evidence-architecture',
    approval: approved('v1.1'),
  },
  technical: [
    {
      id: 'walday-tech-frontend',
      kind: 'stack',
      labelKey: 'walday.technical.frontend.label',
      bodyKey: null,
      categoryKey: 'walday.technical.categories.frontend',
      evidenceId: 'walday-evidence-tech-frontend',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-tech-backend',
      kind: 'stack',
      labelKey: 'walday.technical.backend.label',
      bodyKey: null,
      categoryKey: 'walday.technical.categories.backend',
      evidenceId: 'walday-evidence-tech-backend',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-tech-architecture',
      kind: 'architecture',
      labelKey: 'walday.technical.architecture.label',
      bodyKey: 'walday.technical.architecture.body',
      evidenceId: 'walday-evidence-tech-architecture',
      approval: approved('v1.1'),
    },
  ],
  process: [
    {
      id: 'walday-process-discovery',
      titleKey: 'walday.process.discovery.title',
      bodyKey: 'walday.process.discovery.body',
      artifactLinkId: null,
      evidenceId: 'walday-evidence-process-discovery',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-process-design',
      titleKey: 'walday.process.design.title',
      bodyKey: 'walday.process.design.body',
      artifactLinkId: null,
      evidenceId: 'walday-evidence-process-design',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-process-development',
      titleKey: 'walday.process.development.title',
      bodyKey: 'walday.process.development.body',
      artifactLinkId: null,
      evidenceId: 'walday-evidence-process-development',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-process-testing',
      titleKey: 'walday.process.testing.title',
      bodyKey: 'walday.process.testing.body',
      artifactLinkId: null,
      evidenceId: 'walday-evidence-process-testing',
      approval: approved('v1.1'),
    },
  ],
  links: [
    {
      id: 'walday-link-source',
      kind: 'source',
      labelKey: 'product.linkKinds.source',
      href: 'https://github.com/waldir04/walday',
      external: true,
      newContext: true,
      lastVerified: '2026-12-04',
      approval: approved('v1.1'),
    },
    {
      id: 'walday-link-demo',
      kind: 'demo',
      labelKey: 'product.linkKinds.demo',
      href: null,
      external: true,
      newContext: true,
      lastVerified: null,
      approval: pending(
        'v1.1: Walday live demo pending a real deployment; no destination is assumed.',
      ),
    },
  ],
  media: null,
  screenshots: [
    {
      id: 'walday-shot-home',
      role: 'primary',
      src: '/projects/walday/en/home.png',
      srcByLocale: {
        en: '/projects/walday/en/home.png',
        es: '/projects/walday/es/home.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 1495, aspectRatio: '1425 / 1495' },
        es: { width: 1425, height: 1527, aspectRatio: '1425 / 1527' },
      },
      altKey: 'walday.gallery.home.alt',
      captionKey: 'walday.gallery.home.caption',
      width: 1425,
      height: 1495,
      aspectRatio: '1425 / 1495',
      loading: 'eager',
      rights: 'Owner-provided Walday product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.1'),
    },
    {
      id: 'walday-shot-tasks',
      role: 'secondary',
      src: '/projects/walday/en/tasks.png',
      srcByLocale: {
        en: '/projects/walday/en/tasks.png',
        es: '/projects/walday/es/tasks.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 1265, aspectRatio: '1425 / 1265' },
        es: { width: 1425, height: 1265, aspectRatio: '1425 / 1265' },
      },
      altKey: 'walday.gallery.tasks.alt',
      captionKey: 'walday.gallery.tasks.caption',
      width: 1425,
      height: 1265,
      aspectRatio: '1425 / 1265',
      loading: 'lazy',
      rights: 'Owner-provided Walday product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.1'),
    },
    {
      id: 'walday-shot-commitments',
      role: 'secondary',
      src: '/projects/walday/en/commitments.png',
      srcByLocale: {
        en: '/projects/walday/en/commitments.png',
        es: '/projects/walday/es/commitments.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 1157, aspectRatio: '1425 / 1157' },
        es: { width: 1425, height: 1177, aspectRatio: '1425 / 1177' },
      },
      altKey: 'walday.gallery.commitments.alt',
      captionKey: 'walday.gallery.commitments.caption',
      width: 1425,
      height: 1157,
      aspectRatio: '1425 / 1157',
      loading: 'lazy',
      rights: 'Owner-provided Walday product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.1'),
    },
    {
      id: 'walday-shot-settings',
      role: 'secondary',
      src: '/projects/walday/en/settings.png',
      srcByLocale: {
        en: '/projects/walday/en/settings.png',
        es: '/projects/walday/es/settings.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 1441, aspectRatio: '1425 / 1441' },
        es: { width: 1425, height: 1521, aspectRatio: '1425 / 1521' },
      },
      altKey: 'walday.gallery.settings.alt',
      captionKey: 'walday.gallery.settings.caption',
      width: 1425,
      height: 1441,
      aspectRatio: '1425 / 1441',
      loading: 'lazy',
      rights: 'Owner-provided Walday product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.1'),
    },
  ],
  gallerySequences: [],
  metadata: pageMetadata.walday,
  approval: approved('v1.1'),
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

const waldayEvidence = (id: string, subjectId: string, section: string): EvidenceRecord => ({
  id,
  subjectId,
  source: `docs/content/walday-content-v1.md v1.1 (${section})`,
  verifiedOn: '2026-12-04',
  approvalReference: 'v1.1',
});

/** Approved evidence backing every rendered Walday claim. */
export const productEvidence: readonly EvidenceRecord[] = [
  waldayEvidence('walday-evidence-task-management', 'walday-cap-task-management', '§6'),
  waldayEvidence('walday-evidence-commitment-management', 'walday-cap-commitment-management', '§6'),
  waldayEvidence('walday-evidence-daily-agenda', 'walday-cap-daily-agenda', '§6'),
  waldayEvidence('walday-evidence-available-time', 'walday-cap-available-time', '§6'),
  waldayEvidence('walday-evidence-planning-suggestions', 'walday-cap-planning-suggestions', '§6'),
  waldayEvidence('walday-evidence-weather', 'walday-cap-weather', '§6'),
  waldayEvidence('walday-evidence-preferences', 'walday-cap-preferences', '§6'),
  waldayEvidence('walday-evidence-bilingual', 'walday-cap-bilingual', '§6'),
  waldayEvidence('walday-evidence-authentication', 'walday-cap-authentication', '§6'),
  waldayEvidence('walday-evidence-cloud-pwa', 'walday-cap-cloud-pwa', '§6'),
  waldayEvidence('walday-evidence-tech-frontend', 'walday-tech-frontend', '§6.2'),
  waldayEvidence('walday-evidence-tech-backend', 'walday-tech-backend', '§6.2'),
  waldayEvidence('walday-evidence-tech-architecture', 'walday-tech-architecture', '§7'),
  waldayEvidence('walday-evidence-architecture', 'walday-architecture', '§7'),
  waldayEvidence('walday-evidence-process-discovery', 'walday-process-discovery', '§8'),
  waldayEvidence('walday-evidence-process-design', 'walday-process-design', '§8'),
  waldayEvidence('walday-evidence-process-development', 'walday-process-development', '§8'),
  waldayEvidence('walday-evidence-process-testing', 'walday-process-testing', '§8'),
];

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

/**
 * Resolves a screenshot source for the active locale. When a locale map is present, only the exact
 * active-locale entry is valid; a missing entry resolves to `null` and never to `src` or another
 * locale. Legacy records without a map keep their monolingual `src`.
 */
export const resolveScreenshotSrc = (item: ScreenshotItem, locale: Locale): string | null =>
  item.srcByLocale === undefined ? item.src : (item.srcByLocale[locale] ?? null);

/** Resolves declared screenshot dimensions for the active locale, with the base size as fallback. */
export const resolveScreenshotSize = (item: ScreenshotItem, locale: Locale): ScreenshotSize =>
  item.sizeByLocale?.[locale] ?? {
    width: item.width,
    height: item.height,
    aspectRatio: item.aspectRatio,
  };

/** Evidence resolves only when the id is present in the approved evidence set. */
export const resolvesEvidence = (
  evidenceId: string | null,
  evidence: readonly EvidenceRecord[],
): boolean => evidenceId !== null && evidence.some((record) => record.id === evidenceId);

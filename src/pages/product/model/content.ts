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

export type CapabilityState = 'implemented' | 'planned' | 'exploration';

/** Opt-in gallery viewer behaviour. `fit` preserves the shared full-image mode. */
export type LightboxPresentation = 'fit' | 'width-scroll-zoom';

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
  /** Optional card primary label; takes precedence over `displayLabelKey` and `labelKey`. */
  readonly cardLabelKey?: TranslationKey | null;
  /** Optional visible card description; omitted when absent. */
  readonly descriptionKey?: TranslationKey | null;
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
  /** Approved process introduction rendered before the ordered stages; `null` omits it. */
  readonly processIntro: LocalizedCopy | null;
  /** Approved Explore Wal Ecosystem copy; rendered even without a sibling detail link. */
  readonly ecosystem: LocalizedCopy | null;
  readonly capabilities: readonly CapabilityClaim[];
  readonly architectureDiagram: ArchitectureDiagram | null;
  readonly technical: readonly TechnicalRecord[];
  readonly process: readonly ProcessRecord[];
  readonly links: readonly ProjectLink[];
  readonly media: MediaAsset | null;
  readonly screenshots: readonly ScreenshotItem[];
  readonly gallerySequences: readonly GallerySequence[];
  /** Viewer behaviour for this product's gallery. */
  readonly galleryPresentation: LightboxPresentation;
  readonly metadata: PageMetadata;
  readonly approval: Approval;
};

const pending = (notes: string): Approval => ({
  status: 'pending',
  approvalReference: null,
  notes,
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
  processIntro: {
    key: 'walday.process.intro',
    approval: approved('spec-011:2026-12-07'),
  },
  ecosystem: {
    key: 'walday.ecosystem',
    approval: approved('spec-011:2026-12-07'),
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
      cardLabelKey: 'product.linkCards.github.label',
      descriptionKey: 'product.linkCards.github.description',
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
      cardLabelKey: 'product.linkCards.demo.label',
      descriptionKey: 'product.linkCards.demo.description',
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
  galleryPresentation: 'width-scroll-zoom',
  metadata: pageMetadata.walday,
  approval: approved('v1.1'),
};

const walplayContent: ProductDetailContent = {
  id: 'walplay',
  editorialDescription: {
    key: 'walplay.intro.description',
    approval: approved('v1.0'),
  },
  problem: {
    key: 'walplay.intro.problem',
    approval: approved('v1.0'),
  },
  audience: {
    key: 'walplay.intro.audience',
    approval: approved('v1.0'),
  },
  overview: {
    key: 'walplay.overview.body',
    approval: approved('v1.0'),
  },
  processIntro: {
    key: 'walplay.process.intro',
    approval: approved('v1.0'),
  },
  ecosystem: {
    key: 'walplay.ecosystem',
    approval: approved('v1.0'),
  },
  capabilities: [
    {
      id: 'walplay-cap-discovery',
      state: 'implemented',
      titleKey: 'walplay.capabilities.movie-tv-discovery.title',
      descriptionKey: 'walplay.capabilities.movie-tv-discovery.description',
      evidenceId: 'walplay-evidence-cap-discovery',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-category-browsing',
      state: 'implemented',
      titleKey: 'walplay.capabilities.category-browsing.title',
      descriptionKey: 'walplay.capabilities.category-browsing.description',
      evidenceId: 'walplay-evidence-cap-category-browsing',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-unified-search',
      state: 'implemented',
      titleKey: 'walplay.capabilities.unified-search.title',
      descriptionKey: 'walplay.capabilities.unified-search.description',
      evidenceId: 'walplay-evidence-cap-unified-search',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-title-details',
      state: 'implemented',
      titleKey: 'walplay.capabilities.detailed-title-information.title',
      descriptionKey: 'walplay.capabilities.detailed-title-information.description',
      evidenceId: 'walplay-evidence-cap-title-details',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-streaming-availability',
      state: 'implemented',
      titleKey: 'walplay.capabilities.streaming-availability.title',
      descriptionKey: 'walplay.capabilities.streaming-availability.description',
      evidenceId: 'walplay-evidence-cap-streaming-availability',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-guest-collections',
      state: 'implemented',
      titleKey: 'walplay.capabilities.guest-collections.title',
      descriptionKey: 'walplay.capabilities.guest-collections.description',
      evidenceId: 'walplay-evidence-cap-guest-collections',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-trailers',
      state: 'implemented',
      titleKey: 'walplay.capabilities.promotional-trailers.title',
      descriptionKey: 'walplay.capabilities.promotional-trailers.description',
      evidenceId: 'walplay-evidence-cap-trailers',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-recommendations',
      state: 'implemented',
      titleKey: 'walplay.capabilities.discovery-recommendations.title',
      descriptionKey: 'walplay.capabilities.discovery-recommendations.description',
      evidenceId: 'walplay-evidence-cap-recommendations',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-responsive',
      state: 'implemented',
      titleKey: 'walplay.capabilities.responsive-experience.title',
      descriptionKey: 'walplay.capabilities.responsive-experience.description',
      evidenceId: 'walplay-evidence-cap-responsive',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-bilingual',
      state: 'implemented',
      titleKey: 'walplay.capabilities.bilingual-experience.title',
      descriptionKey: 'walplay.capabilities.bilingual-experience.description',
      evidenceId: 'walplay-evidence-cap-bilingual',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-accessibility',
      state: 'implemented',
      titleKey: 'walplay.capabilities.accessibility-foundations.title',
      descriptionKey: 'walplay.capabilities.accessibility-foundations.description',
      evidenceId: 'walplay-evidence-cap-accessibility',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-provider-attribution',
      state: 'implemented',
      titleKey: 'walplay.capabilities.provider-attribution.title',
      descriptionKey: 'walplay.capabilities.provider-attribution.description',
      evidenceId: 'walplay-evidence-cap-provider-attribution',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-accounts',
      state: 'planned',
      titleKey: 'walplay.capabilities.user-accounts.title',
      descriptionKey: 'walplay.capabilities.user-accounts.description',
      evidenceId: 'walplay-evidence-cap-accounts',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-preferences',
      state: 'planned',
      titleKey: 'walplay.capabilities.user-preferences.title',
      descriptionKey: 'walplay.capabilities.user-preferences.description',
      evidenceId: 'walplay-evidence-cap-preferences',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-cap-live-tv',
      state: 'exploration',
      titleKey: 'walplay.capabilities.live-tv.title',
      descriptionKey: 'walplay.capabilities.live-tv.description',
      evidenceId: 'walplay-evidence-cap-live-tv',
      approval: approved('v1.0'),
    },
  ],
  technical: [
    {
      id: 'walplay-tech-frontend',
      kind: 'stack',
      labelKey: 'walplay.technical.frontend.label',
      bodyKey: null,
      categoryKey: 'walplay.technical.categories.frontend',
      evidenceId: 'walplay-evidence-tech-frontend',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-tech-backend',
      kind: 'stack',
      labelKey: 'walplay.technical.backend.label',
      bodyKey: null,
      categoryKey: 'walplay.technical.categories.backend',
      evidenceId: 'walplay-evidence-tech-backend',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-tech-architecture',
      kind: 'architecture',
      labelKey: 'walplay.technical.architecture.label',
      bodyKey: 'walplay.technical.architecture.body',
      evidenceId: 'walplay-evidence-tech-architecture',
      approval: approved('v1.0'),
    },
  ],
  architectureDiagram: {
    id: 'walplay-architecture',
    titleKey: 'walplay.architecture.title',
    descriptionKey: 'walplay.architecture.description',
    nodes: [
      {
        id: 'frontend',
        labelKey: 'walplay.architecture.nodes.frontend.label',
        descriptionKey: 'walplay.architecture.nodes.frontend.description',
      },
      {
        id: 'storage',
        labelKey: 'walplay.architecture.nodes.storage.label',
        descriptionKey: 'walplay.architecture.nodes.storage.description',
      },
      {
        id: 'express',
        labelKey: 'walplay.architecture.nodes.express.label',
        descriptionKey: 'walplay.architecture.nodes.express.description',
      },
      {
        id: 'tmdb',
        labelKey: 'walplay.architecture.nodes.tmdb.label',
        descriptionKey: 'walplay.architecture.nodes.tmdb.description',
      },
      {
        id: 'youtube',
        labelKey: 'walplay.architecture.nodes.youtube.label',
        descriptionKey: 'walplay.architecture.nodes.youtube.description',
      },
    ],
    edges: [
      {
        from: 'frontend',
        to: 'storage',
        labelKey: 'walplay.architecture.edges.frontendStorage',
        bidirectional: true,
      },
      {
        from: 'frontend',
        to: 'express',
        labelKey: 'walplay.architecture.edges.frontendExpress',
        bidirectional: true,
      },
      {
        from: 'express',
        to: 'tmdb',
        labelKey: 'walplay.architecture.edges.expressTmdb',
        bidirectional: true,
      },
      {
        from: 'frontend',
        to: 'youtube',
        labelKey: 'walplay.architecture.edges.frontendYoutube',
        bidirectional: false,
      },
    ],
    evidenceId: 'walplay-evidence-architecture',
    approval: approved('v1.0'),
  },
  process: [
    {
      id: 'walplay-process-discovery',
      titleKey: 'walplay.process.discovery.title',
      bodyKey: 'walplay.process.discovery.body',
      artifactLinkId: null,
      evidenceId: 'walplay-evidence-process-discovery',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-process-design',
      titleKey: 'walplay.process.design.title',
      bodyKey: 'walplay.process.design.body',
      artifactLinkId: null,
      evidenceId: 'walplay-evidence-process-design',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-process-development',
      titleKey: 'walplay.process.development.title',
      bodyKey: 'walplay.process.development.body',
      artifactLinkId: null,
      evidenceId: 'walplay-evidence-process-development',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-process-testing',
      titleKey: 'walplay.process.testing.title',
      bodyKey: 'walplay.process.testing.body',
      artifactLinkId: null,
      evidenceId: 'walplay-evidence-process-testing',
      approval: approved('v1.0'),
    },
  ],
  links: [
    {
      id: 'walplay-link-source',
      kind: 'source',
      labelKey: 'product.linkKinds.source',
      cardLabelKey: 'product.linkCards.github.label',
      descriptionKey: 'product.linkCards.github.description',
      href: 'https://github.com/waldir04/walplay',
      external: true,
      newContext: true,
      lastVerified: '2026-12-07',
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-link-demo',
      kind: 'demo',
      labelKey: 'product.linkKinds.demo',
      cardLabelKey: 'product.linkCards.demo.label',
      descriptionKey: 'product.linkCards.demo.description',
      href: null,
      external: true,
      newContext: true,
      lastVerified: null,
      approval: pending('WLP-09: Walplay demo destination pending approval; no demo is assumed.'),
    },
  ],
  media: null,
  screenshots: [
    {
      id: 'walplay-shot-home',
      role: 'primary',
      src: '/projects/walplay/en/home.png',
      srcByLocale: {
        en: '/projects/walplay/en/home.png',
        es: '/projects/walplay/es/home.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 1892, aspectRatio: '1425 / 1892' },
        es: { width: 1425, height: 1892, aspectRatio: '1425 / 1892' },
      },
      altKey: 'walplay.gallery.home.alt',
      captionKey: 'walplay.gallery.home.caption',
      width: 1425,
      height: 1892,
      aspectRatio: '1425 / 1892',
      loading: 'eager',
      rights: 'Owner-provided Walplay product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-shot-browse',
      role: 'secondary',
      src: '/projects/walplay/en/browse.png',
      srcByLocale: {
        en: '/projects/walplay/en/browse.png',
        es: '/projects/walplay/es/browse.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 5887, aspectRatio: '1425 / 5887' },
        es: { width: 1425, height: 5935, aspectRatio: '1425 / 5935' },
      },
      altKey: 'walplay.gallery.browse.alt',
      captionKey: 'walplay.gallery.browse.caption',
      width: 1425,
      height: 5887,
      aspectRatio: '1425 / 5887',
      loading: 'lazy',
      rights: 'Owner-provided Walplay product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-shot-search',
      role: 'secondary',
      src: '/projects/walplay/en/search.png',
      srcByLocale: {
        en: '/projects/walplay/en/search.png',
        es: '/projects/walplay/es/search.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 2357, aspectRatio: '1425 / 2357' },
        es: { width: 1425, height: 2357, aspectRatio: '1425 / 2357' },
      },
      altKey: 'walplay.gallery.search.alt',
      captionKey: 'walplay.gallery.search.caption',
      width: 1425,
      height: 2357,
      aspectRatio: '1425 / 2357',
      loading: 'lazy',
      rights: 'Owner-provided Walplay product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-shot-saved',
      role: 'secondary',
      src: '/projects/walplay/en/saved.png',
      srcByLocale: {
        en: '/projects/walplay/en/saved.png',
        es: '/projects/walplay/es/saved.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 1351, aspectRatio: '1425 / 1351' },
        es: { width: 1425, height: 1351, aspectRatio: '1425 / 1351' },
      },
      altKey: 'walplay.gallery.saved.alt',
      captionKey: 'walplay.gallery.saved.caption',
      width: 1425,
      height: 1351,
      aspectRatio: '1425 / 1351',
      loading: 'lazy',
      rights: 'Owner-provided Walplay product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-shot-settings',
      role: 'secondary',
      src: '/projects/walplay/en/settings.png',
      srcByLocale: {
        en: '/projects/walplay/en/settings.png',
        es: '/projects/walplay/es/settings.png',
      },
      sizeByLocale: {
        en: { width: 1440, height: 900, aspectRatio: '1440 / 900' },
        es: { width: 1440, height: 900, aspectRatio: '1440 / 900' },
      },
      altKey: 'walplay.gallery.settings.alt',
      captionKey: 'walplay.gallery.settings.caption',
      width: 1440,
      height: 900,
      aspectRatio: '1440 / 900',
      loading: 'lazy',
      rights: 'Owner-provided Walplay product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-shot-details',
      role: 'secondary',
      src: '/projects/walplay/en/details.png',
      srcByLocale: {
        en: '/projects/walplay/en/details.png',
        es: '/projects/walplay/es/details.png',
      },
      sizeByLocale: {
        en: { width: 1425, height: 5610, aspectRatio: '1425 / 5610' },
        es: { width: 1425, height: 5582, aspectRatio: '1425 / 5582' },
      },
      altKey: 'walplay.gallery.details.alt',
      captionKey: 'walplay.gallery.details.caption',
      width: 1425,
      height: 5610,
      aspectRatio: '1425 / 5610',
      loading: 'lazy',
      rights: 'Owner-provided Walplay product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.0'),
    },
    {
      id: 'walplay-shot-details-trailer',
      role: 'secondary',
      src: '/projects/walplay/en/details_trailer.png',
      srcByLocale: {
        en: '/projects/walplay/en/details_trailer.png',
        es: '/projects/walplay/es/details_trailer.png',
      },
      sizeByLocale: {
        en: { width: 1440, height: 900, aspectRatio: '1440 / 900' },
        es: { width: 1440, height: 900, aspectRatio: '1440 / 900' },
      },
      altKey: 'walplay.gallery.details_trailer.alt',
      captionKey: 'walplay.gallery.details_trailer.caption',
      width: 1440,
      height: 900,
      aspectRatio: '1440 / 900',
      loading: 'lazy',
      rights: 'Owner-provided Walplay product capture; approved for publication in the case study.',
      personalDataRedacted: true,
      approval: approved('v1.0'),
    },
  ],
  gallerySequences: [],
  galleryPresentation: 'width-scroll-zoom',
  metadata: pageMetadata.walplay,
  approval: approved('v1.0'),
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
const waldayEvidenceRecords: readonly EvidenceRecord[] = [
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

const walplayEvidence = (id: string, subjectId: string, section: string): EvidenceRecord => ({
  id,
  subjectId,
  source: `docs/content/walplay-content-en-v1.md v1.0 (${section})`,
  verifiedOn: '2026-12-07',
  approvalReference: 'v1.0',
});

/** Approved evidence backing every rendered Walplay claim. */
export const productEvidence: readonly EvidenceRecord[] = [
  ...waldayEvidenceRecords,
  walplayEvidence('walplay-evidence-tech-frontend', 'walplay-tech-frontend', '§7'),
  walplayEvidence('walplay-evidence-tech-backend', 'walplay-tech-backend', '§7'),
  walplayEvidence('walplay-evidence-tech-architecture', 'walplay-tech-architecture', '§7'),
  walplayEvidence('walplay-evidence-architecture', 'walplay-architecture', '§7'),
  walplayEvidence('walplay-evidence-process-discovery', 'walplay-process-discovery', '§8'),
  walplayEvidence('walplay-evidence-process-design', 'walplay-process-design', '§8'),
  walplayEvidence('walplay-evidence-process-development', 'walplay-process-development', '§8'),
  walplayEvidence('walplay-evidence-process-testing', 'walplay-process-testing', '§8'),
  walplayEvidence('walplay-evidence-cap-discovery', 'walplay-cap-discovery', '§6'),
  walplayEvidence('walplay-evidence-cap-category-browsing', 'walplay-cap-category-browsing', '§6'),
  walplayEvidence('walplay-evidence-cap-unified-search', 'walplay-cap-unified-search', '§6'),
  walplayEvidence('walplay-evidence-cap-title-details', 'walplay-cap-title-details', '§6'),
  walplayEvidence('walplay-evidence-cap-guest-collections', 'walplay-cap-guest-collections', '§6'),
  walplayEvidence('walplay-evidence-cap-responsive', 'walplay-cap-responsive', '§6'),
  walplayEvidence('walplay-evidence-cap-bilingual', 'walplay-cap-bilingual', '§6'),
  walplayEvidence('walplay-evidence-cap-accessibility', 'walplay-cap-accessibility', '§6'),
  walplayEvidence(
    'walplay-evidence-cap-provider-attribution',
    'walplay-cap-provider-attribution',
    '§6',
  ),
  walplayEvidence(
    'walplay-evidence-cap-streaming-availability',
    'walplay-cap-streaming-availability',
    '§6',
  ),
  walplayEvidence('walplay-evidence-cap-trailers', 'walplay-cap-trailers', '§6'),
  walplayEvidence('walplay-evidence-cap-recommendations', 'walplay-cap-recommendations', '§6'),
  walplayEvidence('walplay-evidence-cap-accounts', 'walplay-cap-accounts', '§6'),
  walplayEvidence('walplay-evidence-cap-preferences', 'walplay-cap-preferences', '§6'),
  walplayEvidence('walplay-evidence-cap-live-tv', 'walplay-cap-live-tv', '§6'),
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
      'product.capabilityStates.planned',
      'product.capabilityStates.exploration',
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

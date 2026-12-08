import type { EvidenceRecord, ProductIdentity, ProductId } from '@/entities/product';
import type { ProductDetailContent } from '@/pages/product/model/content';

/**
 * Approved test fixtures. These records exist only for tests: they are never imported by
 * production modules, never shipped in a chunk, and are not evidence of owner approval.
 */

const approved = (reference: string) => ({
  status: 'approved' as const,
  approvalReference: reference,
  notes: null,
});

const approvedCopy = (key: string, reference: string) => ({
  key,
  approval: approved(reference),
});

export const approvedEvidence: readonly EvidenceRecord[] = [
  {
    id: 'evidence-walday-1',
    subjectId: 'walday-capability-1',
    source: 'Approved implementation record',
    verifiedOn: '2026-11-30',
    approvalReference: 'WLD-E1',
  },
  {
    id: 'evidence-walday-2',
    subjectId: 'walday-capability-2',
    source: 'Approved planning record',
    verifiedOn: '2026-11-30',
    approvalReference: 'WLD-E2',
  },
  {
    id: 'evidence-walday-3',
    subjectId: 'walday-technical-1',
    source: 'Approved architecture record',
    verifiedOn: '2026-11-30',
    approvalReference: 'WLD-E3',
  },
  {
    id: 'evidence-walday-4',
    subjectId: 'walday-process-1',
    source: 'Approved process record',
    verifiedOn: '2026-11-30',
    approvalReference: 'WLD-E4',
  },
  {
    id: 'evidence-walplay-1',
    subjectId: 'walplay-capability-1',
    source: 'Approved implementation record',
    verifiedOn: '2026-11-30',
    approvalReference: 'WLP-E1',
  },
  {
    id: 'evidence-walplay-2',
    subjectId: 'walplay-technical-1',
    source: 'Approved architecture record',
    verifiedOn: '2026-11-30',
    approvalReference: 'WLP-E2',
  },
  {
    id: 'evidence-walplay-3',
    subjectId: 'walplay-process-1',
    source: 'Approved process record',
    verifiedOn: '2026-11-30',
    approvalReference: 'WLP-E3',
  },
];

const screenshot = (
  id: string,
  role: 'primary' | 'secondary',
  approvalReference: string,
  loading: 'lazy' | 'eager',
) => ({
  id,
  role,
  src: `/media/${id}.png`,
  altKey: 'product.overviewHeading',
  captionKey: 'product.capabilityStates.implemented',
  width: 1200,
  height: 800,
  aspectRatio: '3 / 2',
  loading,
  rights: 'Owner-approved fixture capture',
  personalDataRedacted: true,
  srcSet: `/media/${id}-640.png 640w, /media/${id}-1200.png 1200w`,
  sizes: '(min-width: 768px) 50vw, 100vw',
  approval: approved(approvalReference),
});

const waldayProduct: ProductIdentity = {
  id: 'walday',
  path: '/products/walday',
  nameKey: 'ecosystem.products.walday.name',
  statusKey: 'product.capabilityStates.implemented',
  summaryKey: 'product.overviewHeading',
  publication: 'unpublished',
  approval: approved('WLD-13'),
};

const walplayProduct: ProductIdentity = {
  id: 'walplay',
  path: '/products/walplay',
  nameKey: 'ecosystem.products.walplay.name',
  statusKey: 'product.capabilityStates.implemented',
  summaryKey: 'product.overviewHeading',
  publication: 'unpublished',
  approval: approved('WLP-13'),
};

const waldayContent: ProductDetailContent = {
  id: 'walday',
  editorialDescription: approvedCopy('product.featuresHeading', 'WLD-EDITORIAL'),
  problem: approvedCopy('product.overviewHeading', 'WLD-01'),
  audience: approvedCopy('product.capabilityStates.planned', 'WLD-02'),
  overview: approvedCopy('product.overviewHeading', 'WLD-03'),
  processIntro: null,
  ecosystem: null,
  capabilities: [
    {
      id: 'walday-capability-1',
      state: 'implemented',
      titleKey: 'product.featuresHeading',
      descriptionKey: 'product.capabilityStates.implemented',
      evidenceId: 'evidence-walday-1',
      approval: approved('WLD-04'),
    },
    {
      id: 'walday-capability-2',
      state: 'planned',
      titleKey: 'product.technicalKinds.architecture',
      descriptionKey: 'product.capabilityStates.planned',
      evidenceId: 'evidence-walday-2',
      approval: approved('WLD-04b'),
    },
  ],
  architectureDiagram: {
    id: 'walday-architecture',
    titleKey: 'product.technicalKinds.architecture',
    descriptionKey: 'product.technicalHeading',
    nodes: [
      { id: 'client', labelKey: 'product.featuresHeading', descriptionKey: null },
      { id: 'service', labelKey: 'product.technicalKinds.stack', descriptionKey: null },
    ],
    edges: [{ from: 'client', to: 'service', labelKey: 'product.architectureConnectionLabel' }],
    evidenceId: 'evidence-walday-3',
    approval: approved('WLD-DIAGRAM'),
  },
  technical: [
    {
      id: 'walday-technical-1',
      kind: 'stack',
      labelKey: 'product.technicalKinds.stack',
      bodyKey: null,
      evidenceId: 'evidence-walday-3',
      approval: approved('WLD-05'),
    },
    {
      id: 'walday-technical-2',
      kind: 'architecture',
      labelKey: 'product.technicalKinds.architecture',
      bodyKey: 'product.technicalHeading',
      evidenceId: 'evidence-walday-3',
      approval: approved('WLD-06'),
    },
  ],
  process: [
    {
      id: 'walday-process-1',
      titleKey: 'product.processHeading',
      bodyKey: 'product.overviewHeading',
      artifactLinkId: 'walday-link-source',
      evidenceId: 'evidence-walday-4',
      approval: approved('WLD-07'),
    },
  ],
  links: [
    {
      id: 'walday-link-source',
      kind: 'source',
      labelKey: 'product.linkKinds.source',
      cardLabelKey: 'product.linkCards.github.label',
      descriptionKey: 'product.linkCards.github.description',
      href: 'https://example.test/walday/source',
      external: true,
      newContext: true,
      lastVerified: '2026-11-30',
      approval: approved('WLD-08'),
    },
  ],
  media: {
    id: 'walday-media',
    role: 'meaningful',
    src: '/media/walday.png',
    altKey: 'product.overviewHeading',
    captionKey: 'product.capabilityStates.planned',
    rights: 'Owner-approved capture',
    aspectRatio: '4 / 3',
    approval: approved('WLD-11'),
  },
  screenshots: [screenshot('walday-shot-1', 'primary', 'WLD-SHOT-1', 'eager')],
  gallerySequences: [],
  galleryPresentation: 'fit',
  metadata: {
    titleKey: 'meta.title',
    descriptionKey: 'product.overviewHeading',
    share: {
      titleKey: 'meta.title',
      descriptionKey: 'product.overviewHeading',
      image: null,
    },
    status: 'approved',
    approvalReference: 'WLD-12',
    path: '/products/walday',
    robots: 'noindex',
  },
  approval: approved('WLD-10'),
};

const walplayContent: ProductDetailContent = {
  id: 'walplay',
  editorialDescription: null,
  problem: approvedCopy('product.overviewHeading', 'WLP-01'),
  audience: null,
  overview: null,
  processIntro: null,
  ecosystem: null,
  capabilities: [
    {
      id: 'walplay-capability-1',
      state: 'implemented',
      titleKey: 'product.featuresHeading',
      descriptionKey: 'product.capabilityStates.implemented',
      evidenceId: 'evidence-walplay-1',
      approval: approved('WLP-04'),
    },
  ],
  architectureDiagram: null,
  technical: [
    {
      id: 'walplay-technical-1',
      kind: 'architecture',
      labelKey: 'product.technicalKinds.architecture',
      bodyKey: 'product.technicalHeading',
      evidenceId: 'evidence-walplay-2',
      approval: approved('WLP-06'),
    },
  ],
  process: [
    {
      id: 'walplay-process-1',
      titleKey: 'product.processHeading',
      bodyKey: 'product.overviewHeading',
      artifactLinkId: 'walplay-link-docs',
      evidenceId: 'evidence-walplay-3',
      approval: approved('WLP-07'),
    },
  ],
  links: [
    {
      id: 'walplay-link-source',
      kind: 'source',
      labelKey: 'product.linkKinds.source',
      cardLabelKey: 'product.linkCards.github.label',
      descriptionKey: 'product.linkCards.github.description',
      href: 'https://example.test/walplay/source',
      external: true,
      newContext: true,
      lastVerified: '2026-11-30',
      approval: approved('WLP-08'),
    },
    {
      id: 'walplay-link-docs',
      kind: 'docs',
      labelKey: 'product.linkKinds.docs',
      href: 'https://example.test/walplay/docs',
      external: true,
      newContext: false,
      lastVerified: '2026-11-30',
      approval: approved('WLP-08b'),
    },
  ],
  media: {
    id: 'walplay-media',
    role: 'decorative',
    src: '/media/walplay.png',
    altKey: null,
    captionKey: null,
    rights: 'Owner-approved capture',
    aspectRatio: '4 / 3',
    approval: approved('WLP-11'),
  },
  screenshots: [
    screenshot('walplay-shot-1', 'primary', 'WLP-SHOT-1', 'eager'),
    screenshot('walplay-shot-2', 'secondary', 'WLP-SHOT-2', 'lazy'),
    screenshot('walplay-shot-3', 'secondary', 'WLP-SHOT-3', 'lazy'),
    screenshot('walplay-shot-4', 'secondary', 'WLP-SHOT-4', 'lazy'),
  ],
  gallerySequences: [
    {
      id: 'walplay-sequence-1',
      labelKey: 'product.gallerySequenceLabel',
      itemIds: ['walplay-shot-2', 'walplay-shot-3'],
      carouselJustified: true,
      approval: approved('WLP-SEQ-1'),
    },
  ],
  galleryPresentation: 'fit',
  metadata: {
    titleKey: 'meta.title',
    descriptionKey: 'product.overviewHeading',
    share: {
      titleKey: 'meta.title',
      descriptionKey: 'product.overviewHeading',
      image: null,
    },
    status: 'approved',
    approvalReference: 'WLP-12',
    path: '/products/walplay',
    robots: 'noindex',
  },
  approval: approved('WLP-10'),
};

export const waldayProductFixture = waldayProduct;
export const walplayProductFixture = walplayProduct;
export const waldayContentFixture = waldayContent;
export const walplayContentFixture = walplayContent;

export type ProductFixture = {
  readonly id: ProductId;
  readonly product: ProductIdentity;
  readonly content: ProductDetailContent;
};

export const productFixtures: readonly ProductFixture[] = [
  { id: 'walday', product: waldayProduct, content: waldayContent },
  { id: 'walplay', product: walplayProduct, content: walplayContent },
];

/** Published identities for sibling/landing activation tests. */
export const publishedCatalog: readonly ProductIdentity[] = [
  { ...waldayProduct, publication: 'published' },
  { ...walplayProduct, publication: 'published' },
];

import type {
  ArchitectureDiagram,
  LocalizedCopy,
  ProjectLink,
  ScreenshotItem,
  TechnicalRecord,
} from '@/pages/product/model/content';

/**
 * Approved fixtures for the refined product composition. They exist only for tests and are never
 * imported by production or preview modules.
 */

const approved = (reference: string) => ({
  status: 'approved' as const,
  approvalReference: reference,
  notes: null,
});

export const approvedEditorialDescription: LocalizedCopy = {
  key: 'product.overviewHeading',
  approval: approved('REF-EDITORIAL-1'),
};

export const approvedArchitectureDiagram: ArchitectureDiagram = {
  id: 'walday-architecture',
  titleKey: 'product.technicalKinds.architecture',
  descriptionKey: 'product.technicalHeading',
  nodes: [
    {
      id: 'client',
      labelKey: 'product.featuresHeading',
      descriptionKey: 'product.overviewHeading',
    },
    {
      id: 'service',
      labelKey: 'product.technicalKinds.stack',
      descriptionKey: null,
    },
  ],
  edges: [
    {
      from: 'client',
      to: 'service',
      labelKey: 'product.architectureConnectionLabel',
    },
  ],
  evidenceId: 'evidence-walday-3',
  approval: approved('REF-DIAGRAM-1'),
};

export const categorizedTechnical: readonly TechnicalRecord[] = [
  {
    id: 'walday-stack-runtime',
    kind: 'stack',
    labelKey: 'product.technicalKinds.stack',
    bodyKey: null,
    categoryKey: 'product.technicalKinds.stack',
    evidenceId: 'evidence-walday-3',
    approval: approved('REF-STACK-1'),
  },
  {
    id: 'walday-stack-ui',
    kind: 'stack',
    labelKey: 'product.featuresHeading',
    bodyKey: null,
    categoryKey: 'product.technicalKinds.architecture',
    evidenceId: 'evidence-walday-3',
    approval: approved('REF-STACK-2'),
  },
];

export const descriptiveProjectLink: ProjectLink = {
  id: 'walday-link-descriptive',
  kind: 'source',
  labelKey: 'product.linkKinds.source',
  displayLabelKey: 'product.featuresHeading',
  href: 'https://example.test/walday/source',
  external: true,
  newContext: true,
  lastVerified: '2026-11-30',
  approval: approved('REF-LINK-1'),
};

const screenshot = (
  id: string,
  role: 'primary' | 'secondary',
  loading: 'lazy' | 'eager',
): ScreenshotItem => ({
  id,
  role,
  src: `/media/${id}.png`,
  altKey: 'product.overviewHeading',
  captionKey: null,
  width: 1200,
  height: 800,
  aspectRatio: '3 / 2',
  loading,
  rights: 'Owner-approved fixture capture',
  personalDataRedacted: true,
  approval: approved(`REF-${id}`),
});

const primaryShot = screenshot('refined-primary', 'primary', 'eager');
const secondaryShots = [
  screenshot('refined-secondary-1', 'secondary', 'lazy'),
  screenshot('refined-secondary-2', 'secondary', 'lazy'),
  screenshot('refined-secondary-3', 'secondary', 'lazy'),
];

export const screenshotSets: Readonly<Record<number, readonly ScreenshotItem[]>> = {
  1: [primaryShot],
  2: [primaryShot, secondaryShots[0] as ScreenshotItem],
  3: [primaryShot, secondaryShots[0] as ScreenshotItem, secondaryShots[1] as ScreenshotItem],
  4: [primaryShot, ...secondaryShots],
};

export const fourScreenshots = screenshotSets[4] ?? [];

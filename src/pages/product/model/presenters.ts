import { isApproved, type EvidenceRecord, type ProductIdentity } from '@/entities/product';
import {
  getMessage,
  type Locale,
  type Messages,
  type TranslationKey,
} from '@/shared/i18n/messages';
import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';

import {
  isApprovedCopy,
  resolveScreenshotSize,
  resolveScreenshotSrc,
  resolvesEvidence,
  type ArchitectureDiagram,
  type CapabilityClaim,
  type CapabilityState,
  type LightboxPresentation,
  type LocalizedCopy,
  type MediaAsset,
  type ProcessRecord,
  type ProductDetailContent,
  type ProjectLink,
  type ProjectLinkKind,
  type ScreenshotItem,
  type ScreenshotSize,
  type TechnicalKind,
  type TechnicalRecord,
} from './content';

/** Resolved, approved-only view models. Pending or unrepresentable records never appear. */

export type MediaView = {
  readonly asset: AssetView;
  readonly caption: string | null;
};

export type IntroductionView = {
  readonly name: string;
  readonly status: string | null;
  readonly description: string | null;
  readonly problem: string | null;
  readonly audience: string | null;
  readonly media: MediaView | null;
};

export type CapabilityItemView = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly state: CapabilityState;
  readonly stateLabel: string;
};

export type CapabilityGroupView = {
  readonly state: CapabilityState;
  readonly label: string;
  readonly items: readonly CapabilityItemView[];
};

export type TechnicalItemView = {
  readonly id: string;
  readonly label: string;
  readonly body: string | null;
  /** Optional resolved stack category; absent preserves the flat list. */
  readonly categoryLabel?: string | null;
};

export type TechnicalCategoryView = {
  readonly key: string;
  readonly label: string;
  readonly items: readonly TechnicalItemView[];
};

export type TechnicalGroupView = {
  readonly kind: TechnicalKind;
  readonly label: string;
  readonly items: readonly TechnicalItemView[];
  /** Stack categories when approved; empty for the ungrouped fallback and non-stack groups. */
  readonly categories: readonly TechnicalCategoryView[];
};

export type ArchitectureNodeView = {
  readonly id: string;
  readonly label: string;
  readonly description: string | null;
};

export type ArchitectureEdgeView = {
  readonly from: string;
  readonly to: string;
  readonly label: string | null;
  readonly bidirectional: boolean;
};

export type ArchitectureDiagramView = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly nodes: readonly ArchitectureNodeView[];
  readonly edges: readonly ArchitectureEdgeView[];
  readonly textAlternative: string;
};

export type ProcessItemView = {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly artifact: LinkView | null;
};

export type ProjectLinkView = {
  readonly id: string;
  readonly kind: ProjectLinkKind;
  readonly kindLabel: string;
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
  readonly newContext: boolean;
  readonly lastVerified: string;
};

export type ProjectLinkIcon = 'github' | 'globe' | 'link';

export type ProjectLinkCardView = {
  readonly id: string;
  readonly kind: ProjectLinkKind;
  readonly kindLabel: string;
  readonly label: string;
  readonly cardLabel: string;
  readonly description: string | null;
  readonly href: string;
  readonly external: boolean;
  readonly newContext: boolean;
  readonly lastVerified: string;
  readonly icon: ProjectLinkIcon;
  readonly projectName: string;
  readonly accessibleName: string;
};

const copyText = (copy: LocalizedCopy | null, messages: Messages): string | null =>
  isApprovedCopy(copy) ? getMessage(messages, copy.key) : null;

/** At most one approved introduction visual; unapproved media is dropped entirely. */
export const toMediaView = (media: MediaAsset | null, messages: Messages): MediaView | null => {
  if (media === null || !isApproved(media.approval) || media.src === null) {
    return null;
  }

  const decorative = media.role === 'decorative';
  const alt = decorative ? null : media.altKey === null ? null : getMessage(messages, media.altKey);

  if (!decorative && alt === null) {
    return null;
  }

  return {
    asset: {
      id: media.id,
      role: media.role,
      source: 'approved',
      src: media.src,
      alt,
      aspectRatio: media.aspectRatio,
      context: 'product-visual',
    },
    caption: media.captionKey === null ? null : getMessage(messages, media.captionKey),
  };
};

/**
 * Resolves the main introduction description: approved editorial copy first, otherwise the
 * approved short summary, otherwise `null`. It never invents copy.
 */
export const toMainDescription = (
  product: ProductIdentity,
  content: ProductDetailContent,
  messages: Messages,
): string | null => {
  const editorial = copyText(content.editorialDescription, messages);

  if (editorial !== null) {
    return editorial;
  }

  return isApproved(product.approval) && product.summaryKey !== null
    ? getMessage(messages, product.summaryKey)
    : null;
};

export const toIntroductionView = (
  product: ProductIdentity,
  content: ProductDetailContent,
  messages: Messages,
): IntroductionView => {
  const approvedProduct = isApproved(product.approval);

  return {
    name: getMessage(messages, product.nameKey),
    status:
      approvedProduct && product.statusKey !== null
        ? getMessage(messages, product.statusKey)
        : null,
    description: toMainDescription(product, content, messages),
    problem: copyText(content.problem, messages),
    audience: copyText(content.audience, messages),
    media: toMediaView(content.media, messages),
  };
};

export const toBackLink = (messages: Messages): LinkView => ({
  id: 'product-back',
  label: getMessage(messages, 'product.backToEcosystem'),
  href: '/#ecosystem',
  external: false,
  newContext: false,
});

const CAPABILITY_STATES: readonly CapabilityState[] = ['implemented', 'planned', 'exploration'];

const renderableClaim = (
  claim: CapabilityClaim,
  evidence: readonly EvidenceRecord[],
): claim is CapabilityClaim & { titleKey: string; descriptionKey: string } =>
  isApproved(claim.approval) &&
  claim.titleKey !== null &&
  claim.descriptionKey !== null &&
  resolvesEvidence(claim.evidenceId, evidence);

export const toCapabilityGroups = (
  content: ProductDetailContent,
  messages: Messages,
  evidence: readonly EvidenceRecord[],
): readonly CapabilityGroupView[] =>
  CAPABILITY_STATES.flatMap((state) => {
    const items = content.capabilities
      .filter(
        (claim): claim is CapabilityClaim & { titleKey: string; descriptionKey: string } =>
          claim.state === state && renderableClaim(claim, evidence),
      )
      .map<CapabilityItemView>((claim) => ({
        id: claim.id,
        title: getMessage(messages, claim.titleKey),
        description: getMessage(messages, claim.descriptionKey),
        state,
        stateLabel: getMessage(messages, `product.capabilityStates.${state}`),
      }));

    if (items.length === 0) {
      return [];
    }

    return [
      {
        state,
        label: getMessage(messages, `product.capabilityStates.${state}`),
        items,
      },
    ];
  });

const TECHNICAL_KINDS: readonly TechnicalKind[] = ['stack', 'architecture'];

const safeMessage = (messages: Messages, key: string): string | null => {
  try {
    return getMessage(messages, key);
  } catch {
    return null;
  }
};

const renderableTechnical = (
  record: TechnicalRecord,
  evidence: readonly EvidenceRecord[],
): record is TechnicalRecord & { labelKey: string } =>
  isApproved(record.approval) &&
  record.labelKey !== null &&
  resolvesEvidence(record.evidenceId, evidence) &&
  (record.kind === 'stack' || record.bodyKey !== null);

const toTechnicalItem = (record: TechnicalRecord & { labelKey: string }, messages: Messages) => {
  const categoryLabel =
    record.categoryKey === undefined || record.categoryKey === null
      ? null
      : safeMessage(messages, record.categoryKey);

  return {
    id: record.id,
    label: getMessage(messages, record.labelKey),
    body: record.bodyKey === null ? null : getMessage(messages, record.bodyKey),
    categoryLabel,
  };
};

/**
 * Groups renderable technical records into Technology and Architecture. The challenge kind is
 * retained in the model but intentionally excluded from this page view. Stack records are grouped
 * by a resolvable approved category while preserving source order; without categories the existing
 * flat list is preserved.
 */
export const toTechnicalGroups = (
  content: ProductDetailContent,
  messages: Messages,
  evidence: readonly EvidenceRecord[],
): readonly TechnicalGroupView[] =>
  TECHNICAL_KINDS.flatMap<TechnicalGroupView>((kind) => {
    const records = content.technical.filter(
      (record): record is TechnicalRecord & { labelKey: string } =>
        record.kind === kind && renderableTechnical(record, evidence),
    );

    if (records.length === 0) {
      return [];
    }

    const items = records.map((record) => toTechnicalItem(record, messages));
    const label = getMessage(messages, `product.technicalKinds.${kind}`);
    const categories: TechnicalCategoryView[] = [];

    if (kind === 'stack') {
      const grouped = new Map<string, TechnicalCategoryView>();
      const ungrouped: TechnicalItemView[] = [];

      records.forEach((record, index) => {
        const item = items[index];

        if (item === undefined) {
          return;
        }

        if (item.categoryLabel === null || item.categoryLabel === undefined) {
          ungrouped.push(item);
          return;
        }

        const existing = grouped.get(item.categoryLabel);

        if (existing === undefined) {
          grouped.set(item.categoryLabel, {
            key: `${kind}-${grouped.size + 1}`,
            label: item.categoryLabel,
            items: [item],
          });
        } else {
          grouped.set(item.categoryLabel, {
            ...existing,
            items: [...existing.items, item],
          });
        }
      });

      if (grouped.size > 0) {
        categories.push(...grouped.values());

        if (ungrouped.length > 0) {
          categories.push({ key: `${kind}-ungrouped`, label, items: ungrouped });
        }
      }
    }

    return [{ kind, label, items, categories }];
  });

/**
 * Resolves one optional architecture diagram from approved, evidence-backed data. Invalid evidence,
 * a missing node, or an edge that references an unknown node omits the diagram entirely.
 */
export const toArchitectureDiagramView = (
  diagram: ArchitectureDiagram | null,
  messages: Messages,
  evidence: readonly EvidenceRecord[],
): ArchitectureDiagramView | null => {
  if (
    diagram === null ||
    !isApproved(diagram.approval) ||
    !resolvesEvidence(diagram.evidenceId, evidence) ||
    diagram.nodes.length === 0
  ) {
    return null;
  }

  const nodeIds = new Set<string>();

  for (const node of diagram.nodes) {
    if (nodeIds.has(node.id) || node.labelKey === null) {
      return null;
    }

    nodeIds.add(node.id);
  }

  if (diagram.edges.some((edge) => !nodeIds.has(edge.from) || !nodeIds.has(edge.to))) {
    return null;
  }

  const title = safeMessage(messages, diagram.titleKey);
  const description = safeMessage(messages, diagram.descriptionKey);
  const nodesLabel = safeMessage(messages, 'product.architectureNodesLabel');
  const edgesLabel = safeMessage(messages, 'product.architectureEdgesLabel');
  const connectionLabel = safeMessage(messages, 'product.architectureConnectionLabel');

  if (title === null || description === null || nodesLabel === null || edgesLabel === null) {
    return null;
  }

  const nodes: ArchitectureNodeView[] = [];

  for (const node of diagram.nodes) {
    const label = safeMessage(messages, node.labelKey);
    const nodeDescription =
      node.descriptionKey === null ? null : safeMessage(messages, node.descriptionKey);

    if (label === null || (node.descriptionKey !== null && nodeDescription === null)) {
      return null;
    }

    nodes.push({ id: node.id, label, description: nodeDescription });
  }
  const nodeLabelById = new Map(nodes.map((node) => [node.id, node.label]));
  const edges: ArchitectureEdgeView[] = [];

  for (const edge of diagram.edges) {
    const label = edge.labelKey === null ? null : safeMessage(messages, edge.labelKey);

    if (edge.labelKey !== null && label === null) {
      return null;
    }

    edges.push({
      from: edge.from,
      to: edge.to,
      label,
      bidirectional: edge.bidirectional ?? false,
    });
  }

  const nodeText = nodes
    .map((node) => (node.description === null ? node.label : `${node.label}: ${node.description}`))
    .join('; ');
  const connector = connectionLabel ?? '->';
  const edgeText =
    edges
      .map((edge) => {
        const from = nodeLabelById.get(edge.from) ?? edge.from;
        const to = nodeLabelById.get(edge.to) ?? edge.to;
        const forward = `${from} ${connector} ${to}${edge.label ? ` (${edge.label})` : ''}`;

        return edge.bidirectional ? `${forward}; ${to} ${connector} ${from}` : forward;
      })
      .join('; ') || edgesLabel;
  const textAlternative = `${title}. ${description} ${nodesLabel}: ${nodeText}. ${edgesLabel}: ${edgeText}.`;

  return { id: diagram.id, title, description, nodes, edges, textAlternative };
};

const renderableLink = (
  link: ProjectLink,
): link is ProjectLink & { href: string; lastVerified: string } =>
  isApproved(link.approval) &&
  link.href !== null &&
  link.href.trim() !== '' &&
  link.lastVerified !== null;

/** Descriptive display label when present and resolvable, otherwise the existing label. */
const linkDisplayLabel = (link: ProjectLink, messages: Messages): string => {
  if (link.displayLabelKey !== undefined && link.displayLabelKey !== null) {
    const display = safeMessage(messages, link.displayLabelKey);

    if (display !== null) {
      return display;
    }
  }

  return getMessage(messages, link.labelKey);
};

/** Card primary label precedence: explicit card label, descriptive label, then kind label. */
const linkCardLabel = (link: ProjectLink, messages: Messages): string => {
  if (link.cardLabelKey !== undefined && link.cardLabelKey !== null) {
    const cardLabel = safeMessage(messages, link.cardLabelKey);

    if (cardLabel !== null) {
      return cardLabel;
    }
  }

  return linkDisplayLabel(link, messages);
};

const linkDescription = (link: ProjectLink, messages: Messages): string | null =>
  link.descriptionKey === undefined || link.descriptionKey === null
    ? null
    : safeMessage(messages, link.descriptionKey);

const linkIcon = (link: ProjectLink): ProjectLinkIcon =>
  link.cardLabelKey === 'product.linkCards.github.label' ||
  (link.kind === 'source' && link.href !== null && /^https?:\/\/github\.com\//.test(link.href))
    ? 'github'
    : link.kind === 'demo'
      ? 'globe'
      : 'link';

const linkAccessibleName = (
  link: ProjectLink,
  cardLabel: string,
  projectName: string,
  messages: Messages,
): string => {
  const newContext =
    link.external && link.newContext
      ? `, ${getMessage(messages, 'common.externalNewContext')}`
      : '';

  return `${cardLabel}, ${projectName}${newContext}`;
};

/** Approved project-link card views; pending or unrepresentable records never appear. */
export const toProjectLinkCardViews = (
  content: ProductDetailContent,
  messages: Messages,
  projectName: string,
): readonly ProjectLinkCardView[] =>
  content.links.filter(renderableLink).map<ProjectLinkCardView>((link) => {
    const cardLabel = linkCardLabel(link, messages);

    return {
      id: link.id,
      kind: link.kind,
      kindLabel: getMessage(messages, `product.linkKinds.${link.kind}`),
      label: linkDisplayLabel(link, messages),
      cardLabel,
      description: linkDescription(link, messages),
      href: link.href,
      external: link.external,
      newContext: link.newContext,
      lastVerified: link.lastVerified,
      icon: linkIcon(link),
      projectName,
      accessibleName: linkAccessibleName(link, cardLabel, projectName, messages),
    };
  });

export const toProjectLinkViews = (
  content: ProductDetailContent,
  messages: Messages,
): readonly ProjectLinkView[] =>
  content.links.filter(renderableLink).map<ProjectLinkView>((link) => ({
    id: link.id,
    kind: link.kind,
    kindLabel: getMessage(messages, `product.linkKinds.${link.kind}`),
    label: linkDisplayLabel(link, messages),
    href: link.href,
    external: link.external,
    newContext: link.newContext,
    lastVerified: link.lastVerified,
  }));

const renderableProcess = (
  record: ProcessRecord,
  evidence: readonly EvidenceRecord[],
): record is ProcessRecord & { titleKey: string; bodyKey: string } =>
  isApproved(record.approval) &&
  record.titleKey !== null &&
  record.bodyKey !== null &&
  resolvesEvidence(record.evidenceId, evidence);

/** Process records may link only to an existing approved project-link artifact. */
export const toProcessViews = (
  content: ProductDetailContent,
  messages: Messages,
  evidence: readonly EvidenceRecord[],
): readonly ProcessItemView[] => {
  const links = toProjectLinkViews(content, messages);

  return content.process
    .filter((record): record is ProcessRecord & { titleKey: string; bodyKey: string } =>
      renderableProcess(record, evidence),
    )
    .map<ProcessItemView>((record) => {
      const artifact =
        record.artifactLinkId === null
          ? undefined
          : links.find((link) => link.id === record.artifactLinkId);

      return {
        id: record.id,
        title: getMessage(messages, record.titleKey),
        body: getMessage(messages, record.bodyKey),
        artifact:
          artifact === undefined
            ? null
            : {
                id: artifact.id,
                label: `${artifact.kindLabel}: ${artifact.label}`,
                href: artifact.href,
                external: artifact.external,
                newContext: artifact.newContext,
              },
      };
    });
};

/** Approved overview copy, or `null` so the whole region is omitted. */
export const toOverviewText = (content: ProductDetailContent, messages: Messages): string | null =>
  copyText(content.overview, messages);

/** Approved process introduction, or `null` so it is omitted before the ordered stages. */
export const toProcessIntro = (content: ProductDetailContent, messages: Messages): string | null =>
  copyText(content.processIntro, messages);

/** Approved Explore Wal Ecosystem copy, or `null` so only an existing sibling link renders. */
export const toEcosystemText = (content: ProductDetailContent, messages: Messages): string | null =>
  copyText(content.ecosystem, messages);

export type GalleryItemView = {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string | null;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly loading: 'lazy' | 'eager';
  readonly source: 'approved' | 'preview';
  readonly previewMarker: string | null;
  readonly srcSet?: string;
  readonly sizes?: string;
};

export type GallerySequenceView = {
  readonly id: string;
  readonly label: string;
  readonly items: readonly GalleryItemView[];
  readonly carouselJustified: boolean;
};

export type GalleryView = {
  readonly primary: GalleryItemView | null;
  readonly secondary: readonly GalleryItemView[];
  readonly sequences: readonly GallerySequenceView[];
  readonly presentation: LightboxPresentation;
};

type RenderableScreenshot = ScreenshotItem & {
  readonly src: string;
  readonly altKey: TranslationKey;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
};

/**
 * Resolves the active locale's source and dimensions before applying the shared renderability rules.
 * When a locale map is present the exact active-locale entry is required; nothing falls back to
 * `src` or another locale.
 */
const resolveRenderableScreenshot = (
  item: ScreenshotItem,
  locale: Locale,
): RenderableScreenshot | null => {
  const src = resolveScreenshotSrc(item, locale);

  if (
    !isApproved(item.approval) ||
    src === null ||
    src.trim() === '' ||
    item.rights === null ||
    item.personalDataRedacted !== true ||
    item.altKey === null
  ) {
    return null;
  }

  const size: ScreenshotSize = resolveScreenshotSize(item, locale);

  if (size.width <= 0 || size.height <= 0) {
    return null;
  }

  return {
    ...item,
    src,
    altKey: item.altKey,
    width: size.width,
    height: size.height,
    aspectRatio: size.aspectRatio,
  };
};

const toGalleryItemView = (item: RenderableScreenshot, messages: Messages): GalleryItemView => ({
  id: item.id,
  src: item.src,
  alt: getMessage(messages, item.altKey),
  caption: item.captionKey === null ? null : getMessage(messages, item.captionKey),
  width: item.width,
  height: item.height,
  aspectRatio: item.aspectRatio,
  loading: item.loading,
  source: 'approved',
  previewMarker: null,
  ...(item.srcSet === undefined ? {} : { srcSet: item.srcSet }),
  ...(item.sizes === undefined ? {} : { sizes: item.sizes }),
});

/**
 * Resolves the shared gallery view from approved screenshots for the active locale. A sequence is
 * omitted entirely when any referenced item is not renderable, so a misleading partial sequence is
 * never produced.
 */
export const toGalleryView = (
  content: ProductDetailContent,
  messages: Messages,
  locale: Locale,
): GalleryView | null => {
  const renderable = content.screenshots.flatMap((item) => {
    const resolved = resolveRenderableScreenshot(item, locale);

    return resolved === null ? [] : [resolved];
  });

  if (renderable.length === 0) {
    return null;
  }

  const primaryItem = renderable.find((item) => item.role === 'primary') ?? null;
  const secondaryItems = renderable.filter((item) => item.role === 'secondary');
  const secondaryById = new Map(secondaryItems.map((item) => [item.id, item]));

  const sequences = content.gallerySequences.flatMap<GallerySequenceView>((sequence) => {
    if (
      !isApproved(sequence.approval) ||
      !sequence.carouselJustified ||
      sequence.itemIds.length === 0
    ) {
      return [];
    }

    const items = sequence.itemIds.map((id) => secondaryById.get(id));

    if (items.some((item) => item === undefined)) {
      return [];
    }

    return [
      {
        id: sequence.id,
        label: getMessage(messages, sequence.labelKey),
        items: items.flatMap((item) =>
          item === undefined ? [] : [toGalleryItemView(item, messages)],
        ),
        carouselJustified: sequence.carouselJustified,
      },
    ];
  });

  return {
    primary: primaryItem === null ? null : toGalleryItemView(primaryItem, messages),
    secondary: secondaryItems.map((item) => toGalleryItemView(item, messages)),
    sequences,
    presentation: content.galleryPresentation,
  };
};

export type ProjectLinkRow =
  | {
      readonly status: 'link';
      readonly id: string;
      readonly kind: ProjectLinkKind;
      readonly kindLabel: string;
      readonly label: string;
      readonly cardLabel: string;
      readonly description: string | null;
      readonly href: string;
      readonly external: boolean;
      readonly newContext: boolean;
      readonly lastVerified: string;
      readonly icon: ProjectLinkIcon;
      readonly projectName: string;
      readonly accessibleName: string;
    }
  | {
      readonly status: 'example';
      readonly id: string;
      readonly kindLabel: string;
      readonly label: string;
      readonly description: string | null;
      readonly icon: ProjectLinkIcon;
      readonly marker: string;
    };

/** Production links render only with an approved, verified destination; no placeholder is emitted. */
export const toProductionLinkRows = (
  content: ProductDetailContent,
  messages: Messages,
  projectName: string,
): readonly ProjectLinkRow[] =>
  toProjectLinkCardViews(content, messages, projectName).map<ProjectLinkRow>((card) => ({
    status: 'link',
    ...card,
  }));

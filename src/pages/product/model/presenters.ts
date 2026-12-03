import { isApproved, type EvidenceRecord, type ProductIdentity } from '@/entities/product';
import { getMessage, type Messages, type TranslationKey } from '@/shared/i18n/messages';
import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';

import {
  isApprovedCopy,
  resolvesEvidence,
  type CapabilityClaim,
  type CapabilityState,
  type LocalizedCopy,
  type MediaAsset,
  type ProcessRecord,
  type ProductDetailContent,
  type ProjectLink,
  type ProjectLinkKind,
  type ScreenshotItem,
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
};

export type TechnicalGroupView = {
  readonly kind: TechnicalKind;
  readonly label: string;
  readonly items: readonly TechnicalItemView[];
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
    description:
      approvedProduct && product.summaryKey !== null
        ? getMessage(messages, product.summaryKey)
        : null,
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

const CAPABILITY_STATES: readonly CapabilityState[] = ['implemented', 'in-progress', 'planned'];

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

const TECHNICAL_KINDS: readonly TechnicalKind[] = ['stack', 'architecture', 'challenge'];

const renderableTechnical = (
  record: TechnicalRecord,
  evidence: readonly EvidenceRecord[],
): record is TechnicalRecord & { labelKey: string } =>
  isApproved(record.approval) &&
  record.labelKey !== null &&
  resolvesEvidence(record.evidenceId, evidence) &&
  (record.kind === 'stack' || record.bodyKey !== null);

export const toTechnicalGroups = (
  content: ProductDetailContent,
  messages: Messages,
  evidence: readonly EvidenceRecord[],
): readonly TechnicalGroupView[] =>
  TECHNICAL_KINDS.flatMap((kind) => {
    const items = content.technical
      .filter(
        (record): record is TechnicalRecord & { labelKey: string } =>
          record.kind === kind && renderableTechnical(record, evidence),
      )
      .map<TechnicalItemView>((record) => ({
        id: record.id,
        label: getMessage(messages, record.labelKey),
        body: record.bodyKey === null ? null : getMessage(messages, record.bodyKey),
      }));

    if (items.length === 0) {
      return [];
    }

    return [
      {
        kind,
        label: getMessage(messages, `product.technicalKinds.${kind}`),
        items,
      },
    ];
  });

const renderableLink = (
  link: ProjectLink,
): link is ProjectLink & { href: string; lastVerified: string } =>
  isApproved(link.approval) && link.href !== null && link.lastVerified !== null;

export const toProjectLinkViews = (
  content: ProductDetailContent,
  messages: Messages,
): readonly ProjectLinkView[] =>
  content.links.filter(renderableLink).map<ProjectLinkView>((link) => ({
    id: link.id,
    kind: link.kind,
    kindLabel: getMessage(messages, `product.linkKinds.${link.kind}`),
    label: getMessage(messages, link.labelKey),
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
};

const renderableScreenshot = (
  item: ScreenshotItem,
): item is ScreenshotItem & { src: string; rights: string; altKey: TranslationKey } =>
  isApproved(item.approval) &&
  item.src !== null &&
  item.rights !== null &&
  item.personalDataRedacted === true &&
  item.altKey !== null &&
  item.width > 0 &&
  item.height > 0;

const toGalleryItemView = (
  item: ScreenshotItem & { src: string; altKey: TranslationKey },
  messages: Messages,
): GalleryItemView => ({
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
 * Resolves the shared gallery view from approved screenshots. A sequence is omitted entirely when
 * any referenced item is not renderable, so a misleading partial sequence is never produced.
 */
export const toGalleryView = (
  content: ProductDetailContent,
  messages: Messages,
): GalleryView | null => {
  const renderable = content.screenshots.filter(renderableScreenshot);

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
  };
};

export type ProjectLinkRow =
  | {
      readonly status: 'link';
      readonly id: string;
      readonly kindLabel: string;
      readonly label: string;
      readonly href: string;
      readonly external: boolean;
      readonly newContext: boolean;
    }
  | {
      readonly status: 'example';
      readonly id: string;
      readonly kindLabel: string;
      readonly label: string;
      readonly marker: string;
    };

/** Production links render only with an approved, verified destination; no placeholder is emitted. */
export const toProductionLinkRows = (
  content: ProductDetailContent,
  messages: Messages,
): readonly ProjectLinkRow[] =>
  content.links.filter(renderableLink).map<ProjectLinkRow>((link) => ({
    status: 'link',
    id: link.id,
    kindLabel: getMessage(messages, `product.linkKinds.${link.kind}`),
    label: getMessage(messages, link.labelKey),
    href: link.href,
    external: link.external,
    newContext: link.newContext,
  }));

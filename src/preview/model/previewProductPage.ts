import type { ProductId } from '@/entities/product';
import type {
  ArchitectureDiagramView,
  CapabilityGroupView,
  CapabilityItemView,
  ProcessItemView,
  TechnicalCategoryView,
  TechnicalGroupView,
  TechnicalItemView,
} from '@/pages/product/model/presenters';
import {
  buildPageChrome,
  type GalleryItemView,
  type GalleryView,
  type ProjectLinkRow,
  type ProductPageView,
} from '@/pages/product/model/pageView';
import { getUrlPair, languageLinksFor, pathForLocale, type UrlPairId } from '@/shared/config/site';
import { getMessage, type Locale, type Messages } from '@/shared/i18n/messages';

import { previewProductContent, type PreviewImage } from './previewProductContent';

const previewPairId = (productId: ProductId): UrlPairId =>
  productId === 'walday' ? 'previewWalday' : 'previewWalplay';

const toGalleryItem = (
  image: PreviewImage,
  loading: 'lazy' | 'eager',
  marker: string,
): GalleryItemView => ({
  id: image.id,
  src: image.src,
  alt: image.alt,
  caption: null,
  width: image.width,
  height: image.height,
  aspectRatio: image.aspectRatio,
  loading,
  source: 'preview',
  previewMarker: marker,
});

const toCapabilityGroups = (
  copy: ReturnType<typeof localeCopy>,
  messages: Messages,
): readonly CapabilityGroupView[] => {
  const states = ['implemented', 'planned', 'exploration'] as const;

  return states.flatMap<CapabilityGroupView>((state) => {
    const items = copy.capabilities
      .filter((capability) => capability.state === state)
      .map<CapabilityItemView>((capability, index) => ({
        id: `preview-${copy.name}-capability-${state}-${index + 1}`,
        title: capability.title,
        description: capability.description,
        state,
        stateLabel: getMessage(messages, `product.capabilityStates.${state}`),
      }));

    return items.length === 0
      ? []
      : [{ state, label: getMessage(messages, `product.capabilityStates.${state}`), items }];
  });
};

const toTechnicalGroups = (
  copy: ReturnType<typeof localeCopy>,
  messages: Messages,
): readonly TechnicalGroupView[] => {
  const kinds = ['stack', 'architecture'] as const;

  return kinds.flatMap<TechnicalGroupView>((kind) => {
    const records = copy.technical.filter((record) => record.kind === kind);
    const items: TechnicalItemView[] = records.map((record, index) => ({
      id: `preview-${copy.name}-technical-${kind}-${index + 1}`,
      label: record.label,
      body: record.body,
      categoryLabel: record.category ?? null,
    }));

    if (items.length === 0) {
      return [];
    }

    const label = getMessage(messages, `product.technicalKinds.${kind}`);
    const categories: TechnicalCategoryView[] = [];

    if (kind === 'stack') {
      const grouped = new Map<string, TechnicalCategoryView>();

      items.forEach((item) => {
        if (item.categoryLabel === null || item.categoryLabel === undefined) {
          return;
        }

        const existing = grouped.get(item.categoryLabel);
        grouped.set(item.categoryLabel, {
          key: `${kind}-${item.categoryLabel}`,
          label: item.categoryLabel,
          items: existing === undefined ? [item] : [...existing.items, item],
        });
      });

      categories.push(...grouped.values());
    }

    return [{ kind, label, items, categories }];
  });
};

const toArchitectureView = (
  copy: ReturnType<typeof localeCopy>,
  messages: Messages,
  productId: ProductId,
): ArchitectureDiagramView => {
  const connector = getMessage(messages, 'product.architectureConnectionLabel');
  const nodesLabel = getMessage(messages, 'product.architectureNodesLabel');
  const edgesLabel = getMessage(messages, 'product.architectureEdgesLabel');
  const nodeText = copy.architecture.nodes
    .map((node) => (node.description === null ? node.label : `${node.label}: ${node.description}`))
    .join('; ');
  const edgeText = copy.architecture.edges
    .map((edge) => `${edge.from} ${connector} ${edge.to}${edge.label ? ` (${edge.label})` : ''}`)
    .join('; ');

  return {
    id: `preview-${productId}-architecture`,
    title: copy.architecture.title,
    description: copy.architecture.description,
    nodes: copy.architecture.nodes.map((node) => ({
      id: node.id,
      label: node.label,
      description: node.description,
    })),
    edges: copy.architecture.edges.map((edge) => ({
      from: edge.from,
      to: edge.to,
      label: edge.label,
      bidirectional: false,
    })),
    textAlternative: `${copy.architecture.title}. ${copy.architecture.description} ${nodesLabel}: ${nodeText}. ${edgesLabel}: ${edgeText}.`,
  };
};

const localeCopy = (productId: ProductId, locale: Locale) =>
  previewProductContent[productId].localeContent[locale];

/**
 * Resolves the Development Review Mode view. It uses preview content and assets only: no approval
 * fields, no approved source, and no production import. The language and paired links follow the
 * current preview URL.
 */
export const resolvePreviewProductPage = ({
  productId,
  locale,
  messages,
}: {
  readonly productId: ProductId;
  readonly locale: Locale;
  readonly messages: Messages;
}): ProductPageView => {
  const copy = localeCopy(productId, locale);
  const pair = getUrlPair(previewPairId(productId));
  const siblingId: ProductId = productId === 'walday' ? 'walplay' : 'walday';
  const siblingPair = getUrlPair(previewPairId(siblingId));
  const previewMarker =
    locale === 'es' ? 'Imagen de vista previa de desarrollo' : 'Development preview image';

  const gallery: GalleryView = {
    primary: toGalleryItem(copy.primary, 'eager', previewMarker),
    secondary: copy.secondary.map((item) => toGalleryItem(item, 'lazy', previewMarker)),
    sequences: [],
    presentation: 'fit',
  };

  const links: readonly ProjectLinkRow[] = copy.links.map((link, index) => ({
    status: 'example',
    id: `preview-${productId}-link-${index + 1}`,
    kindLabel: link.kindLabel,
    label: link.label,
    description: null,
    icon: 'link',
    marker: copy.statusMarker,
  }));

  const process: readonly ProcessItemView[] = copy.process.map((record, index) => ({
    id: `preview-${productId}-process-${index + 1}`,
    title: record.title,
    body: record.body,
    artifact: null,
  }));

  return {
    mode: 'review',
    locale,
    url: pathForLocale(pair, locale),
    productId,
    name: copy.name,
    status: null,
    reviewStatus: { label: copy.status, marker: copy.statusMarker },
    description: copy.description,
    problem: copy.problem,
    audience: copy.audience,
    media: null,
    overview: copy.overview,
    processIntro: null,
    ecosystem: null,
    capabilities: toCapabilityGroups(copy, messages),
    gallery,
    architecture: toArchitectureView(copy, messages, productId),
    technical: toTechnicalGroups(copy, messages),
    process,
    links,
    backLink: {
      id: 'preview-product-back',
      label: getMessage(messages, 'product.backToEcosystem'),
      href: locale === 'es' ? '/es/preview.html#ecosystem' : '/preview.html#ecosystem',
      external: false,
      newContext: false,
    },
    sibling: {
      id: 'preview-product-sibling',
      label: `${getMessage(messages, 'product.siblingExplorePrefix')} ${
        previewProductContent[siblingId].localeContent[locale].name
      }`,
      href: pathForLocale(siblingPair, locale),
      external: false,
      newContext: false,
    },
    languageLinks: languageLinksFor(pair),
    metadataPath: pathForLocale(pair, locale),
    chrome: buildPageChrome(locale === 'es' ? '/es/' : '/', messages),
  };
};

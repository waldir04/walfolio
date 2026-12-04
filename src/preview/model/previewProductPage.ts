import type { ProductId } from '@/entities/product';
import type {
  CapabilityGroupView,
  CapabilityItemView,
  ProcessItemView,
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
  const states = ['implemented', 'in-progress', 'planned'] as const;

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
  const kinds = ['stack', 'architecture', 'challenge'] as const;

  return kinds.flatMap<TechnicalGroupView>((kind) => {
    const items = copy.technical
      .filter((record) => record.kind === kind)
      .map<TechnicalItemView>((record, index) => ({
        id: `preview-${copy.name}-technical-${kind}-${index + 1}`,
        label: record.label,
        body: record.body,
      }));

    return items.length === 0
      ? []
      : [{ kind, label: getMessage(messages, `product.technicalKinds.${kind}`), items }];
  });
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
    sequences: [
      {
        id: `preview-${productId}-sequence`,
        label: copy.sequence.label,
        items: copy.sequence.items.map((item) => toGalleryItem(item, 'lazy', previewMarker)),
        carouselJustified: true,
      },
    ],
  };

  const links: readonly ProjectLinkRow[] = copy.links.map((link, index) => ({
    status: 'example',
    id: `preview-${productId}-link-${index + 1}`,
    kindLabel: link.kindLabel,
    label: link.label,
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
    capabilities: toCapabilityGroups(copy, messages),
    gallery,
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
      label: previewProductContent[siblingId].localeContent[locale].name,
      href: pathForLocale(siblingPair, locale),
      external: false,
      newContext: false,
    },
    languageLinks: languageLinksFor(pair),
    metadataPath: pathForLocale(pair, locale),
    chrome: buildPageChrome(locale === 'es' ? '/es/' : '/', messages),
  };
};

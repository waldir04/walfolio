import {
  getProduct,
  getPublishedSibling,
  products,
  type EvidenceRecord,
  type ProductId,
  type ProductIdentity,
} from '@/entities/product';
import {
  getUrlPair,
  languageLinksFor,
  pathForLocale,
  type LanguageLinks,
} from '@/shared/config/site';
import { getMessage, type Locale, type Messages } from '@/shared/i18n/messages';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { createChromeNavigation } from '@/widgets/site-chrome';

import { productContent, productEvidence, type ProductDetailContent } from './content';
import {
  toArchitectureDiagramView,
  toCapabilityGroups,
  toEcosystemText,
  toGalleryView,
  toIntroductionView,
  toOverviewText,
  toProcessIntro,
  toProcessViews,
  toProductionLinkRows,
  toTechnicalGroups,
  type ArchitectureDiagramView,
  type CapabilityGroupView,
  type GalleryView,
  type IntroductionView,
  type MediaView,
  type ProcessItemView,
  type ProjectLinkRow,
  type TechnicalGroupView,
} from './presenters';

export type {
  GalleryItemView,
  GallerySequenceView,
  GalleryView,
  ProjectLinkRow,
} from './presenters';

export type { LightboxPresentation } from './content';

export type ReviewStatus = {
  readonly label: string;
  readonly marker: string;
};

export type PageChromeView = {
  readonly brand: LinkView;
  readonly header: readonly LinkView[];
  readonly contactCta: LinkView;
  readonly footerExplore: readonly LinkView[];
  readonly footerConnect: readonly LinkView[];
  readonly navLabel: string;
  readonly menuLabels: {
    readonly open: string;
    readonly close: string;
    readonly dialogLabel: string;
  };
  readonly footerBrand: string;
  readonly footerLine: string | null;
  readonly footerLegal: string | null;
  readonly footerLabels: {
    readonly explore: string;
    readonly connect: string;
  };
};

export type ProductPageView = {
  readonly mode: 'production' | 'review';
  readonly locale: Locale;
  readonly url: string;
  readonly productId: ProductId;
  readonly name: string;
  readonly status: string | null;
  /** Review-only representative status; always `null` in production. */
  readonly reviewStatus: ReviewStatus | null;
  readonly description: string | null;
  readonly problem: string | null;
  readonly audience: string | null;
  readonly media: MediaView | null;
  readonly overview: string | null;
  /** Resolved process introduction, or `null`. */
  readonly processIntro: string | null;
  /** Resolved Explore Wal Ecosystem copy, or `null`. */
  readonly ecosystem: string | null;
  readonly capabilities: readonly CapabilityGroupView[];
  readonly gallery: GalleryView | null;
  readonly architecture: ArchitectureDiagramView | null;
  readonly technical: readonly TechnicalGroupView[];
  readonly process: readonly ProcessItemView[];
  readonly links: readonly ProjectLinkRow[];
  readonly backLink: LinkView;
  readonly sibling: LinkView | null;
  readonly languageLinks: LanguageLinks;
  readonly metadataPath: string;
  readonly chrome: PageChromeView;
};

export type ProductionViewInput = {
  readonly messages: Messages;
  readonly locale?: Locale;
  readonly productId?: ProductId;
  readonly product?: ProductIdentity;
  readonly content?: ProductDetailContent;
  readonly evidence?: readonly EvidenceRecord[];
  readonly catalog?: readonly ProductIdentity[];
};

export const buildPageChrome = (prefix: '/' | '/es/', messages: Messages): PageChromeView => {
  const chrome = createChromeNavigation(prefix);

  const toLink = (target: {
    readonly id: string;
    readonly labelKey: string;
    readonly href: string;
  }): LinkView => ({
    id: target.id,
    label: getMessage(messages, target.labelKey),
    href: target.href,
    external: false,
    newContext: false,
  });

  return {
    brand: toLink(chrome.brand),
    header: chrome.header.map(toLink),
    contactCta: toLink(chrome.headerContact),
    footerExplore: chrome.footerExplore.map(toLink),
    footerConnect: [],
    navLabel: getMessage(messages, 'header.navLabel'),
    menuLabels: {
      open: getMessage(messages, 'header.menuOpen'),
      close: getMessage(messages, 'header.menuClose'),
      dialogLabel: getMessage(messages, 'header.menuLabel'),
    },
    footerBrand: getMessage(messages, 'header.brand'),
    footerLine: null,
    footerLegal: null,
    footerLabels: {
      explore: getMessage(messages, 'footer.explore'),
      connect: getMessage(messages, 'footer.connect'),
    },
  };
};

export const productPathForLocale = (id: ProductId, locale: Locale): string =>
  pathForLocale(getUrlPair(id), locale);

const toSiblingLink = (
  product: ProductIdentity,
  catalog: readonly ProductIdentity[],
  messages: Messages,
  locale: Locale,
): LinkView | null => {
  const sibling = getPublishedSibling(product.id, catalog);

  if (sibling === null) {
    return null;
  }

  return {
    id: 'product-sibling',
    label: `${getMessage(messages, 'product.siblingExplorePrefix')} ${getMessage(
      messages,
      sibling.nameKey,
    )}`,
    href: productPathForLocale(sibling.id, locale),
    external: false,
    newContext: false,
  };
};

/**
 * Builds the production view from approved records only. Every section that cannot be represented
 * from approved content resolves to `null`/empty so the renderer omits it without a placeholder.
 */
export const resolveProductionPageView = (input: ProductionViewInput): ProductPageView => {
  const locale = input.locale ?? 'en';
  const productId = input.productId ?? 'walday';
  const product = input.product ?? getProduct(productId);
  const content = input.content ?? productContent[product.id];
  const evidence = input.evidence ?? productEvidence;
  const catalog = input.catalog ?? products;
  const messages = input.messages;
  const introduction: IntroductionView = toIntroductionView(product, content, messages);
  const pair = getUrlPair(product.id);

  return {
    mode: 'production',
    locale,
    url: productPathForLocale(product.id, locale),
    productId: product.id,
    name: introduction.name,
    status: introduction.status,
    reviewStatus: null,
    description: introduction.description,
    problem: introduction.problem,
    audience: introduction.audience,
    media: introduction.media,
    overview: toOverviewText(content, messages),
    processIntro: toProcessIntro(content, messages),
    ecosystem: toEcosystemText(content, messages),
    capabilities: toCapabilityGroups(content, messages, evidence),
    gallery: toGalleryView(content, messages, locale),
    architecture: toArchitectureDiagramView(content.architectureDiagram, messages, evidence),
    technical: toTechnicalGroups(content, messages, evidence),
    process: toProcessViews(content, messages, evidence),
    links: toProductionLinkRows(content, messages, introduction.name),
    backLink: {
      id: 'product-back',
      label: getMessage(messages, 'product.backToEcosystem'),
      href: locale === 'es' ? '/es/#ecosystem' : '/#ecosystem',
      external: false,
      newContext: false,
    },
    sibling: toSiblingLink(product, catalog, messages, locale),
    languageLinks: languageLinksFor(pair),
    metadataPath: pathForLocale(pair, locale),
    chrome: buildPageChrome(locale === 'es' ? '/es/' : '/', messages),
  };
};

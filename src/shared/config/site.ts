import type { Locale, TranslationKey } from '@/shared/i18n/messages';

/**
 * Site configuration and authoritative per-page metadata records.
 *
 * Metadata is authored as translation keys so it follows the active locale. The approved origin
 * (SEO-OD-02) is the only source of absolute URLs. Indexability is derived from these records and
 * the indexability approvals; the record never stores a `robots` directive. Publication copy is
 * approved under SEO-OD-01 and indexability under SEO-OD-03.
 */

export type MetadataStatus = 'pending' | 'approved';

export type RobotsDirective = 'index' | 'noindex';

export type ShareImageRecord = {
  readonly src: string;
  readonly width: 1200;
  readonly height: 630;
  readonly source: string;
  readonly rights: string;
  readonly imageApprovalReference: string;
  readonly altKey: TranslationKey | null;
  readonly altApprovalReference: string | null;
};

export type PageMetadataShare = {
  readonly titleKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly image: ShareImageRecord;
};

type PageMetadataBase = {
  readonly pairId: UrlPairId;
  readonly titleKey: TranslationKey;
  readonly path: string;
};

export type PendingPageMetadata = PageMetadataBase & {
  readonly status: 'pending';
  readonly descriptionKey: null;
  readonly share: null;
  readonly approvalReference: null;
};

export type ApprovedPageMetadata = PageMetadataBase & {
  readonly status: 'approved';
  readonly descriptionKey: TranslationKey;
  readonly share: PageMetadataShare | null;
  readonly approvalReference: string;
};

/** A page metadata record. `approved` requires a non-empty approval reference. */
export type PageMetadata = PendingPageMetadata | ApprovedPageMetadata;

/** A paired English root path and Spanish `/es/` path. */
export type UrlPairId =
  'home' | 'walday' | 'walplay' | 'notFound' | 'previewHome' | 'previewWalday' | 'previewWalplay';

export type UrlPair = {
  readonly id: UrlPairId;
  readonly enPath: string;
  readonly esPath: string;
  readonly preview: boolean;
};

export const urlPairs: Readonly<Record<UrlPairId, UrlPair>> = {
  home: { id: 'home', enPath: '/', esPath: '/es/', preview: false },
  walday: {
    id: 'walday',
    enPath: '/products/walday',
    esPath: '/es/products/walday',
    preview: false,
  },
  walplay: {
    id: 'walplay',
    enPath: '/products/walplay',
    esPath: '/es/products/walplay',
    preview: false,
  },
  notFound: { id: 'notFound', enPath: '/404.html', esPath: '/es/404.html', preview: false },
  previewHome: {
    id: 'previewHome',
    enPath: '/preview.html',
    esPath: '/es/preview.html',
    preview: true,
  },
  previewWalday: {
    id: 'previewWalday',
    enPath: '/preview/products/walday/',
    esPath: '/es/preview/products/walday/',
    preview: true,
  },
  previewWalplay: {
    id: 'previewWalplay',
    enPath: '/preview/products/walplay/',
    esPath: '/es/preview/products/walplay/',
    preview: true,
  },
};

export const getUrlPair = (id: UrlPairId): UrlPair => urlPairs[id];

export const getUrlPairByPath = (path: string): UrlPair | null =>
  Object.values(urlPairs).find((pair) => pair.enPath === path || pair.esPath === path) ?? null;

/** The URL, not storage, determines the locale. */
export const localeFromPath = (path: string): Locale =>
  path === '/es' || path.startsWith('/es/') ? 'es' : 'en';

export const pathForLocale = (pair: UrlPair, locale: Locale): string =>
  locale === 'es' ? pair.esPath : pair.enPath;

export type LanguageLinks = { readonly en: string; readonly es: string };

export const languageLinksFor = (pair: UrlPair): LanguageLinks => ({
  en: pair.enPath,
  es: pair.esPath,
});

export type PageKey =
  'home' | 'homeEs' | 'walday' | 'waldayEs' | 'walplay' | 'walplayEs' | 'notFound' | 'notFoundEs';

export type PageMetadataRecord = Readonly<Record<PageKey, PageMetadata>>;

const pendingMetadata = (
  pairId: UrlPairId,
  path: string,
  titleKey: TranslationKey,
): PendingPageMetadata => ({
  pairId,
  titleKey,
  descriptionKey: null,
  share: null,
  status: 'pending',
  approvalReference: null,
  path,
});

const SHARE_RIGHTS =
  'Owner-provided Walfolio asset; approved for Walfolio social sharing under SEO-OD-04.';

const shareImage = (input: {
  readonly src: string;
  readonly source: string;
  readonly altKey: TranslationKey;
}): ShareImageRecord => ({
  src: input.src,
  width: 1200,
  height: 630,
  source: input.source,
  rights: SHARE_RIGHTS,
  imageApprovalReference: 'SEO-OD-04',
  altKey: input.altKey,
  altApprovalReference: 'SEO-OD-05',
});

const shareFor = (
  titleKey: TranslationKey,
  descriptionKey: TranslationKey,
  image: ShareImageRecord,
): PageMetadataShare => ({ titleKey, descriptionKey, image });

export const pageMetadata: PageMetadataRecord = {
  home: {
    pairId: 'home',
    path: '/',
    status: 'approved',
    titleKey: 'meta.home.title',
    descriptionKey: 'meta.home.description',
    share: shareFor(
      'meta.home.title',
      'meta.home.description',
      shareImage({
        src: '/og/home.jpg',
        source: '/images/home/hero-portrait.jpeg',
        altKey: 'meta.shareAlt.home',
      }),
    ),
    approvalReference: 'SEO-OD-01',
  },
  homeEs: {
    pairId: 'home',
    path: '/es/',
    status: 'approved',
    titleKey: 'meta.home.title',
    descriptionKey: 'meta.home.description',
    share: shareFor(
      'meta.home.title',
      'meta.home.description',
      shareImage({
        src: '/og/home.jpg',
        source: '/images/home/hero-portrait.jpeg',
        altKey: 'meta.shareAlt.homeEs',
      }),
    ),
    approvalReference: 'SEO-OD-01',
  },
  walday: {
    pairId: 'walday',
    path: '/products/walday',
    status: 'approved',
    titleKey: 'meta.walday.title',
    descriptionKey: 'meta.walday.description',
    share: shareFor(
      'meta.walday.title',
      'meta.walday.description',
      shareImage({
        src: '/og/walday-en.jpg',
        source: '/projects/walday/en/home.png',
        altKey: 'meta.shareAlt.walday',
      }),
    ),
    approvalReference: 'SEO-OD-01',
  },
  waldayEs: {
    pairId: 'walday',
    path: '/es/products/walday',
    status: 'approved',
    titleKey: 'meta.walday.title',
    descriptionKey: 'meta.walday.description',
    share: shareFor(
      'meta.walday.title',
      'meta.walday.description',
      shareImage({
        src: '/og/walday-es.jpg',
        source: '/projects/walday/es/home.png',
        altKey: 'meta.shareAlt.waldayEs',
      }),
    ),
    approvalReference: 'SEO-OD-01',
  },
  walplay: {
    pairId: 'walplay',
    path: '/products/walplay',
    status: 'approved',
    titleKey: 'meta.walplay.title',
    descriptionKey: 'meta.walplay.description',
    share: shareFor(
      'meta.walplay.title',
      'meta.walplay.description',
      shareImage({
        src: '/og/walplay-en.jpg',
        source: '/projects/walplay/en/home.png',
        altKey: 'meta.shareAlt.walplay',
      }),
    ),
    approvalReference: 'SEO-OD-01',
  },
  walplayEs: {
    pairId: 'walplay',
    path: '/es/products/walplay',
    status: 'approved',
    titleKey: 'meta.walplay.title',
    descriptionKey: 'meta.walplay.description',
    share: shareFor(
      'meta.walplay.title',
      'meta.walplay.description',
      shareImage({
        src: '/og/walplay-es.jpg',
        source: '/projects/walplay/es/home.png',
        altKey: 'meta.shareAlt.walplayEs',
      }),
    ),
    approvalReference: 'SEO-OD-01',
  },
  notFound: pendingMetadata('notFound', '/404.html', 'meta.notFound.title'),
  notFoundEs: pendingMetadata('notFound', '/es/404.html', 'meta.notFound.title'),
};

export type SiteOrigin = {
  readonly baseUrl: string | null;
  readonly approvalReference: string | null;
};

/** The approved absolute origin (SEO-OD-02), stored without a trailing slash. */
export const siteOrigin: SiteOrigin = {
  baseUrl: 'https://walfolio.waldir04.workers.dev',
  approvalReference: 'SEO-OD-02',
};

export type SiteConfig = {
  readonly locale: Locale;
  readonly baseUrl: string | null;
};

export const siteConfig: SiteConfig = {
  locale: 'en',
  baseUrl: siteOrigin.baseUrl,
};

export type AlternateLanguage = 'en' | 'es' | 'x-default';

export type AlternateLink = {
  readonly hreflang: AlternateLanguage;
  readonly href: string;
};

export type IndexablePairId = 'home' | 'walday' | 'walplay' | 'notFound';

export type IndexabilityApproval = {
  readonly approved: boolean;
  readonly approvalReference: string | null;
};

/** Explicit owner indexability approval (SEO-OD-03) for published pairs only. */
export const indexabilityApprovals: Readonly<
  Record<Exclude<IndexablePairId, 'notFound'>, IndexabilityApproval>
> = {
  home: { approved: true, approvalReference: 'SEO-OD-03' },
  walday: { approved: true, approvalReference: 'SEO-OD-03' },
  walplay: { approved: true, approvalReference: 'SEO-OD-03' },
};

const stripTrailingSlash = (value: string): string => value.replace(/\/$/, '');

/** Returns the page canonical only when an absolute base URL is approved. */
export const buildCanonicalLink = (baseUrl: string | null, path: string): string | null => {
  if (baseUrl === null) {
    return null;
  }

  return `${stripTrailingSlash(baseUrl)}${path === '/' ? '/' : path}`;
};

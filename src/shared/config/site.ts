import {
  getMessage,
  type Locale,
  type Messages,
  type TranslationKey,
} from '@/shared/i18n/messages';

/**
 * Site configuration and per-page metadata.
 *
 * Metadata is authored as translation keys so it follows the active locale. No base URL is
 * approved (OQ-24), so canonical and `hreflang` links are never emitted, and no placeholder domain
 * is shipped. Description and share metadata stay pending until the owner approves copy
 * (OQ-15/OQ-23); unpublished product pages carry `noindex`.
 */

export type MetadataStatus = 'pending' | 'approved';

export type RobotsDirective = 'index' | 'noindex';

export type PageMetadataShare = {
  readonly titleKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly image: string | null;
};

type PageMetadataBase = {
  readonly titleKey: TranslationKey;
  readonly path: string;
  readonly robots: RobotsDirective;
};

export type PendingPageMetadata = PageMetadataBase & {
  readonly status: 'pending';
  readonly descriptionKey: null;
  readonly share: null;
  readonly approvalReference: null;
  readonly robots: 'noindex' | 'index';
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

const buildPairAlternates = (baseUrl: string | null, pair: UrlPair): readonly AlternateLink[] => {
  const english = buildCanonicalLink(baseUrl, pair.enPath);
  const spanish = buildCanonicalLink(baseUrl, pair.esPath);

  if (english === null || spanish === null) {
    return [];
  }

  return [
    { hreflang: 'en', href: english },
    { hreflang: 'es', href: spanish },
    { hreflang: 'x-default', href: english },
  ];
};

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

const pendingMetadata = (path: string, robots: RobotsDirective): PendingPageMetadata => ({
  titleKey: 'meta.title',
  descriptionKey: null,
  share: null,
  status: 'pending',
  approvalReference: null,
  path,
  robots,
});

export const pageMetadata: PageMetadataRecord = {
  home: pendingMetadata('/', 'index'),
  homeEs: pendingMetadata('/es/', 'index'),
  walday: pendingMetadata('/products/walday', 'noindex'),
  waldayEs: pendingMetadata('/es/products/walday', 'noindex'),
  walplay: pendingMetadata('/products/walplay', 'noindex'),
  walplayEs: pendingMetadata('/es/products/walplay', 'noindex'),
  notFound: pendingMetadata('/404.html', 'noindex'),
  notFoundEs: pendingMetadata('/es/404.html', 'noindex'),
};

export type SiteConfig = {
  readonly locale: Locale;
  readonly baseUrl: string | null;
};

export const siteConfig: SiteConfig = {
  locale: 'en',
  baseUrl: null,
};

export type AlternateLanguage = 'en' | 'es' | 'x-default';

export type AlternateLink = {
  readonly hreflang: AlternateLanguage;
  readonly href: string;
};

/**
 * An owner-approved distinct-Spanish-URL strategy. Until this exists, no `hreflang` is emitted and
 * the in-memory locale toggle must not construct a `/es` path.
 */
export type SpanishUrlStrategy = {
  readonly esPath: string;
} | null;

const stripTrailingSlash = (value: string): string => value.replace(/\/$/, '');

/** Returns the page canonical only when an absolute base URL is approved. */
export const buildCanonicalLink = (baseUrl: string | null, path: string): string | null => {
  if (baseUrl === null) {
    return null;
  }

  return `${stripTrailingSlash(baseUrl)}${path === '/' ? '/' : path}`;
};

/**
 * Language alternates require an approved base URL and an approved distinct-Spanish-URL strategy.
 * The active locale is never used to invent a URL.
 */
export const buildLanguageAlternates = (
  baseUrl: string | null,
  path: string,
  strategy: SpanishUrlStrategy,
): readonly AlternateLink[] => {
  if (baseUrl === null || strategy === null) {
    return [];
  }

  const english = buildCanonicalLink(baseUrl, path);

  if (english === null) {
    return [];
  }

  return [
    { hreflang: 'en', href: english },
    { hreflang: 'es', href: `${stripTrailingSlash(baseUrl)}${strategy.esPath}` },
    { hreflang: 'x-default', href: english },
  ];
};

export type ResolvedShareMetadata = {
  readonly title: string;
  readonly description: string;
  readonly image: string | null;
};

export type ResolvedPageMetadata = {
  readonly title: string;
  readonly description: string | null;
  readonly share: ResolvedShareMetadata | null;
  readonly robots: RobotsDirective;
  readonly path: string;
};

/** Resolves a page metadata record through the active catalogue. */
export const resolvePageMetadata = (
  metadata: PageMetadata,
  messages: Messages,
): ResolvedPageMetadata => ({
  title: getMessage(messages, metadata.titleKey),
  description:
    metadata.status === 'approved' ? getMessage(messages, metadata.descriptionKey) : null,
  share:
    metadata.status === 'approved' && metadata.share !== null
      ? {
          title: getMessage(messages, metadata.share.titleKey),
          description: getMessage(messages, metadata.share.descriptionKey),
          image: metadata.share.image,
        }
      : null,
  robots: metadata.robots,
  path: metadata.path,
});

export type DocumentMetadata = {
  readonly lang: Locale;
  readonly title: string;
  readonly description: string | null;
};

const removeIfPresent = (element: Element | null): void => {
  if (element) {
    element.remove();
  }
};

const removeAll = (selector: string): void => {
  for (const element of Array.from(document.head.querySelectorAll(selector))) {
    element.remove();
  }
};

const setMetaContent = (name: string, content: string): void => {
  const existing = document.head.querySelector(`meta[name="${name}"]`);

  if (existing) {
    existing.setAttribute('content', content);
    return;
  }

  const meta = document.createElement('meta');
  meta.setAttribute('name', name);
  meta.setAttribute('content', content);
  document.head.append(meta);
};

const setPropertyContent = (property: string, content: string): void => {
  const existing = document.head.querySelector(`meta[property="${property}"]`);

  if (existing) {
    existing.setAttribute('content', content);
    return;
  }

  const meta = document.createElement('meta');
  meta.setAttribute('property', property);
  meta.setAttribute('content', content);
  document.head.append(meta);
};

const applyRobots = (robots: RobotsDirective): void => {
  if (robots === 'noindex') {
    setMetaContent('robots', 'noindex');
    return;
  }

  removeIfPresent(document.head.querySelector('meta[name="robots"]'));
};

const applyCanonical = (href: string | null): void => {
  removeAll('link[rel="canonical"]');

  if (href === null) {
    return;
  }

  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.append(link);
};

const applyAlternates = (alternates: readonly AlternateLink[]): void => {
  removeAll('link[rel="alternate"][hreflang]');

  for (const alternate of alternates) {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', alternate.hreflang);
    link.setAttribute('href', alternate.href);
    document.head.append(link);
  }
};

export type DocumentMetadataOptions = {
  readonly baseUrl?: string | null;
  readonly spanishUrlStrategy?: SpanishUrlStrategy;
};

/**
 * Applies the active page and locale to the document head. Canonical and `hreflang` follow the
 * approved base-URL and distinct-Spanish-URL guards; the locale toggle never dictates a URL.
 */
export const applyDocumentMetadata = (
  locale: Locale,
  messages: Messages,
  metadata: PageMetadata = pageMetadata.home,
  options: DocumentMetadataOptions = {},
): DocumentMetadata => {
  document.documentElement.lang = locale;

  const resolved = resolvePageMetadata(metadata, messages);
  document.title = resolved.title;

  if (resolved.description !== null) {
    setMetaContent('description', resolved.description);
  } else {
    removeIfPresent(document.head.querySelector('meta[name="description"]'));
  }

  if (resolved.share !== null) {
    setPropertyContent('og:title', resolved.share.title);
    setPropertyContent('og:description', resolved.share.description);

    if (resolved.share.image !== null) {
      setPropertyContent('og:image', resolved.share.image);
    }
  } else {
    removeAll('meta[property^="og:"]');
  }

  applyRobots(resolved.robots);

  const baseUrl = options.baseUrl === undefined ? siteConfig.baseUrl : options.baseUrl;
  const strategy = options.spanishUrlStrategy ?? null;
  const pair = getUrlPairByPath(resolved.path);

  applyCanonical(buildCanonicalLink(baseUrl, resolved.path));
  applyAlternates(
    strategy === null
      ? []
      : pair === null
        ? buildLanguageAlternates(baseUrl, resolved.path, strategy)
        : buildPairAlternates(baseUrl, pair),
  );

  return { lang: locale, title: resolved.title, description: resolved.description };
};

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

export type PageKey = 'home' | 'walday' | 'walplay' | 'notFound';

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
  walday: pendingMetadata('/products/walday', 'noindex'),
  walplay: pendingMetadata('/products/walplay', 'noindex'),
  notFound: pendingMetadata('/404.html', 'noindex'),
};

export type SiteConfig = {
  readonly locale: Locale;
  readonly baseUrl: string | null;
};

export const siteConfig: SiteConfig = {
  locale: 'en',
  baseUrl: null,
};

export type AlternateLink = {
  readonly hreflang: Locale;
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
  applyCanonical(buildCanonicalLink(baseUrl, resolved.path));
  applyAlternates(
    buildLanguageAlternates(baseUrl, resolved.path, options.spanishUrlStrategy ?? null),
  );

  return { lang: locale, title: resolved.title, description: resolved.description };
};

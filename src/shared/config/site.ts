import { en } from '@/shared/i18n/en';
import { getMessage, type Locale, type Messages } from '@/shared/i18n/messages';

/**
 * Site configuration and the metadata guard.
 *
 * Metadata is authored once (index.html) and resolved per active locale from this single source.
 * No base URL is approved (OQ-24), so canonical and `hreflang` links are never emitted, and no
 * placeholder domain is shipped. Description and share metadata stay `null` until the owner
 * approves copy (OQ-15/OQ-23).
 */

export type MetadataStatus = 'pending' | 'approved';

export type ShareMetadata = {
  readonly title: string;
  readonly description: string;
  readonly image: string | null;
};

export type SiteMetadata = {
  readonly title: string;
  readonly description: string | null;
  readonly share: ShareMetadata | null;
  readonly status: MetadataStatus;
};

export type SiteConfig = {
  readonly locale: Locale;
  readonly baseUrl: string | null;
  readonly metadata: SiteMetadata;
};

export const siteConfig: SiteConfig = {
  locale: 'en',
  baseUrl: null,
  metadata: {
    title: en.meta.title,
    description: null,
    share: null,
    status: 'pending',
  },
};

export type AlternateLink = {
  readonly hreflang: Locale;
  readonly href: string;
};

/** Returns the single canonical URL only when an absolute base URL is approved. */
export const buildCanonicalLink = (baseUrl: string | null): string | null => baseUrl;

/**
 * Language alternates require both an approved base URL and an approved Spanish release. With
 * either missing, the list is empty and no `hreflang` link may be emitted.
 */
export const buildLanguageAlternates = (
  baseUrl: string | null,
  spanishApprovedForRelease: boolean,
): readonly AlternateLink[] => {
  if (baseUrl === null || !spanishApprovedForRelease) {
    return [];
  }

  return [
    { hreflang: 'en', href: baseUrl },
    { hreflang: 'es', href: `${baseUrl.replace(/\/$/, '')}/es` },
  ];
};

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

/**
 * Applies the active locale to the document head without adding canonical or `hreflang` links
 * while the base URL is unapproved. `metadata` defaults to the site configuration so the guard is
 * the single source; tests supply approved fixtures to exercise the approved branch.
 */
export const applyDocumentMetadata = (
  locale: Locale,
  messages: Messages,
  metadata: SiteMetadata = siteConfig.metadata,
): DocumentMetadata => {
  document.documentElement.lang = locale;

  const title = getMessage(messages, 'meta.title');
  document.title = title;

  const description = metadata.status === 'approved' ? metadata.description : null;

  if (description !== null) {
    setMetaContent('description', description);
  } else {
    removeIfPresent(document.head.querySelector('meta[name="description"]'));
  }

  if (metadata.share !== null) {
    setPropertyContent('og:title', metadata.share.title);
    setPropertyContent('og:description', metadata.share.description);

    if (metadata.share.image !== null) {
      setPropertyContent('og:image', metadata.share.image);
    }
  } else {
    removeAll('meta[property^="og:"]');
  }

  removeIfPresent(document.head.querySelector('link[rel="canonical"]'));
  removeAll('link[rel="alternate"][hreflang]');

  return { lang: locale, title, description };
};

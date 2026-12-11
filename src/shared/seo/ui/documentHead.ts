import type { AlternateLink } from '@/shared/config/site';

import type { JsonLdRecord } from '../model/structuredData';
import type { ResolvedPageSeo } from '../model/resolvePageSeo';

/**
 * Idempotent document-head application.
 *
 * Every tag this feature owns is removed before it is re-added, so repeated hydration, locale
 * changes and React Strict Mode's double effect never duplicate managed tags. Unmanaged tags such
 * as charset, viewport, favicon and theme-color are left untouched.
 */

const MANAGED_SELECTORS = [
  'meta[name="description"]',
  'meta[name="robots"]',
  'link[rel="canonical"]',
  'link[rel="alternate"][hreflang]',
  'meta[property^="og:"]',
  'script[type="application/ld+json"]',
] as const;

const removeManagedTags = (): void => {
  for (const selector of MANAGED_SELECTORS) {
    for (const element of Array.from(document.head.querySelectorAll(selector))) {
      element.remove();
    }
  }
};

const appendMeta = (name: string, content: string): void => {
  const meta = document.createElement('meta');
  meta.setAttribute('name', name);
  meta.setAttribute('content', content);
  document.head.append(meta);
};

const appendProperty = (property: string, content: string): void => {
  const meta = document.createElement('meta');
  meta.setAttribute('property', property);
  meta.setAttribute('content', content);
  document.head.append(meta);
};

const appendCanonical = (href: string): void => {
  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.append(link);
};

const appendAlternate = (alternate: AlternateLink): void => {
  const link = document.createElement('link');
  link.setAttribute('rel', 'alternate');
  link.setAttribute('hreflang', alternate.hreflang);
  link.setAttribute('href', alternate.href);
  document.head.append(link);
};

const serializeJsonLd = (node: JsonLdRecord): string =>
  JSON.stringify(node).replaceAll('<', '\\u003c');

const appendJsonLd = (node: JsonLdRecord): void => {
  const script = document.createElement('script');
  script.setAttribute('type', 'application/ld+json');
  script.textContent = serializeJsonLd(node);
  document.head.append(script);
};

export const applyDocumentHead = (resolved: ResolvedPageSeo): void => {
  document.documentElement.lang = resolved.lang;
  document.title = resolved.title;

  removeManagedTags();

  appendMeta('robots', resolved.robots === 'index' ? 'index, follow' : 'noindex');

  if (resolved.description !== null) {
    appendMeta('description', resolved.description);
  }

  if (resolved.canonical !== null) {
    appendCanonical(resolved.canonical);
  }

  for (const alternate of resolved.alternates) {
    appendAlternate(alternate);
  }

  const openGraph = resolved.openGraph;

  if (openGraph !== null) {
    appendProperty('og:title', openGraph.title);
    appendProperty('og:description', openGraph.description);
    appendProperty('og:type', openGraph.type);
    appendProperty('og:url', openGraph.url);
    appendProperty('og:image', openGraph.image);
    appendProperty('og:image:width', String(openGraph.imageWidth));
    appendProperty('og:image:height', String(openGraph.imageHeight));
    appendProperty('og:image:alt', openGraph.imageAlt);
    appendProperty('og:locale', openGraph.locale);
    appendProperty('og:locale:alternate', openGraph.localeAlternate);
  }

  for (const node of resolved.structuredData) {
    appendJsonLd(node);
  }
};

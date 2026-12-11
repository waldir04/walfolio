import type { AlternateLink } from '@/shared/config/site';

/**
 * Build-only `robots.txt` and `sitemap.xml` builders.
 *
 * They are generated from the same resolved page payloads as the document head, so the discoverable
 * URL set cannot drift from the page metadata. This module is imported only by the build scripts;
 * it is never exported from the client-safe SEO barrel.
 */

export type SitemapPage = {
  readonly canonical: string;
  readonly alternates: readonly AlternateLink[];
};

const XML_ENTITIES: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

const escapeXml = (value: string): string =>
  value.replace(/[&<>"']/g, (character) => XML_ENTITIES[character] ?? character);

const assertOrigin = (origin: string | null): string => {
  if (origin === null || origin.trim() === '') {
    throw new Error('Cannot build SEO site files without an approved site origin.');
  }

  return origin.replace(/\/$/, '');
};

export const buildRobots = (origin: string | null): string => {
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /preview', 'Disallow: /es/preview'];

  if (origin !== null && origin.trim() !== '') {
    lines.push('', `Sitemap: ${assertOrigin(origin)}/sitemap.xml`);
  }

  return `${lines.join('\n')}\n`;
};

export const buildSitemap = (pages: readonly SitemapPage[], origin: string | null): string => {
  assertOrigin(origin);

  const entries = pages.map((page) => {
    const alternates = page.alternates
      .map(
        (alternate) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alternate.hreflang)}" href="${escapeXml(alternate.href)}" />`,
      )
      .join('\n');

    return [
      '  <url>',
      `    <loc>${escapeXml(page.canonical)}</loc>`,
      ...(alternates === '' ? [] : [alternates]),
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
};

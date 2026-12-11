import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';

import { buildRobots, buildSitemap, type SitemapPage } from '@/shared/seo/model/siteFiles';
import { getUrlPair, pageMetadata, pathForLocale, type PageKey } from '@/shared/config/site';
import { resolveMessages } from '@/shared/i18n/es';
import { resolvePageSeo } from '@/shared/seo';

const origin = 'https://walfolio.waldir04.workers.dev';

const PUBLISHED: readonly { key: PageKey; locale: 'en' | 'es' }[] = [
  { key: 'home', locale: 'en' },
  { key: 'homeEs', locale: 'es' },
  { key: 'walday', locale: 'en' },
  { key: 'waldayEs', locale: 'es' },
  { key: 'walplay', locale: 'en' },
  { key: 'walplayEs', locale: 'es' },
];

const sitemapPages = (): readonly SitemapPage[] =>
  PUBLISHED.map(({ key, locale }) => {
    const record = pageMetadata[key];
    const resolved = resolvePageSeo({
      record,
      locale,
      messages: resolveMessages(locale),
      origin,
      productPublication:
        record.pairId === 'walday' || record.pairId === 'walplay' ? 'published' : null,
    });

    if (resolved.canonical === null) {
      throw new Error(`Expected an indexable canonical for ${key}`);
    }

    return { canonical: resolved.canonical, alternates: resolved.alternates };
  });

const parseSitemap = (xml: string) => {
  const dom = new JSDOM(xml, { contentType: 'text/xml' });
  const { document } = dom.window;

  return Array.from(document.getElementsByTagName('url')).map((url) => ({
    loc: url.getElementsByTagName('loc')[0]?.textContent ?? null,
    alternates: Array.from(url.getElementsByTagName('xhtml:link')).map((link) => [
      link.getAttribute('hreflang'),
      link.getAttribute('href'),
    ]),
  }));
};

describe('sitemap.xml', () => {
  it('lists exactly the six published URLs in deterministic order', () => {
    const entries = parseSitemap(buildSitemap(sitemapPages(), origin));

    expect(entries.map((entry) => entry.loc)).toEqual([
      `${origin}/`,
      `${origin}/es/`,
      `${origin}/products/walday`,
      `${origin}/es/products/walday`,
      `${origin}/products/walplay`,
      `${origin}/es/products/walplay`,
    ]);
  });

  it('matches every loc to the page canonical', () => {
    const pages = sitemapPages();
    const entries = parseSitemap(buildSitemap(pages, origin));

    expect(entries.map((entry) => entry.loc)).toEqual(pages.map((page) => page.canonical));
  });

  it('emits reciprocal alternates identical to the page hreflang', () => {
    const pages = sitemapPages();
    const entries = parseSitemap(buildSitemap(pages, origin));

    entries.forEach((entry, index) => {
      expect(entry.alternates).toEqual(
        pages[index]?.alternates.map((alternate) => [alternate.hreflang, alternate.href]),
      );
      expect(entry.alternates).toHaveLength(3);
    });
  });

  it('never emits lastmod, changefreq or priority', () => {
    const xml = buildSitemap(sitemapPages(), origin);

    expect(xml).not.toContain('<lastmod');
    expect(xml).not.toContain('<changefreq');
    expect(xml).not.toContain('<priority');
  });

  it('never lists preview or not-found routes', () => {
    const xml = buildSitemap(sitemapPages(), origin);

    expect(xml).not.toContain('/preview');
    expect(xml).not.toContain('/404');
  });

  it('is deterministic', () => {
    expect(buildSitemap(sitemapPages(), origin)).toBe(buildSitemap(sitemapPages(), origin));
  });

  it('fails loudly without an approved origin', () => {
    expect(() => buildSitemap(sitemapPages(), null)).toThrow(/origin/i);
  });
});

describe('robots.txt', () => {
  it('allows public crawling, disallows both preview prefixes and references the sitemap', () => {
    expect(buildRobots(origin)).toBe(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /preview',
        'Disallow: /es/preview',
        '',
        `Sitemap: ${origin}/sitemap.xml`,
        '',
      ].join('\n'),
    );
  });

  it('omits the sitemap line when the origin is withdrawn', () => {
    const robots = buildRobots(null);

    expect(robots).not.toContain('Sitemap:');
    expect(robots.endsWith('\n')).toBe(true);
  });
});

describe('published URL set', () => {
  it('matches the indexable D-017 pairs in order', () => {
    const expected = PUBLISHED.map(({ key, locale }) => {
      const pair = getUrlPair(pageMetadata[key].pairId);
      return `${origin}${pathForLocale(pair, locale)}`;
    });

    const entries = parseSitemap(buildSitemap(sitemapPages(), origin));

    expect(entries.map((entry) => entry.loc)).toEqual(expected);
  });
});

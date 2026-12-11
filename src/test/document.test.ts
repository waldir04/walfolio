import { beforeEach, describe, expect, it } from 'vitest';

import { en } from '@/shared/i18n/en';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import {
  applyDocumentMetadata,
  buildCanonicalLink,
  buildLanguageAlternates,
  pageMetadata,
  siteConfig,
  type ApprovedPageMetadata,
} from '@/shared/config/site';

import indexHtml from '../../index.html?raw';
import appSource from '../app/App.tsx?raw';

const approvedMetadata: ApprovedPageMetadata = {
  titleKey: 'meta.title',
  descriptionKey: 'product.overviewHeading',
  share: {
    titleKey: 'meta.title',
    descriptionKey: 'product.overviewHeading',
    image: null,
  },
  status: 'approved',
  approvalReference: 'OQ-15 approved',
  path: '/products/walday',
  robots: 'noindex',
};

const approvedBaseUrl = 'https://walfolio.example.test';

beforeEach(() => {
  document.head.innerHTML = '';
});

describe('index.html', () => {
  it('declares English as the document language', () => {
    expect(indexHtml).toContain('<html lang="en">');
  });

  it('has exactly one root mount node and the module entry', () => {
    expect(indexHtml.match(/id="root"/g)).toHaveLength(1);
    expect(indexHtml).toContain('type="module"');
    expect(indexHtml).toContain('src="/src/main.tsx"');
  });

  it('uses exactly one title from the English catalogue fallback', () => {
    expect(indexHtml.match(/<title>/g)).toHaveLength(1);
    expect(indexHtml).toContain(`<title>${en.meta.title}</title>`);
  });

  it('contains exactly the approved favicon and theme color and no other metadata or asset reference', () => {
    expect(indexHtml.match(/rel="icon"/g)).toHaveLength(1);
    expect(indexHtml).toContain('<link rel="icon" href="/logo.svg" type="image/svg+xml" />');
    expect(indexHtml.match(/name="theme-color"/g)).toHaveLength(1);
    expect(indexHtml).toContain('<meta name="theme-color" content="#0B1215" />');
    expect(indexHtml).not.toMatch(/<meta[^>]+name="description"/);
    expect(indexHtml).not.toMatch(/rel="canonical"/);
    expect(indexHtml).not.toMatch(/rel="alternate"[^>]*hreflang/);
    expect(indexHtml).not.toMatch(/property="og:/);
    expect(indexHtml).not.toMatch(/name="twitter:/);
    expect(indexHtml).not.toMatch(/application\/ld\+json/);
    expect(indexHtml).not.toMatch(/<img\b/);
    expect(indexHtml).not.toMatch(/\.(png|jpe?g|webp|avif|woff2?)\b/);
  });

  it('contains no analytics, tracking, or accessibility conformance claim', () => {
    expect(indexHtml).not.toMatch(/gtag|googletagmanager|analytics|plausible|matomo/i);
    expect(indexHtml).not.toMatch(/WCAG|conformance/i);
  });

  it('keeps user-facing copy out of the application shell source', () => {
    expect(appSource).not.toContain(en.meta.title);
  });
});

describe('base-URL and alternate guards', () => {
  it('emits no canonical or alternate while the base URL is unapproved', () => {
    expect(siteConfig.baseUrl).toBeNull();
    expect(buildCanonicalLink(siteConfig.baseUrl, '/products/walday')).toBeNull();
    expect(buildLanguageAlternates(siteConfig.baseUrl, '/products/walday', null)).toEqual([]);
    expect(
      buildLanguageAlternates(siteConfig.baseUrl, '/products/walday', { esPath: '/es' }),
    ).toEqual([]);
  });

  it('derives one page-specific canonical and alternates only from approved inputs', () => {
    expect(buildCanonicalLink(approvedBaseUrl, '/products/walday')).toBe(
      `${approvedBaseUrl}/products/walday`,
    );
    expect(buildCanonicalLink(approvedBaseUrl, '/')).toBe(`${approvedBaseUrl}/`);
    expect(buildLanguageAlternates(approvedBaseUrl, '/products/walday', null)).toEqual([]);
    expect(
      buildLanguageAlternates(approvedBaseUrl, '/products/walday', { esPath: '/es/' }),
    ).toEqual([
      { hreflang: 'en', href: `${approvedBaseUrl}/products/walday` },
      { hreflang: 'es', href: `${approvedBaseUrl}/es/` },
      { hreflang: 'x-default', href: `${approvedBaseUrl}/products/walday` },
    ]);
  });
});

describe('pending page metadata', () => {
  it('uses the brand fallback title, omits description/share/canonical/hreflang, and noindexes a product', () => {
    const messages = resolveMessages('en');

    const applied = applyDocumentMetadata('en', messages, pageMetadata.walday);

    expect(applied.lang).toBe('en');
    expect(applied.title).toBe(en.meta.title);
    expect(applied.description).toBeNull();
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(en.meta.title);
    expect(document.head.querySelector('meta[name="description"]')).toBeNull();
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
    expect(document.head.querySelector('meta[property^="og:"]')).toBeNull();
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );
  });

  it('keeps the home page indexable and free of canonical while the base URL is null', () => {
    applyDocumentMetadata('es', resolveMessages('es'), pageMetadata.home);

    expect(document.documentElement.lang).toBe('es');
    expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });

  it('never constructs a /es URL from the locale toggle', () => {
    applyDocumentMetadata('es', resolveMessages('es'), pageMetadata.walplay, {
      baseUrl: approvedBaseUrl,
    });

    const alternates = Array.from(
      document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]'),
    );
    expect(alternates).toEqual([]);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${approvedBaseUrl}/products/walplay`,
    );
  });
});

describe('approved metadata fixture', () => {
  it('applies one description, approved share tags, noindex, and one page-specific canonical', () => {
    const messages = resolveMessages('en');

    applyDocumentMetadata('en', messages, approvedMetadata, { baseUrl: approvedBaseUrl });

    const descriptions = document.head.querySelectorAll('meta[name="description"]');
    expect(descriptions).toHaveLength(1);
    expect(descriptions[0]).toHaveAttribute(
      'content',
      getMessage(messages, 'product.overviewHeading'),
    );
    expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      en.meta.title,
    );
    expect(document.head.querySelector('meta[property="og:image"]')).toBeNull();
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      `${approvedBaseUrl}/products/walday`,
    );
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });

  it('updates existing metadata without duplicating it on a locale switch', () => {
    const share = approvedMetadata.share;

    if (share === null) {
      throw new Error('Expected approved share metadata');
    }

    const withImage = {
      ...approvedMetadata,
      share: { ...share, image: `${approvedBaseUrl}/share.png` },
    };

    applyDocumentMetadata('en', resolveMessages('en'), withImage, { baseUrl: approvedBaseUrl });
    applyDocumentMetadata('es', resolveMessages('es'), withImage, { baseUrl: approvedBaseUrl });

    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      `${approvedBaseUrl}/share.png`,
    );
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.documentElement.lang).toBe('es');
  });

  it('emits alternates only with an approved distinct-Spanish-URL strategy', () => {
    applyDocumentMetadata('es', resolveMessages('es'), approvedMetadata, {
      baseUrl: approvedBaseUrl,
      spanishUrlStrategy: { esPath: '/es/' },
    });

    const alternates = Array.from(
      document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]'),
    );
    expect(alternates).toHaveLength(3);
    expect(alternates.map((link) => link.getAttribute('hreflang'))).toEqual([
      'en',
      'es',
      'x-default',
    ]);
    expect(alternates[0]?.getAttribute('href')).toBe(`${approvedBaseUrl}/products/walday`);
    expect(alternates[1]?.getAttribute('href')).toBe(`${approvedBaseUrl}/es/products/walday`);
    expect(alternates[2]?.getAttribute('href')).toBe(`${approvedBaseUrl}/products/walday`);
  });
});

describe('per-URL bilingual metadata and alternates', () => {
  const spanishMetadata: ApprovedPageMetadata = {
    titleKey: 'product.galleryHeading',
    descriptionKey: 'product.featuresHeading',
    share: {
      titleKey: 'product.galleryHeading',
      descriptionKey: 'product.featuresHeading',
      image: null,
    },
    status: 'approved',
    approvalReference: 'WLD-ES-12',
    path: '/es/products/walday',
    robots: 'index',
  };

  it('emits unique per-URL title and description for English and Spanish', () => {
    applyDocumentMetadata('en', resolveMessages('en'), approvedMetadata, {
      baseUrl: approvedBaseUrl,
    });

    const englishTitle = document.title;
    const englishDescription = document.head
      .querySelector('meta[name="description"]')
      ?.getAttribute('content');

    document.head.innerHTML = '';

    applyDocumentMetadata('es', resolveMessages('es'), spanishMetadata, {
      baseUrl: approvedBaseUrl,
    });

    const spanishTitle = document.title;
    const spanishDescription = document.head
      .querySelector('meta[name="description"]')
      ?.getAttribute('content');

    expect(englishTitle).not.toBe(spanishTitle);
    expect(englishDescription).not.toBe(spanishDescription);
    expect(document.documentElement.lang).toBe('es');
    expect(document.querySelectorAll('meta[name="description"]')).toHaveLength(1);
  });

  it('suppresses canonical and hreflang without an approved base URL', () => {
    applyDocumentMetadata('es', resolveMessages('es'), spanishMetadata, {
      baseUrl: null,
      spanishUrlStrategy: { esPath: '/es/products/walday' },
    });

    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });

  it('emits one self-canonical and reciprocal en/es/x-default links per URL', () => {
    for (const [locale, metadata, selfPath] of [
      ['en', approvedMetadata, '/products/walday'],
      ['es', spanishMetadata, '/es/products/walday'],
    ] as const) {
      document.head.innerHTML = '';

      applyDocumentMetadata(locale, resolveMessages(locale), metadata, {
        baseUrl: approvedBaseUrl,
        spanishUrlStrategy: { esPath: '/es/products/walday' },
      });

      const canonicals = Array.from(
        document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
      );
      const alternates = Array.from(
        document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]'),
      );

      expect(canonicals).toHaveLength(1);
      expect(canonicals[0]?.getAttribute('href')).toBe(`${approvedBaseUrl}${selfPath}`);
      expect(alternates).toHaveLength(3);
      expect(alternates.map((link) => link.getAttribute('hreflang'))).toEqual([
        'en',
        'es',
        'x-default',
      ]);
      expect(new Set(alternates.map((link) => link.getAttribute('href'))).size).toBe(2);
    }
  });
});

import { describe, expect, it } from 'vitest';

import { en } from '@/shared/i18n/en';
import { resolveMessages } from '@/shared/i18n/es';
import {
  applyDocumentMetadata,
  buildCanonicalLink,
  buildLanguageAlternates,
  siteConfig,
} from '@/shared/config/site';

import indexHtml from '../../index.html?raw';
import appSource from '../app/App.tsx?raw';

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

  it('contains no description, canonical, social, structured-data, favicon, or asset reference', () => {
    expect(indexHtml).not.toMatch(/<meta[^>]+name="description"/);
    expect(indexHtml).not.toMatch(/rel="canonical"/);
    expect(indexHtml).not.toMatch(/rel="alternate"[^>]*hreflang/);
    expect(indexHtml).not.toMatch(/property="og:/);
    expect(indexHtml).not.toMatch(/name="twitter:/);
    expect(indexHtml).not.toMatch(/application\/ld\+json/);
    expect(indexHtml).not.toMatch(/rel="icon"/);
    expect(indexHtml).not.toMatch(/<img\b/);
    expect(indexHtml).not.toMatch(/\.(png|jpe?g|svg|webp|avif|woff2?)\b/);
  });

  it('contains no analytics, tracking, or accessibility conformance claim', () => {
    expect(indexHtml).not.toMatch(/gtag|googletagmanager|analytics|plausible|matomo/i);
    expect(indexHtml).not.toMatch(/WCAG|conformance/i);
  });

  it('keeps user-facing copy out of the application shell source', () => {
    expect(appSource).not.toContain(en.meta.title);
  });
});

describe('metadata guard', () => {
  it('emits no canonical and no hreflang while the base URL is unapproved', () => {
    expect(siteConfig.baseUrl).toBeNull();
    expect(buildCanonicalLink(siteConfig.baseUrl)).toBeNull();
    expect(buildLanguageAlternates(siteConfig.baseUrl, true)).toEqual([]);
  });

  it('derives exactly one canonical and matching alternates from an approved base URL', () => {
    const baseUrl = 'https://walfolio.example.test';

    expect(buildCanonicalLink(baseUrl)).toBe(baseUrl);
    expect(buildLanguageAlternates(baseUrl, true)).toEqual([
      { hreflang: 'en', href: baseUrl },
      { hreflang: 'es', href: `${baseUrl}/es` },
    ]);
    expect(buildLanguageAlternates(baseUrl, false)).toEqual([]);
  });

  it('applies the active locale title, omits a pending description, and never adds canonical', () => {
    const messages = resolveMessages('en');

    const applied = applyDocumentMetadata('en', messages);

    expect(applied.lang).toBe('en');
    expect(applied.title).toBe(en.meta.title);
    expect(applied.description).toBeNull();
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(en.meta.title);
    expect(document.head.querySelector('meta[name="description"]')).toBeNull();
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });

  it('updates lang on switch without adding canonical or hreflang', () => {
    const spanish = resolveMessages('es');

    const applied = applyDocumentMetadata('es', spanish);

    expect(applied.lang).toBe('es');
    expect(document.documentElement.lang).toBe('es');
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });
});

describe('approved metadata fixture', () => {
  const approvedMetadata = {
    title: 'Walfolio — Professional Portfolio',
    description: 'An owner-approved description.',
    share: {
      title: 'Walfolio',
      description: 'An owner-approved share description.',
      image: null,
    },
    status: 'approved' as const,
  };

  it('applies exactly one description and share metadata when approved', () => {
    applyDocumentMetadata('en', resolveMessages('en'), approvedMetadata);

    const descriptions = document.head.querySelectorAll('meta[name="description"]');
    expect(descriptions).toHaveLength(1);
    expect(descriptions[0]).toHaveAttribute('content', approvedMetadata.description);
    expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      'Walfolio',
    );
    expect(document.head.querySelector('meta[property="og:image"]')).toBeNull();
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
    expect(document.head.querySelector('link[rel="alternate"][hreflang]')).toBeNull();
  });

  it('updates existing metadata without duplicating it on a locale switch', () => {
    const withImage = {
      ...approvedMetadata,
      share: { ...approvedMetadata.share, image: 'https://walfolio.example.test/share.png' },
    };

    applyDocumentMetadata('es', resolveMessages('es'), withImage);

    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      'https://walfolio.example.test/share.png',
    );
    expect(document.documentElement.lang).toBe('es');
  });
});

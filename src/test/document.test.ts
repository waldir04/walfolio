import { beforeEach, describe, expect, it } from 'vitest';

import { en } from '@/shared/i18n/en';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { buildCanonicalLink, pageMetadata, siteConfig, siteOrigin } from '@/shared/config/site';
import { resolvePageSeo } from '@/shared/seo';

import indexHtml from '../../index.html?raw';
import appSource from '../app/App.tsx?raw';

const approvedBaseUrl = 'https://walfolio.example.test';
const origin = siteOrigin.baseUrl;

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
    expect(indexHtml).not.toMatch(/<meta[^>]+name="robots"/);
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

describe('approved site origin and canonical guards', () => {
  it('stores the approved origin without a trailing slash', () => {
    expect(origin).toBe('https://walfolio.waldir04.workers.dev');
    expect(siteOrigin.approvalReference).toBe('SEO-OD-02');
    expect(siteConfig.baseUrl).toBe(origin);
  });

  it('emits no canonical without an approved base URL', () => {
    expect(buildCanonicalLink(null, '/products/walday')).toBeNull();
  });

  it('derives page-specific canonicals from the approved origin', () => {
    expect(buildCanonicalLink(approvedBaseUrl, '/products/walday')).toBe(
      `${approvedBaseUrl}/products/walday`,
    );
    expect(buildCanonicalLink(approvedBaseUrl, '/')).toBe(`${approvedBaseUrl}/`);
  });
});

describe('record resolution', () => {
  it('resolves the pending not-found record as noindex without absolute URLs', () => {
    const resolved = resolvePageSeo({
      record: pageMetadata.notFound,
      locale: 'en',
      messages: resolveMessages('en'),
      origin,
    });

    expect(resolved.robots).toBe('noindex');
    expect(resolved.title).toBe(en.meta.notFound.title);
    expect(resolved.description).toBeNull();
    expect(resolved.canonical).toBeNull();
    expect(resolved.alternates).toEqual([]);
    expect(resolved.openGraph).toBeNull();
    expect(resolved.structuredData).toEqual([]);
  });

  it('resolves the approved home record as indexable with canonical and alternates', () => {
    const resolved = resolvePageSeo({
      record: pageMetadata.home,
      locale: 'en',
      messages: resolveMessages('en'),
      origin,
    });

    expect(resolved.robots).toBe('index');
    expect(resolved.description).toBe(en.meta.home.description);
    expect(resolved.canonical).toBe(`${origin}/`);
    expect(resolved.alternates.map((link) => link.hreflang)).toEqual(['en', 'es', 'x-default']);
    expect(resolved.openGraph).not.toBeNull();
    expect(resolved.openGraph?.url).toBe(`${origin}/`);
    expect(resolved.openGraph?.image).toBe(`${origin}/og/home.jpg`);
    expect(resolved.structuredData).toHaveLength(2);
  });

  it('resolves a pending pair as noindex even with a share image', () => {
    const approved = pageMetadata.walday;
    const pending = {
      pairId: approved.pairId,
      path: approved.path,
      titleKey: approved.titleKey,
      status: 'pending' as const,
      descriptionKey: null,
      share: null,
      approvalReference: null,
    };

    const resolved = resolvePageSeo({
      record: pending,
      locale: 'en',
      messages: resolveMessages('en'),
      origin,
    });

    expect(resolved.robots).toBe('noindex');
    expect(resolved.description).toBeNull();
    expect(resolved.canonical).toBeNull();
  });
});

describe('copy keys', () => {
  it('keeps the approved titles and descriptions page-specific', () => {
    const messages = resolveMessages('en');

    expect(getMessage(messages, 'meta.home.title')).not.toBe(
      getMessage(messages, 'meta.walday.title'),
    );
    expect(getMessage(messages, 'meta.walday.title')).not.toBe(
      getMessage(messages, 'meta.walplay.title'),
    );
  });
});

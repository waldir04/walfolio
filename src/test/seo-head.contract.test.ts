import { JSDOM } from 'jsdom';
import { beforeEach, describe, expect, it } from 'vitest';

import { injectPrerenderedHtml } from '../../scripts/prerender';
import { pageMetadata, type ApprovedPageMetadata, type PageMetadata } from '@/shared/config/site';
import { resolveMessages } from '@/shared/i18n/es';
import { applyDocumentHead, resolvePageSeo } from '@/shared/seo';

const origin = 'https://walfolio.example.test';

const shell = `<!doctype html><html lang="en"><head><title>Walfolio</title><meta charset="UTF-8" /><link rel="icon" href="/logo.svg" type="image/svg+xml" /><meta name="theme-color" content="#0B1215" /></head><body><div id="root"></div></body></html>`;

const withApprovedAlt = (record: PageMetadata): ApprovedPageMetadata => {
  if (record.status !== 'approved' || record.share === null) {
    throw new Error('Fixture requires an approved record with a share image');
  }

  return {
    ...record,
    share: {
      ...record.share,
      image: { ...record.share.image, altApprovalReference: 'SEO-OD-05' },
    },
  };
};

const resolve = (record: PageMetadata, locale: 'en' | 'es', inputOrigin: string | null = origin) =>
  resolvePageSeo({
    record,
    locale,
    messages: resolveMessages(locale),
    origin: inputOrigin,
    productPublication:
      record.pairId === 'walday' || record.pairId === 'walplay' ? 'published' : null,
  });

const managedMetadata = (doc: Document) => ({
  lang: doc.documentElement.lang,
  title: doc.title,
  robots: doc.head.querySelector('meta[name="robots"]')?.getAttribute('content') ?? null,
  description: doc.head.querySelector('meta[name="description"]')?.getAttribute('content') ?? null,
  canonical: doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
  alternates: Array.from(doc.head.querySelectorAll('link[rel="alternate"][hreflang]')).map(
    (link) => [link.getAttribute('hreflang'), link.getAttribute('href')],
  ),
  openGraph: Array.from(doc.head.querySelectorAll('meta[property^="og:"]')).map((meta) => [
    meta.getAttribute('property'),
    meta.getAttribute('content'),
  ]),
  jsonLd: Array.from(doc.head.querySelectorAll('script[type="application/ld+json"]')).map(
    (script) => JSON.parse(script.textContent ?? '{}') as unknown,
  ),
});

beforeEach(() => {
  document.head.innerHTML = '';
});

describe('Open Graph atomicity', () => {
  it('emits the complete field set when every input is approved', () => {
    const resolved = resolve(withApprovedAlt(pageMetadata.walday), 'en');
    const openGraph = resolved.openGraph;

    expect(openGraph).not.toBeNull();
    expect(openGraph?.image).toBe(`${origin}/og/walday-en.jpg`);
    expect(openGraph?.imageWidth).toBe(1200);
    expect(openGraph?.imageHeight).toBe(630);
    expect(openGraph?.imageAlt).toBe(resolveMessages('en').meta.shareAlt.walday);
    expect(openGraph?.url).toBe(resolved.canonical);
  });

  it('emits reciprocal en_US/es_ES locale values', () => {
    expect(resolve(withApprovedAlt(pageMetadata.walday), 'en').openGraph).toMatchObject({
      locale: 'en_US',
      localeAlternate: 'es_ES',
    });

    expect(resolve(withApprovedAlt(pageMetadata.waldayEs), 'es').openGraph).toMatchObject({
      locale: 'es_ES',
      localeAlternate: 'en_US',
    });
  });

  it('suppresses the whole record when alt approval is missing', () => {
    const record = pageMetadata.walday;

    if (record.status !== 'approved' || record.share === null) {
      throw new Error('Fixture requires an approved share record');
    }

    const withoutAlt: PageMetadata = {
      ...record,
      share: {
        ...record.share,
        image: { ...record.share.image, altApprovalReference: null },
      },
    };

    expect(resolve(withoutAlt, 'en').openGraph).toBeNull();
  });

  it('suppresses the whole record when the share record is missing', () => {
    const withoutShare = { ...pageMetadata.walday, share: null } as PageMetadata;

    expect(resolve(withoutShare, 'en').openGraph).toBeNull();
  });

  it('suppresses the whole record when the origin is missing', () => {
    const resolved = resolve(withApprovedAlt(pageMetadata.walday), 'en', null);

    expect(resolved.openGraph).toBeNull();
    expect(resolved.canonical).toBeNull();
    expect(resolved.alternates).toEqual([]);
  });

  it('never returns a partial record', () => {
    const withAltKeyButApproval = withApprovedAlt(pageMetadata.walday);

    if (withAltKeyButApproval.share === null) {
      throw new Error('Expected share fixture');
    }

    const missingAltKey: PageMetadata = {
      ...withAltKeyButApproval,
      share: {
        ...withAltKeyButApproval.share,
        image: { ...withAltKeyButApproval.share.image, altKey: null },
      },
    };

    expect(resolve(missingAltKey, 'en').openGraph).toBeNull();
  });
});

describe('canonical and alternates', () => {
  it('emits one self-canonical and three reciprocal alternates per indexable pair', () => {
    for (const [record, locale] of [
      [pageMetadata.walday, 'en'],
      [pageMetadata.waldayEs, 'es'],
    ] as const) {
      const resolved = resolve(record, locale);

      expect(resolved.robots).toBe('index');
      expect(resolved.canonical).toBe(`${origin}${record.path}`);
      expect(resolved.alternates).toHaveLength(3);
      expect(resolved.alternates.map((link) => link.hreflang)).toEqual(['en', 'es', 'x-default']);
      expect(resolved.alternates[2]?.href).toBe(`${origin}/products/walday`);
    }
  });

  it('preserves the homepage slash and never adds a trailing slash to product paths', () => {
    expect(resolve(pageMetadata.home, 'en').canonical).toBe(`${origin}/`);
    expect(resolve(pageMetadata.walday, 'en').canonical).toBe(`${origin}/products/walday`);
  });

  it('emits zero canonical and zero alternates on a noindex page', () => {
    const resolved = resolve(pageMetadata.notFound, 'en');

    expect(resolved.robots).toBe('noindex');
    expect(resolved.canonical).toBeNull();
    expect(resolved.alternates).toEqual([]);
    expect(resolved.openGraph).toBeNull();
  });
});

describe('prerendered and hydrated parity', () => {
  it('produces identical managed metadata from the prerender and the DOM applier', () => {
    const resolved = resolve(pageMetadata.home, 'en');

    const prerendered = new JSDOM(injectPrerenderedHtml(shell, '<main>Home</main>', resolved));
    applyDocumentHead(resolved);

    expect(managedMetadata(prerendered.window.document)).toEqual(managedMetadata(document));
  });

  it('stays idempotent under repeated application', () => {
    const resolved = resolve(pageMetadata.walday, 'en');

    applyDocumentHead(resolved);
    applyDocumentHead(resolved);
    applyDocumentHead(resolved);

    expect(document.head.querySelectorAll('meta[name="robots"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(3);
    expect(document.head.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(1);
  });

  it('escapes JSON-LD so a script cannot break out', () => {
    const resolved = resolve(pageMetadata.home, 'en');
    const html = injectPrerenderedHtml(shell, '', resolved);

    expect(html).toContain('application/ld+json');
    expect(html).not.toMatch(/application\/ld\+json">[^<]*<\/script><script>/);
  });
});

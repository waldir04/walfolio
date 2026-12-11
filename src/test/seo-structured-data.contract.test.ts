import { describe, expect, it } from 'vitest';

import { injectPrerenderedHtml } from '../../scripts/prerender';
import { pageMetadata, type PageMetadata } from '@/shared/config/site';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { resolvePageSeo, type JsonLdRecord } from '@/shared/seo';

const origin = 'https://walfolio.example.test';
const forbidden = [
  'aggregateRating',
  'review',
  'rating',
  'offers',
  'price',
  'availability',
  'priceCurrency',
  'installUrl',
  'downloadUrl',
];

const resolve = (record: PageMetadata, locale: 'en' | 'es', inputOrigin: string | null = origin) =>
  resolvePageSeo({
    record,
    locale,
    messages: resolveMessages(locale),
    origin: inputOrigin,
    productPublication:
      record.pairId === 'walday' || record.pairId === 'walplay' ? 'published' : null,
  });

const collectKeys = (value: unknown, keys: string[] = []): string[] => {
  if (Array.isArray(value)) {
    value.forEach((item) => collectKeys(item, keys));
    return keys;
  }

  if (typeof value === 'object' && value !== null) {
    for (const [key, child] of Object.entries(value)) {
      keys.push(key);
      collectKeys(child, keys);
    }
  }

  return keys;
};

const byType = (nodes: readonly JsonLdRecord[]) => nodes.map((node) => node['@type']);

describe('structured data mapping', () => {
  it('emits WebSite and Person on the home page', () => {
    const resolved = resolve(pageMetadata.home, 'en');

    expect(byType(resolved.structuredData)).toEqual(['WebSite', 'Person']);
  });

  it('emits WebSite and Person on the Spanish home page with the Spanish role', () => {
    const resolved = resolve(pageMetadata.homeEs, 'es');
    const person = resolved.structuredData.find((node) => node['@type'] === 'Person');
    const messages = resolveMessages('es');

    expect(byType(resolved.structuredData)).toEqual(['WebSite', 'Person']);
    expect(person).toMatchObject({
      name: getMessage(messages, 'footer.brand'),
      jobTitle: getMessage(messages, 'hero.headline'),
    });
    expect(resolved.structuredData[0]).toMatchObject({ inLanguage: 'es' });
  });

  it('emits one SoftwareApplication per published product page', () => {
    for (const [record, locale] of [
      [pageMetadata.walday, 'en'],
      [pageMetadata.waldayEs, 'es'],
      [pageMetadata.walplay, 'en'],
      [pageMetadata.walplayEs, 'es'],
    ] as const) {
      const resolved = resolve(record, locale);
      const node = resolved.structuredData[0];
      const messages = resolveMessages(locale);
      const productId = record.pairId as 'walday' | 'walplay';

      expect(byType(resolved.structuredData)).toEqual(['SoftwareApplication']);
      expect(node).toMatchObject({
        name: getMessage(messages, `ecosystem.products.${productId}.name`),
        description: getMessage(messages, `ecosystem.products.${productId}.summary`),
        inLanguage: locale,
      });
      expect((node as { url?: string }).url).toBe(resolved.canonical);
    }
  });

  it('emits nothing on not-found and noindex pages', () => {
    expect(resolve(pageMetadata.notFound, 'en').structuredData).toEqual([]);
    expect(resolve(pageMetadata.notFoundEs, 'es').structuredData).toEqual([]);

    const pending = { ...pageMetadata.walday, status: 'pending' as const } as PageMetadata;

    expect(resolve(pending, 'en').structuredData).toEqual([]);
  });

  it('emits nothing when the origin is absent', () => {
    expect(resolve(pageMetadata.home, 'en', null).structuredData).toEqual([]);
  });
});

describe('structured data validation', () => {
  it('uses the schema.org context and absolute approved URLs only', () => {
    for (const [record, locale] of [
      [pageMetadata.home, 'en'],
      [pageMetadata.walday, 'en'],
    ] as const) {
      const resolved = resolve(record, locale);

      for (const node of resolved.structuredData) {
        expect(node['@context']).toBe('https://schema.org');

        for (const key of ['url', 'image'] as const) {
          const value = (node as Record<string, unknown>)[key];

          if (typeof value === 'string') {
            expect(value.startsWith(`${origin}/`)).toBe(true);
          }
        }
      }
    }
  });

  it('never contains rating, offer, price or availability properties', () => {
    for (const [record, locale] of [
      [pageMetadata.home, 'en'],
      [pageMetadata.walday, 'en'],
      [pageMetadata.walplayEs, 'es'],
    ] as const) {
      const resolved = resolve(record, locale);

      for (const node of resolved.structuredData) {
        const keys = collectKeys(node);

        for (const property of forbidden) {
          expect(keys).not.toContain(property);
        }
      }
    }
  });

  it('lists only profile links in Person sameAs', () => {
    const person = resolve(pageMetadata.home, 'en').structuredData.find(
      (node) => node['@type'] === 'Person',
    ) as { sameAs: readonly string[] };

    expect(person.sameAs).toEqual([
      'https://www.linkedin.com/in/waldirmartinez',
      'https://github.com/waldir04',
    ]);
  });

  it('serializes parseable JSON-LD without script breakout', () => {
    const html = injectPrerenderedHtml(
      '<!doctype html><html lang="en"><head><title>x</title></head><body><div id="root"></div></body></html>',
      '',
      resolve(pageMetadata.home, 'en'),
    );

    expect(html).not.toContain('</script></script>');

    const scripts = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) ?? [];

    expect(scripts).toHaveLength(2);
  });
});

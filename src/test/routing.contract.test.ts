import { describe, expect, it } from 'vitest';

import { getDetailHref, getProduct, getProductByPath, products } from '@/entities/product';

import esIndexHtml from '../../es/index.html?raw';
import esNotFoundHtml from '../../es/404.html?raw';
import esWaldayHtml from '../../es/products/walday/index.html?raw';
import esWalplayHtml from '../../es/products/walplay/index.html?raw';
import esPreviewHtml from '../../es/preview.html?raw';
import esPreviewWaldayHtml from '../../es/preview/products/walday/index.html?raw';
import esPreviewWalplayHtml from '../../es/preview/products/walplay/index.html?raw';
import notFoundHtml from '../../404.html?raw';
import indexHtml from '../../index.html?raw';
import previewWaldayHtml from '../../preview/products/walday/index.html?raw';
import previewWalplayHtml from '../../preview/products/walplay/index.html?raw';
import waldayHtml from '../../products/walday/index.html?raw';
import walplayHtml from '../../products/walplay/index.html?raw';
import viteSource from '../../vite.config.ts?raw';

const productionModules = import.meta.glob<string>('../**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const sourceOf = (suffix: string): string => {
  const entry = Object.entries(productionModules).find(([path]) => path.endsWith(suffix));
  expect(entry, `missing ${suffix}`).toBeDefined();
  return entry?.[1] ?? '';
};

const productDocuments = [
  { id: 'walday' as const, html: waldayHtml, entry: 'product-walday.tsx' },
  { id: 'walplay' as const, html: walplayHtml, entry: 'product-walplay.tsx' },
];

const spanishProductDocuments = [
  {
    id: 'walday' as const,
    html: esWaldayHtml,
    entry: 'product-walday-es.tsx',
    path: '/es/products/walday',
  },
  {
    id: 'walplay' as const,
    html: esWalplayHtml,
    entry: 'product-walplay-es.tsx',
    path: '/es/products/walplay',
  },
];

const previewDocuments = [
  { html: previewWaldayHtml, entry: 'product-walday.tsx', lang: 'en' },
  { html: previewWalplayHtml, entry: 'product-walplay.tsx', lang: 'en' },
  { html: esPreviewWaldayHtml, entry: 'product-walday-es.tsx', lang: 'es' },
  { html: esPreviewWalplayHtml, entry: 'product-walplay-es.tsx', lang: 'es' },
];

describe('static route document contract', () => {
  it('maps each product document to the matching catalog id and path', () => {
    for (const document of productDocuments) {
      const product = getProduct(document.id);

      expect(getProductByPath(product.path)?.id).toBe(product.id);
      expect(product.path).toBe(`/products/${document.id}`);
      expect(document.html).toContain(`/src/entries/${document.entry}`);
    }
  });

  it('loads exactly one entry module per document', () => {
    for (const html of [indexHtml, waldayHtml, walplayHtml, notFoundHtml]) {
      expect(html.match(/<script[^>]+type="module"/g)).toHaveLength(1);
      expect(html.match(/<title>/g)).toHaveLength(1);
      expect(html).toContain('<html lang="en">');
      expect(html).toContain('name="viewport"');
    }
  });

  it('keeps the brand fallback title and noindex while publishing the detail routes', () => {
    for (const document of productDocuments) {
      expect(document.html).toContain('<title>Walfolio</title>');
      expect(document.html).toContain('<meta name="robots" content="noindex" />');
      expect(getProduct(document.id).publication).toBe('published');
      expect(getDetailHref(getProduct(document.id))).toBe(`/products/${document.id}`);
    }

    expect(products.every((product) => getDetailHref(product) !== null)).toBe(true);
  });

  it('contains no description, share, canonical, or alternate metadata', () => {
    for (const html of [waldayHtml, walplayHtml, notFoundHtml]) {
      expect(html).not.toMatch(/name="description"/);
      expect(html).not.toMatch(/rel="canonical"/);
      expect(html).not.toMatch(/rel="alternate"/);
      expect(html).not.toMatch(/property="og:/);
      expect(html).not.toMatch(/application\/ld\+json/);
    }
  });

  it('lists every document as an explicit Vite input', () => {
    expect(viteSource).toContain("appType: 'mpa'");
    expect(viteSource).toContain("htmlInput('./index.html')");
    expect(viteSource).toContain("htmlInput('./products/walday/index.html')");
    expect(viteSource).toContain("htmlInput('./products/walplay/index.html')");
    expect(viteSource).toContain("htmlInput('./404.html')");
  });

  it('renders the 404 document as a not-found entry, not a product shell', () => {
    expect(notFoundHtml).toContain('/src/entries/not-found.tsx');
    expect(notFoundHtml).not.toContain('products/');

    const entry = sourceOf('entries/not-found.tsx');

    expect(entry).toContain('NotFoundPage');
    expect(entry).not.toContain('ProductPage');
    expect(sourceOf('entries/product-walday.tsx')).toContain('ProductPage');
  });

  it('maps each Spanish production document to its Spanish entry and language', () => {
    for (const document of spanishProductDocuments) {
      expect(document.html).toContain(`/src/entries/${document.entry}`);
      expect(document.html).toContain('<html lang="es">');
      expect(document.html).toContain('<meta name="robots" content="noindex" />');
      expect(document.html.match(/<script[^>]+type="module"/g)).toHaveLength(1);
    }

    expect(esIndexHtml).toContain('/src/entries/home-es.tsx');
    expect(esIndexHtml).toContain('<html lang="es">');
    expect(esNotFoundHtml).toContain('/src/entries/not-found-es.tsx');
    expect(esPreviewHtml).toContain('/src/preview/main-es.tsx');
  });

  it('lists Spanish production documents and excludes every preview document from Vite inputs', () => {
    expect(viteSource).toContain("htmlInput('./es/index.html')");
    expect(viteSource).toContain("htmlInput('./es/products/walday/index.html')");
    expect(viteSource).toContain("htmlInput('./es/products/walplay/index.html')");
    expect(viteSource).toContain("htmlInput('./es/404.html')");

    expect(viteSource).not.toContain('preview.html');
    expect(viteSource).not.toContain('preview/products');
    expect(viteSource).not.toContain('src/preview');
  });

  it('maps every preview document to its entry, language, and noindex metadata', () => {
    for (const document of previewDocuments) {
      expect(document.html).toContain(`/src/preview/entries/${document.entry}`);
      expect(document.html).toContain(`<html lang="${document.lang}">`);
      expect(document.html).toContain('<meta name="robots" content="noindex" />');
      expect(document.html.match(/<script[^>]+type="module"/g)).toHaveLength(1);
    }
  });

  it('never selects a page from window.location.pathname in production code', () => {
    const clientModules = Object.entries(productionModules).filter(
      ([path]) => !path.includes('/test/') && !path.endsWith('.test.ts'),
    );

    expect(clientModules.length).toBeGreaterThan(0);

    for (const [path, source] of clientModules) {
      expect(source, `${path} parses the pathname`).not.toContain('window.location.pathname');
    }
  });
});

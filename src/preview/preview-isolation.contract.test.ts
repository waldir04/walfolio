import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { resolveMessages } from '@/shared/i18n/es';

import esPreviewHtml from '../../es/preview.html?raw';
import esPreviewWaldayHtml from '../../es/preview/products/walday/index.html?raw';
import esPreviewWalplayHtml from '../../es/preview/products/walplay/index.html?raw';
import previewHtml from '../../preview.html?raw';
import previewWaldayHtml from '../../preview/products/walday/index.html?raw';
import previewWalplayHtml from '../../preview/products/walplay/index.html?raw';
import viteSource from '../../vite.config.ts?raw';
import { previewMetadata } from './config';
import { previewCatalogues } from './i18n';
import { resolvePreviewHome } from './model/previewContent';
import { resolvePreviewProductPage } from './model/previewProductPage';

const previewModules = import.meta.glob<string>('../**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const isPreviewPath = (path: string): boolean =>
  path.startsWith('./') || path.includes('/preview/');

const productionModules = Object.entries(previewModules).filter(
  ([path]) =>
    !isPreviewPath(path) &&
    !path.includes('/test/') &&
    !path.endsWith('.test.ts') &&
    !path.endsWith('.test.tsx'),
);

const previewSourceModules = Object.entries(previewModules).filter(
  ([path]) => isPreviewPath(path) && !path.endsWith('.test.ts') && !path.endsWith('.test.tsx'),
);

const listFiles = (directory: string): string[] => {
  if (!existsSync(directory)) {
    return [];
  }

  return readdirSync(directory).flatMap((entry) => {
    const absolute = join(directory, entry);
    return statSync(absolute).isDirectory() ? listFiles(absolute) : [absolute];
  });
};

type SensitiveFinding = { readonly path: string; readonly reason: string };

const inspectPreviewModel = (value: unknown, path: string, findings: SensitiveFinding[]): void => {
  if (Array.isArray(value)) {
    value.forEach((child, index) => inspectPreviewModel(child, `${path}[${index}]`, findings));
    return;
  }

  if (typeof value !== 'object' || value === null) {
    if (value === 'approved') {
      findings.push({ path, reason: 'preview model contains the approved state' });
    }
    return;
  }

  for (const [key, child] of Object.entries(value)) {
    const childPath = path === '' ? key : `${path}.${key}`;

    if (key === 'approval' || key === 'approvalReference') {
      findings.push({ path: childPath, reason: 'preview model carries an approval field' });
    }

    if (key === 'source' && child !== 'preview') {
      findings.push({ path: childPath, reason: `preview asset source is ${String(child)}` });
    }

    inspectPreviewModel(child, childPath, findings);
  }
};

describe('development preview isolation', () => {
  it('keeps the preview entry out of the production Vite build', () => {
    expect(viteSource).not.toContain('preview.html');
    expect(viteSource).not.toContain('src/preview');
    expect(previewHtml).toContain('<meta name="robots" content="noindex" />');
    expect(previewHtml).toContain('/src/preview/main.tsx');
  });

  it('keeps preview modules out of the production import graph', () => {
    expect(productionModules.length).toBeGreaterThan(0);

    for (const [path, source] of productionModules) {
      expect(source, `${path} imports the preview graph`).not.toMatch(
        /\b(?:from|import)\s*\(?\s*['"][^'"]*(?:@\/preview|src\/preview|\/preview\/)[^'"]*['"]/,
      );
    }
  });

  it('keeps preview media and files out of public/', () => {
    const publicDirectory = resolve(process.cwd(), 'public');
    const files = listFiles(publicDirectory).map((file) => relative(publicDirectory, file));

    expect(files.filter((file) => /preview|placeholder/i.test(file))).toEqual([]);
  });

  it('supplies a pending, noindex preview metadata record', () => {
    expect(previewMetadata.status).toBe('pending');
    expect(previewMetadata.robots).toBe('noindex');
    expect(previewMetadata.descriptionKey).toBeNull();
    expect(previewMetadata.share).toBeNull();
  });

  it('never marks preview content or assets as approved', () => {
    const findings: SensitiveFinding[] = [];

    for (const locale of ['en', 'es'] as const) {
      const model = resolvePreviewHome({
        locale,
        messages: resolveMessages(locale, previewCatalogues[locale]),
      });

      inspectPreviewModel(model, locale, findings);
    }

    expect(findings).toEqual([]);
  });

  it('supplies preview-only experience, ecosystem, and video placeholders', () => {
    const model = resolvePreviewHome({
      locale: 'en',
      messages: resolveMessages('en', previewCatalogues.en),
    });

    expect(model.experience.employers.length).toBeGreaterThan(0);
    expect(
      model.experience.employers.some((employer) =>
        employer.projects.some((project) => project.achievements.length > 0),
      ),
    ).toBe(true);
    expect(model.ecosystem.products).toHaveLength(2);
    expect(
      model.ecosystem.products.every(
        (product) =>
          product.reviewAvailabilityMarker !== null &&
          product.detailAction.status === 'published' &&
          product.detailAction.href.startsWith('/preview/products/'),
      ),
    ).toBe(true);
    expect(model.video?.versions).toHaveLength(2);
    expect(model.video?.showSelector).toBe(true);
  });

  it('keeps preview source free of approval state and test fixtures', () => {
    expect(previewSourceModules.length).toBeGreaterThan(0);

    for (const [path, source] of previewSourceModules) {
      expect(source, `${path} assigns an approved status`).not.toMatch(
        /(?:status|source)\s*:\s*['"]approved['"]/,
      );
      expect(source, `${path} carries an approval reference`).not.toMatch(
        /approvalReference\s*:(?!\s*null\b)/,
      );
      expect(source, `${path} imports test fixtures`).not.toMatch(
        /test\/fixtures|@\/test\/fixtures/,
      );
    }
  });

  it('keeps the preview asset source guarded by the development build flag', () => {
    const assetSlot = productionModules.find(([path]) => path.endsWith('shared/ui/AssetSlot.tsx'));

    expect(assetSlot, 'missing AssetSlot source').toBeDefined();
    expect(assetSlot?.[1]).toContain('import.meta.env.DEV');
  });
});

describe('preview product detail isolation', () => {
  it('provides English and Spanish preview detail documents outside the production build', () => {
    for (const html of [
      previewWaldayHtml,
      previewWalplayHtml,
      esPreviewWaldayHtml,
      esPreviewWalplayHtml,
    ]) {
      expect(html).toContain('<meta name="robots" content="noindex" />');
      expect(html).toContain('/src/preview/entries/');
    }

    expect(esPreviewHtml).toContain('/src/preview/main-es.tsx');
    expect(viteSource).not.toContain('es/preview');
    expect(viteSource).not.toContain('preview/products');
  });

  it('keeps provisional diagrams and labels out of production modules', () => {
    for (const [path, source] of productionModules) {
      expect(source, `${path} contains a preview diagram label`).not.toMatch(
        /Representative (?:Walday|Walplay) architecture/,
      );
      expect(source, `${path} contains a preview diagram id`).not.toMatch(
        /preview-(?:walday|walplay)-architecture/,
      );
    }
  });

  it('resolves a distinct, review-only architecture diagram per product', () => {
    const messages = resolveMessages('en', previewCatalogues.en);
    const walday = resolvePreviewProductPage({ productId: 'walday', locale: 'en', messages });
    const walplay = resolvePreviewProductPage({ productId: 'walplay', locale: 'en', messages });

    expect(walday.architecture).not.toBeNull();
    expect(walplay.architecture).not.toBeNull();
    expect(walday.architecture?.id).not.toBe(walplay.architecture?.id);
    expect(walday.architecture?.nodes.length).toBeGreaterThan(0);
    expect(walday.architecture?.textAlternative).toContain(walday.architecture?.title ?? '');
  });

  it('resolves preview product views with no approval state or approved source', () => {
    const findings: SensitiveFinding[] = [];

    for (const locale of ['en', 'es'] as const) {
      for (const productId of ['walday', 'walplay'] as const) {
        const model = resolvePreviewProductPage({
          productId,
          locale,
          messages: resolveMessages(locale, previewCatalogues[locale]),
        });

        expect(model.mode).toBe('review');
        inspectPreviewModel(model, `${locale}.${productId}`, findings);
      }
    }

    expect(findings).toEqual([]);
  });
});

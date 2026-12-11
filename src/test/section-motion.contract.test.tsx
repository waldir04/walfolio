import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { act, waitFor } from '@testing-library/react';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { renderPageForPath } from '@/prerender/renderPage';
import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/render';

const srcRoot = join(process.cwd(), 'src');
const featureDir = join(srcRoot, 'features', 'section-motion');
const productSectionsDir = join(srcRoot, 'pages', 'product', 'ui', 'sections');

type DirectoryEntry = {
  readonly name: string;
  readonly isDirectory: () => boolean;
};

const listFiles = (directory: string): readonly string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry: DirectoryEntry) => {
    const absolute = join(directory, entry.name);

    return entry.isDirectory() ? listFiles(absolute) : [absolute];
  });

const sourceFiles = listFiles(srcRoot).filter((file) => /\.(?:ts|tsx)$/.test(file));
const featureSourceFiles = listFiles(featureDir).filter(
  (file) => /\.(?:ts|tsx)$/.test(file) && !/\.test\.(?:ts|tsx)$/.test(file),
);
const productSectionFiles = listFiles(productSectionsDir).filter(
  (file) => /\.tsx$/.test(file) && !/\.test\.tsx$/.test(file),
);

const read = (file: string): string => readFileSync(file, 'utf8');

const motionImport = /(?:from\s+|import\s*\(\s*)['"]motion(?:\/react)?['"]/;

const boundaryTags = (html: string): readonly string[] =>
  html.match(/<div[^>]*data-motion="true"[^>]*>/g) ?? [];

const sectionKeys = (html: string): readonly (string | null)[] =>
  boundaryTags(html).map((tag) => tag.match(/data-motion-section="([^"]+)"/)?.[1] ?? null);

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

afterAll(() => {
  restoreIntersectionObserver();
});

describe('shared motion server rendering', () => {
  it('renders the Hero plus every rendered Home section visible in prerendered HTML', () => {
    const html = renderPageForPath('home', 'en');
    const boundaries = boundaryTags(html);

    expect(boundaries).toHaveLength(7);
    expect(sectionKeys(html)).toEqual([
      'top',
      'skills',
      'about',
      'experience',
      'ecosystem',
      'life',
      'contact',
    ]);

    for (const boundary of boundaries) {
      expect(boundary).not.toMatch(/opacity:\s*0(?:[;\s"]|$)/);
      expect(boundary).not.toContain('translateY(24px)');
      expect(boundary).not.toContain('scale(0.98)');
      expect(boundary).not.toContain('visibility:hidden');
      expect(boundary).not.toContain('display:none');
    }
  });

  it.each(['walday', 'walplay'] as const)(
    'renders the %s hero and content boundaries plus items visible in prerendered HTML',
    (productId) => {
      const html = renderPageForPath(productId, 'en');
      const boundaries = boundaryTags(html);
      const keys = sectionKeys(html);
      const contentBoundaries = keys.filter((key) => key !== 'top');

      expect(boundaries.length).toBeGreaterThan(0);
      expect(keys[0]).toBe('top');
      expect(keys).toContain('gallery');
      expect(contentBoundaries).toHaveLength(7);

      for (const key of keys) {
        expect([
          'top',
          'overview',
          'gallery',
          'features',
          'technical',
          'process',
          'links',
          'sibling',
        ]).toContain(key);
      }

      expect(html).not.toMatch(/data-motion-section="introduction"/);

      for (const boundary of boundaries) {
        expect(boundary).not.toMatch(/opacity:\s*0(?:[;\s"]|$)/);
        expect(boundary).not.toContain('translateY(24px)');
        expect(boundary).not.toContain('visibility:hidden');
      }

      const itemTags = html.match(/<div[^>]*data-motion-item="true"[^>]*>/g) ?? [];
      const heroGroupTags = html.match(/<div[^>]*data-hero-group="[^"]+"[^>]*>/g) ?? [];

      expect(itemTags.length).toBeGreaterThan(0);
      expect(heroGroupTags.length).toBeGreaterThan(0);

      for (const tag of [...itemTags, ...heroGroupTags]) {
        expect(tag).not.toMatch(/opacity:\s*0(?:[;\s"]|$)/);
        expect(tag).not.toContain('translateY(24px)');
        expect(tag).not.toContain('scale(0.98)');
        expect(tag).not.toContain('visibility:hidden');
      }
    },
  );

  it('renders identical section eligibility in English and Spanish', () => {
    expect(sectionKeys(renderPageForPath('home', 'es'))).toEqual(
      sectionKeys(renderPageForPath('home', 'en')),
    );
    expect(sectionKeys(renderPageForPath('walday', 'es'))).toEqual(
      sectionKeys(renderPageForPath('walday', 'en')),
    );
    expect(sectionKeys(renderPageForPath('walplay', 'es'))).toEqual(
      sectionKeys(renderPageForPath('walplay', 'en')),
    );
  });
});

describe('shared motion resource contracts', () => {
  it('uses at most one observer target per section and releases every observation', async () => {
    installIntersectionObserver();

    try {
      const { container } = renderWithProviders(<App />);
      const boundaries = container.querySelectorAll('[data-motion="true"]').length;
      const observedBefore = intersectionObservers().reduce(
        (total, observer) => total + observer.observedTargets,
        0,
      );

      expect(boundaries).toBeGreaterThan(0);
      expect(observedBefore).toBeLessThanOrEqual(boundaries);

      act(() => {
        triggerIntersection(true);
      });

      await waitFor(() => {
        const observed = intersectionObservers().reduce(
          (total, observer) => total + observer.observedTargets,
          0,
        );

        expect(observed).toBe(0);
      });
    } finally {
      restoreIntersectionObserver();
    }
  });

  it('adds no manual scroll, resize, orientation listeners and no motion timers', () => {
    const forbidden: readonly RegExp[] = [
      /addEventListener\(\s*['"](?:scroll|resize|orientationchange)['"]/,
      /setTimeout\s*\(/,
      /setInterval\s*\(/,
    ];

    for (const file of featureSourceFiles) {
      const source = read(file);

      for (const pattern of forbidden) {
        expect(pattern.test(source), `${pattern} found in ${file}`).toBe(false);
      }
    }
  });

  it('confines motion imports to the feature and keeps SectionShell clean', () => {
    const offenders = sourceFiles.filter(
      (file) => motionImport.test(read(file)) && !file.startsWith(featureDir),
    );

    expect(offenders).toEqual([]);

    const sectionShell = read(join(srcRoot, 'shared', 'ui', 'SectionShell.tsx'));

    expect(sectionShell).not.toMatch(motionImport);
    expect(sectionShell).not.toMatch(/from\s+['"]motion/);
  });

  it('lets product sections import only the feature public API, never motion/react', () => {
    for (const file of productSectionFiles) {
      const source = read(file);

      expect(source, `${file} imports motion/react`).not.toMatch(motionImport);

      const featureImports = [
        ...source.matchAll(/from\s+['"]@\/features\/section-motion[^'"]*['"]/g),
      ];

      for (const match of featureImports) {
        expect(match[0]).toContain("'@/features/section-motion'");
      }
    }
  });

  it('has no product-identifier branch in the adoption map or product sections', () => {
    for (const file of productSectionFiles) {
      const source = read(file);

      expect(source, `${file} branches on productId`).not.toMatch(/\bproductId\b/);
      expect(source, `${file} branches on a product id`).not.toMatch(/\bproduct\.id\b/);
    }
  });
});

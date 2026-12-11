import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { act, waitFor } from '@testing-library/react';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';

import {
  groupDelay,
  groupIndex,
  MOTION_STAGGER_MAX_ITEMS,
  MOTION_STAGGER_MAX_SPREAD_MS,
} from '@/features/section-motion';
import globalCss from '@/app/styles/global.css?raw';
import { ProductPage } from '@/pages/product/ui/ProductPage';
import { renderPageForPath } from '@/prerender/renderPage';
import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';
import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';
import { renderWithProviders } from '@/test/render';
import {
  approvedEvidence,
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';

const srcRoot = join(process.cwd(), 'src');
const motionSourceRoots = [
  join(srcRoot, 'pages', 'product', 'ui', 'sections'),
  join(srcRoot, 'features', 'product-gallery', 'ui'),
];

type DirectoryEntry = {
  readonly name: string;
  readonly isDirectory: () => boolean;
};

const listFiles = (directory: string): readonly string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry: DirectoryEntry) => {
    const absolute = join(directory, entry.name);

    return entry.isDirectory() ? listFiles(absolute) : [absolute];
  });

const motionSourceFiles = motionSourceRoots.flatMap((directory) =>
  listFiles(directory).filter((file) => /\.tsx$/.test(file) && !/\.test\.tsx$/.test(file)),
);

const featureMotionSourceFiles = listFiles(join(srcRoot, 'features', 'section-motion')).filter(
  (file) => /\.(?:ts|tsx)$/.test(file) && !/\.test\.(?:ts|tsx)$/.test(file),
);

const renderWalday = (locale: 'en' | 'es' = 'en'): ReturnType<typeof renderWithProviders> =>
  renderWithProviders(
    <ProductPage
      productId="walday"
      product={waldayProductFixture}
      content={waldayContentFixture}
      evidence={approvedEvidence}
    />,
    { localeProviderProps: { initialLocale: locale } },
  );

const renderWalplay = (locale: 'en' | 'es' = 'en'): ReturnType<typeof renderWithProviders> =>
  renderWithProviders(
    <ProductPage
      productId="walplay"
      product={walplayProductFixture}
      content={walplayContentFixture}
      evidence={approvedEvidence}
    />,
    { localeProviderProps: { initialLocale: locale } },
  );

const pageFor = (productId: 'walday' | 'walplay'): ReturnType<typeof renderWithProviders> =>
  productId === 'walday' ? renderWalday() : renderWalplay();

const sectionItems = (container: HTMLElement, sectionId: string): readonly Element[] =>
  Array.from(container.querySelectorAll(`#${sectionId} [data-motion-item="true"]`));

const sectionBoundary = (container: HTMLElement, sectionId: string): Element | null =>
  container.querySelector(`[data-motion-section="${sectionId}"]`);

const observedTargets = (): number =>
  intersectionObservers().reduce((total, observer) => total + observer.observedTargets, 0);

installIntersectionObserver();

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia();
});

afterAll(() => {
  restoreIntersectionObserver();
  restoreMatchMedia();
});

describe('product hero contract', () => {
  it.each(['walday', 'walplay'] as const)('renders four indexed groups for %s', (productId) => {
    const { container } = pageFor(productId);
    const root = container.querySelector('[data-motion-section="top"]');
    const groups = Array.from(container.querySelectorAll('#introduction [data-hero-group]')).map(
      (group) => ({
        name: group.getAttribute('data-hero-group'),
        index: group.getAttribute('data-hero-group-index'),
      }),
    );

    expect(root).toHaveAttribute('data-motion-recipe', 'hero');
    expect(groups).toEqual([
      { name: 'actions', index: '0' },
      { name: 'title', index: '1' },
      { name: 'metadata', index: '2' },
      { name: 'portrait', index: '3' },
    ]);
  });

  it('suppresses playback on a hash load and owns no visibility observer', async () => {
    window.history.replaceState(null, '', '/#features');
    const observedBefore = observedTargets();
    const { container } = renderWalday();
    const contentBoundaries = container.querySelectorAll('[data-motion="true"]').length - 1;

    await waitFor(() => {
      expect(observedTargets()).toBeGreaterThan(observedBefore);
    });

    expect(container.querySelector('[data-motion-section="top"]')).toHaveAttribute(
      'data-motion-state',
      'visible',
    );
    expect(observedTargets() - observedBefore).toBe(contentBoundaries);

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(
        intersectionObservers().reduce((total, observer) => total + observer.observedTargets, 0),
      ).toBe(0);
    });

    expect(container.querySelector('[data-motion-section="top"]')).toHaveAttribute(
      'data-motion-state',
      'visible',
    );
  });
});

describe('product item choreography contract', () => {
  it('uses fade-translate items with no scale and keeps the four-batch cap', async () => {
    const { container } = renderWalday();
    const gallery = sectionBoundary(container, 'gallery');

    await waitFor(() => {
      expect(gallery).toHaveAttribute('data-motion-state', 'armed');
    });

    const items = Array.from(
      container.querySelectorAll('[data-motion-item-variant="fade-translate"]'),
    );

    expect(items.length).toBeGreaterThan(0);

    for (const item of items) {
      expect(item.getAttribute('style') ?? '').not.toContain('0.98');
    }

    expect(groupIndex(MOTION_STAGGER_MAX_ITEMS)).toBe(MOTION_STAGGER_MAX_ITEMS - 1);
    expect(groupIndex(12)).toBe(3);

    for (let index = 0; index < 12; index += 1) {
      expect(groupDelay(index)).toBeLessThanOrEqual(MOTION_STAGGER_MAX_SPREAD_MS);
    }
  });

  it('wraps every gallery figure, feature card, node, and process step exactly once', () => {
    const { container } = renderWalday();

    expect(sectionItems(container, 'gallery')).toHaveLength(
      container.querySelectorAll('#gallery [data-gallery-figure]').length,
    );
    expect(sectionItems(container, 'features')).toHaveLength(
      container.querySelectorAll('#features ul > li').length,
    );
    expect(sectionItems(container, 'technical')).toHaveLength(
      container.querySelectorAll('#technical [data-architecture-node]').length,
    );
    expect(sectionItems(container, 'process')).toHaveLength(
      container.querySelectorAll('#process ol > li').length,
    );
  });

  it('applies the 017 hover allow-list to product regions', () => {
    const { container } = renderWalday();
    const lifted = Array.from(container.querySelectorAll('[data-hover-lift="true"]'));

    expect(lifted.length).toBeGreaterThan(0);
    expect(lifted.every((item) => item.closest('#gallery, #features') !== null)).toBe(true);

    expect(container.querySelectorAll('#features [data-hover-lift="true"]')).toHaveLength(
      container.querySelectorAll('#features article').length,
    );

    const featureCards = Array.from(container.querySelectorAll('#features article'));
    for (const card of featureCards) {
      const target = card.parentElement;

      expect(target).toHaveAttribute('data-hover-lift', 'true');
      expect(target?.querySelector('a, button, input, [tabindex]')).toBeNull();
    }

    const processSteps = Array.from(container.querySelectorAll('#process ol > li'));
    expect(processSteps.length).toBeGreaterThan(0);
    for (const step of processSteps) {
      expect(step).toHaveAttribute('data-hover-lift-group', 'true');
      expect(step.className).toContain('motion-hover-lift-group');
      expect(step).not.toHaveAttribute('tabindex');
      expect(step.querySelector('.motion-hover-lift-target')).not.toBeNull();
    }

    const nodes = Array.from(container.querySelectorAll('#technical [data-architecture-node]'));
    expect(nodes.length).toBeGreaterThan(0);
    for (const node of nodes) {
      expect(node).toHaveAttribute('data-hover-shadow', 'true');
      expect(node.className).toContain('motion-hover-shadow');
      expect(node).not.toHaveAttribute('tabindex');
      expect(node.querySelector('a, button, input, [tabindex]')).toBeNull();
    }
  });

  it('guards the new hover responses with pointer and reduced-motion CSS', () => {
    expect(globalCss).toMatch(
      /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)[\s\S]*?\.motion-hover-lift-group:hover\s+\.motion-hover-lift-target/,
    );
    expect(globalCss).toMatch(
      /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)[\s\S]*?\.motion-hover-shadow:hover\s*\{[\s\S]*?box-shadow:\s*var\(--shadow-small\)/,
    );
    expect(globalCss).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.motion-hover-lift-group:hover\s+\.motion-hover-lift-target[\s\S]*?translate:\s*none/,
    );
    expect(globalCss).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.motion-hover-shadow:hover\s*\{[\s\S]*?box-shadow:\s*none/,
    );
    expect(globalCss).toMatch(
      /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)[\s\S]*?\.ecosystem-explore-link:hover\s+\.ecosystem-explore-arrow/,
    );
    expect(globalCss).toMatch(/\.ecosystem-explore-link:focus-visible\s+\.ecosystem-explore-arrow/);
    expect(globalCss).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.ecosystem-explore-link:hover\s+\.ecosystem-explore-arrow[\s\S]*?translate:\s*none/,
    );
  });

  it('renders no items on overview, links, or sibling', () => {
    const { container } = renderWalday();

    for (const key of ['overview', 'links', 'sibling']) {
      expect(sectionItems(container, key)).toHaveLength(0);
    }
  });

  it('renders exactly one boundary per region with the approved recipe', () => {
    const walday = renderWalday();
    const waldayKeys = Array.from(walday.container.querySelectorAll('[data-motion="true"]')).map(
      (boundary) => boundary.getAttribute('data-motion-section'),
    );

    expect(new Set(waldayKeys).size).toBe(waldayKeys.length);

    for (const key of ['gallery', 'features', 'technical', 'process']) {
      expect(sectionBoundary(walday.container, key)).toHaveAttribute(
        'data-motion-recipe',
        'stagger',
      );
    }

    for (const key of ['overview', 'links', 'sibling']) {
      expect(sectionBoundary(walday.container, key)).toHaveAttribute(
        'data-motion-recipe',
        'section',
      );
    }
  });

  it('has no product-identifier branch in product motion sources', () => {
    expect(motionSourceFiles.length).toBeGreaterThan(0);

    for (const file of motionSourceFiles) {
      const source = readFileSync(file, 'utf8');

      expect(source, `${file} branches on productId`).not.toMatch(/\bproductId\b/);
      expect(source, `${file} branches on a product id`).not.toMatch(/\bproduct\.id\b/);
    }
  });

  it.each(['walday', 'walplay'] as const)(
    'keeps every %s content region visible in prerendered HTML in both locales',
    (productId) => {
      for (const locale of ['en', 'es'] as const) {
        const html = renderPageForPath(productId, locale);
        const tags = [
          ...(html.match(/<div[^>]*data-motion-item="true"[^>]*>/g) ?? []),
          ...(html.match(/<div[^>]*data-hero-group="[^"]+"[^>]*>/g) ?? []),
        ];

        expect(tags.length).toBeGreaterThan(0);

        for (const tag of tags) {
          expect(tag).not.toMatch(/opacity:\s*0(?:[;\s"]|$)/);
          expect(tag).not.toContain('translateY(24px)');
          expect(tag).not.toContain('scale(0.98)');
          expect(tag).not.toContain('visibility:hidden');
          expect(tag).not.toContain('display:none');
        }
      }
    },
  );

  it('forwards reduced-motion and print safety nets to items and hero groups', () => {
    expect(globalCss).toMatch(
      /prefers-reduced-motion:\s*reduce\)[\s\S]*?\[data-motion-item\][\s\S]*?opacity:\s*1\s*!important/,
    );
    expect(globalCss).toMatch(
      /prefers-reduced-motion:\s*reduce\)[\s\S]*?\[data-hero-group\][\s\S]*?transform:\s*none\s*!important/,
    );
    expect(globalCss).toMatch(
      /@media\s+print\s*\{[\s\S]*?\[data-motion-item\][\s\S]*?opacity:\s*1\s*!important/,
    );
    expect(globalCss).toMatch(
      /@media\s+print\s*\{[\s\S]*?\[data-hero-group\][\s\S]*?transform:\s*none\s*!important/,
    );
  });
});

describe('product motion observer and listener accounting', () => {
  it('observes one target per content boundary, none per item, and releases after reveal', async () => {
    const before = observedTargets();
    const { container } = renderWalday();
    const contentBoundaries = container.querySelectorAll('[data-motion="true"]').length - 1;
    const itemCount = container.querySelectorAll('[data-motion-item="true"]').length;

    expect(contentBoundaries).toBe(7);
    expect(itemCount).toBeGreaterThan(0);

    await waitFor(() => {
      expect(observedTargets() - before).toBe(contentBoundaries);
    });

    expect(observedTargets() - before).toBeLessThan(contentBoundaries + itemCount);

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(observedTargets()).toBe(0);
    });
  });

  it('adds no scroll, resize, orientation listeners and no motion timers', () => {
    const forbidden: readonly RegExp[] = [
      /addEventListener\(\s*['"](?:scroll|resize|orientationchange)['"]/,
      /requestAnimationFrame\s*\(/,
      /setTimeout\s*\(/,
      /setInterval\s*\(/,
    ];

    for (const file of [...featureMotionSourceFiles, ...motionSourceFiles]) {
      const source = readFileSync(file, 'utf8');

      for (const pattern of forbidden) {
        expect(pattern.test(source), `${pattern} found in ${file}`).toBe(false);
      }
    }
  });

  it('uses no scroll-linked, parallax, blur/filter, page-transition, or directional slide', () => {
    const forbidden: readonly RegExp[] = [
      /animation-timeline|scroll-timeline/i,
      /view-transition/i,
      /parallax/i,
      /backdrop-filter/i,
      /(?:^|[^.\w])filter\s*:/m,
      /blur\(/i,
      /translateX\(/i,
    ];

    for (const file of [...featureMotionSourceFiles, ...motionSourceFiles]) {
      const source = readFileSync(file, 'utf8');

      for (const pattern of forbidden) {
        expect(pattern.test(source), `${pattern} found in ${file}`).toBe(false);
      }
    }
  });
});

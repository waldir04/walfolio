import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { act, waitFor } from '@testing-library/react';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import {
  REVEAL_DURATION_SECONDS,
  REVEAL_EASING,
  REVEAL_OFFSET_PX,
  REVEAL_THRESHOLD,
} from '@/features/home-section-reveal';
import { renderPageForPath } from '@/prerender/renderPage';
import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/render';

const srcRoot = join(process.cwd(), 'src');
const featureDir = join(srcRoot, 'features', 'home-section-reveal');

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
const featureFiles = listFiles(featureDir).filter((file) => /\.(?:ts|tsx)$/.test(file));

const read = (file: string): string => readFileSync(file, 'utf8');

const motionImport = /(?:from\s+|import\s*\(\s*)['"]motion(?:\/react)?['"]/;

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

afterAll(() => {
  restoreIntersectionObserver();
});

describe('Home reveal server rendering', () => {
  it('renders every Home reveal boundary visible in prerendered HTML', () => {
    const html = renderPageForPath('home', 'en');
    const boundaries = html.match(/<div[^>]*data-reveal="true"[^>]*>/g) ?? [];

    expect(boundaries).toHaveLength(6);

    for (const boundary of boundaries) {
      expect(boundary).not.toMatch(/opacity:\s*0(?:[;\s"]|$)/);
      expect(boundary).not.toContain('translateY(24px)');
      expect(boundary).not.toContain('visibility:hidden');
      expect(boundary).not.toContain('display:none');
    }
  });
});

describe('Home reveal resource contracts', () => {
  it('releases observed targets after the first reveal', async () => {
    installIntersectionObserver();

    try {
      const { container } = renderWithProviders(<App />);

      expect(container.querySelectorAll('[data-reveal="true"]').length).toBeGreaterThan(0);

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

  it('adds no manual scroll, resize, or orientation listeners and no reveal timers', () => {
    const forbidden: readonly RegExp[] = [
      /addEventListener\(\s*['"](?:scroll|resize|orientationchange)['"]/,
      /setTimeout\s*\(/,
      /setInterval\s*\(/,
    ];

    for (const file of featureFiles) {
      const source = read(file);

      for (const pattern of forbidden) {
        expect(pattern.test(source), `${pattern} found in ${file}`).toBe(false);
      }
    }
  });

  it('confines motion imports to the reveal feature and keeps SectionShell clean', () => {
    const offenders = sourceFiles.filter(
      (file) => motionImport.test(read(file)) && !file.startsWith(featureDir),
    );

    expect(offenders).toEqual([]);

    const sectionShell = read(join(srcRoot, 'shared', 'ui', 'SectionShell.tsx'));

    expect(sectionShell).not.toMatch(motionImport);
    expect(sectionShell).not.toMatch(/from\s+['"]motion/);
  });
});

describe('Home reveal token contract', () => {
  it('matches the documented design tokens and typed constants', () => {
    const tokensCss = read(join(srcRoot, 'app', 'styles', 'tokens.css'));
    const globalCss = read(join(srcRoot, 'app', 'styles', 'global.css'));
    const designSystem = read(join(process.cwd(), 'docs', 'design', 'design-system.md'));

    expect(tokensCss).toMatch(/--motion-reveal-duration:\s*500ms/);
    expect(tokensCss).toMatch(/--motion-reveal-offset:\s*24px/);
    expect(tokensCss).toMatch(/--motion-easing-standard:\s*cubic-bezier\(0\.2,\s*0,\s*0,\s*1\)/);

    expect(REVEAL_DURATION_SECONDS * 1000).toBe(500);
    expect(REVEAL_OFFSET_PX).toBe(24);
    expect(REVEAL_THRESHOLD).toBe(0.2);
    expect(REVEAL_EASING).toEqual([0.2, 0, 0, 1]);

    expect(designSystem).toContain('motion.reveal-duration');
    expect(designSystem).toContain('motion.reveal-offset');
    expect(designSystem).toContain('motion.reveal-threshold');

    expect(globalCss).toMatch(/\[data-reveal\]\s*\{[^}]*opacity:\s*1\s*!important/);
    expect(globalCss).toMatch(/\[data-reveal\]\s*\{[^}]*transform:\s*none\s*!important/);
    expect(globalCss).toMatch(/@media\s+print/);
  });
});

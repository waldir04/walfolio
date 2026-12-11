import { describe, expect, it } from 'vitest';

import globalCss from '../app/styles/global.css?raw';

const sourceModules = import.meta.glob<string>('../**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const source = (suffix: string): string => {
  const entry = Object.entries(sourceModules).find(([path]) => path.endsWith(suffix));
  expect(entry, `missing ${suffix}`).toBeDefined();
  return entry?.[1] ?? '';
};

const componentSource = (): string => source('features/scroll-to-top/ui/ScrollToTopButton.tsx');

describe('scroll-to-top composition contract', () => {
  it('composes exactly one control inside the locale provider', () => {
    const app = source('app/App.tsx');
    const occurrences = app.match(/<ScrollToTopButton\b/g) ?? [];

    expect(occurrences).toHaveLength(1);
    expect(app.indexOf('<ScrollToTopButton')).toBeGreaterThan(app.indexOf('<LocaleProvider'));
    expect(app.lastIndexOf('</LocaleProvider>')).toBeGreaterThan(app.indexOf('<ScrollToTopButton'));
  });

  it('keeps the control out of page, widget, and other feature components', () => {
    const owners = Object.entries(sourceModules).filter(([path]) => {
      if (path.endsWith('.test.ts') || path.endsWith('.test.tsx')) {
        return false;
      }

      return (
        path.includes('/pages/') ||
        path.includes('/widgets/') ||
        (path.includes('/features/') && !path.includes('/features/scroll-to-top/'))
      );
    });

    expect(owners.length).toBeGreaterThan(0);

    for (const [path, sourceText] of owners) {
      expect(sourceText, `${path} renders its own scroll control`).not.toMatch(
        /ScrollToTopButton|data-scroll-to-top/,
      );
    }
  });

  it('exposes the contract attributes, catalogue label, icon, and target tokens', () => {
    const component = componentSource();

    expect(component).toContain('data-scroll-to-top="true"');
    expect(component).toContain('messages.common.scrollToTop');
    expect(component).toContain('<ArrowUpIcon');
    expect(component).toContain('min-h-(--layout-target-min)');
    expect(component).toContain('min-w-(--layout-target-min)');
  });

  it('never branches on a URL, route, page, or product identity', () => {
    const component = componentSource();

    expect(component).not.toMatch(
      /window\.location|location\.(?:pathname|search|hash)|useParams|useSearchParams|router/i,
    );
  });

  it('stays behind native dialog top layers without reserving document flow', () => {
    const component = componentSource();
    const rule = globalCss.match(/\.scroll-to-top\s*\{([^}]*)\}/)?.[1] ?? '';

    expect(component).not.toMatch(/createPortal|showModal|<dialog|z-\[|z-\d+/);
    expect(rule).toContain('position: fixed');
    expect(rule).not.toMatch(/position:\s*(?:relative|static|sticky|absolute)/);
    expect(rule).not.toMatch(/margin|height|min-height|padding/);
  });

  it('takes its appearance from existing tokens', () => {
    const component = componentSource();

    for (const tokenClass of [
      'rounded-circle',
      'bg-white',
      'text-navy-800',
      'border-navy-800',
      'shadow-medium',
      'duration-(--motion-duration-fast)',
      'ease-(--motion-easing-standard)',
    ]) {
      expect(component, `missing token class ${tokenClass}`).toContain(tokenClass);
    }
  });
});

import { describe, expect, it } from 'vitest';

import globalCss from '../app/styles/global.css?raw';
import tokensCss from '../app/styles/tokens.css?raw';

const cssModules = import.meta.glob<string>('../**/*.css', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const tsxModules = import.meta.glob<string>('../**/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const colorTokens = [
  '--color-white',
  '--color-surface-subtle',
  '--color-navy-800',
  '--color-navy-700',
  '--color-text-muted',
  '--color-teal-primary',
  '--color-teal-primary-accessible',
  '--color-blue-accent',
  '--color-magenta-accent',
  '--color-surface-pale-teal',
  '--color-surface-tag',
  '--color-surface-card-alt',
  '--color-border-subtle',
  '--color-ui-black',
];

const typographyTokens = [
  '--font-sans',
  '--font-weight-body',
  '--font-weight-nav',
  '--font-weight-heading',
  '--text-h1',
  '--text-h1--line-height',
  '--text-h2',
  '--text-h2--line-height',
  '--text-h3',
  '--text-h4',
  '--text-h5',
  '--text-h6',
  '--text-xl',
  '--text-lg',
  '--text-md',
  '--text-sm',
  '--text-xs',
  '--text-h1-mobile',
  '--text-h2-mobile',
];

const spacingTokens = Array.from({ length: 11 }, (_, index) => `--space-${index + 1}`);

const layoutTokens = [
  '--layout-container',
  '--layout-container-wide',
  '--layout-container-fluid',
  '--layout-gutter',
  '--layout-header-height',
  '--layout-section-padding-y',
  '--layout-grid-gap-sm',
  '--layout-grid-gap-md',
  '--layout-grid-gap-lg',
  '--layout-hero-text-split',
  '--layout-faq-measure',
  '--layout-target-min',
];

const breakpointTokens = ['--breakpoint-tablet', '--breakpoint-desktop', '--breakpoint-mobile-max'];

const radiusTokens = [
  '--radius-button',
  '--radius-card',
  '--radius-media',
  '--radius-pill',
  '--radius-circle',
];

const borderTokens = ['--border-hairline', '--border-outline-teal', '--border-dark-row'];

const shadowTokens = [
  '--shadow-xxsmall',
  '--shadow-xsmall',
  '--shadow-small',
  '--shadow-medium',
  '--shadow-large',
  '--shadow-xlarge',
  '--shadow-xxlarge',
  '--shadow-xxxlarge',
];

const surfaceTokens = [
  '--surface-section-light',
  '--surface-section-white',
  '--surface-dark',
  '--surface-secondary-dark',
  '--surface-accent',
  '--surface-pale-teal',
  '--surface-tag',
];

const requiredTokens = [
  ...colorTokens,
  ...typographyTokens,
  ...spacingTokens,
  ...layoutTokens,
  ...breakpointTokens,
  ...radiusTokens,
  ...borderTokens,
  ...shadowTokens,
  ...surfaceTokens,
];

const declarationBlocks = tokensCss
  .split(/\n\s*\n/)
  .filter((block) => /^\s*--[\w-]+\s*:/m.test(block));

describe('design token source', () => {
  it('declares every documented token in the single token source', () => {
    for (const token of requiredTokens) {
      expect(tokensCss, `Missing token ${token}`).toContain(`${token}:`);
    }
  });

  it('is the only global token source in src', () => {
    expect(Object.keys(cssModules).sort()).toEqual([
      '../app/styles/global.css',
      '../app/styles/tokens.css',
    ]);
    expect(globalCss).not.toContain('@theme');
    expect(globalCss).not.toMatch(/^\s*--[\w-]+\s*:/m);
  });

  it('states provenance status on every declaration block', () => {
    expect(declarationBlocks.length).toBeGreaterThan(0);

    for (const block of declarationBlocks) {
      expect(block).toMatch(/Verified|Approx\.|Proposed|Open|reference-only/);
    }
  });

  it('records teal-primary as Verified with its white-text contrast restriction Open', () => {
    expect(tokensCss).toMatch(/Verified[^\n]*color\.teal-primary/);
    expect(tokensCss).toMatch(/color\.teal-primary[^\n]*Open/);
    expect(tokensCss).toMatch(/--color-teal-primary:\s*#088d84;/i);
  });
});

describe('global stylesheet', () => {
  it('imports Tailwind before the token source', () => {
    expect(globalCss.indexOf("@import 'tailwindcss'")).toBeGreaterThanOrEqual(0);
    expect(globalCss.indexOf('./tokens.css')).toBeGreaterThan(
      globalCss.indexOf("@import 'tailwindcss'"),
    );
  });

  it('defines focus-visible and reduced-motion treatment', () => {
    expect(globalCss).toContain(':focus-visible');
    expect(globalCss).toMatch(/prefers-reduced-motion:\s*reduce/);
  });

  it('masks no overflow and sets no fixed heights', () => {
    expect(globalCss).not.toMatch(/overflow-x\s*:\s*hidden/);
    expect(globalCss).not.toMatch(/(?:^|[^-])height\s*:\s*\d/m);
  });

  it('keeps breathing room around the lightbox inside the dynamic viewport', () => {
    expect(globalCss).toMatch(
      /\.lightbox-dialog\s*\{[^}]*height:\s*calc\(100dvh\s*-\s*2\s*\*\s*var\(--space-4\)\)/,
    );
    expect(globalCss).toMatch(/\.lightbox-dialog\s*\{[^}]*margin:\s*var\(--space-4\)\s+auto/);
  });

  it('places the scroll-to-top control with safe-area insets below the skip link', () => {
    const rule = globalCss.match(/\.scroll-to-top\s*\{([^}]*)\}/)?.[1] ?? '';

    expect(rule).toContain('position: fixed');
    expect(rule).toContain(
      'inset-block-end: calc(var(--space-5) + env(safe-area-inset-bottom, 0px))',
    );
    expect(rule).toContain(
      'inset-inline-end: calc(var(--space-5) + env(safe-area-inset-right, 0px))',
    );

    const stacking = Number(rule.match(/z-index:\s*(\d+)/)?.[1] ?? '0');
    expect(stacking).toBeGreaterThan(0);
    expect(stacking).toBeLessThan(50);
  });

  it('uses no raw visual value for the scroll-to-top placement', () => {
    const rule = globalCss.match(/\.scroll-to-top\s*\{([^}]*)\}/)?.[1] ?? '';

    expect(rule).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(rule).not.toMatch(/\brgba?\(/i);
    expect(rule).not.toMatch(/[1-9]\d*px/);
    expect(rule).not.toMatch(/\[[^\]]*[0-9#%][^\]]*\]/);
  });

  it('forces motion boundaries visible under reduced motion and in print', () => {
    expect(globalCss).toMatch(
      /prefers-reduced-motion:\s*reduce\)[\s\S]*?\[data-motion\][\s\S]*?opacity:\s*1\s*!important/,
    );
    expect(globalCss).toMatch(
      /prefers-reduced-motion:\s*reduce\)[\s\S]*?\[data-motion\][\s\S]*?transform:\s*none\s*!important/,
    );
    expect(globalCss).toMatch(
      /@media\s+print\s*\{[\s\S]*?\[data-motion\][\s\S]*?opacity:\s*1\s*!important/,
    );
    expect(globalCss).toMatch(
      /@media\s+print\s*\{[\s\S]*?\[data-motion\][\s\S]*?transform:\s*none\s*!important/,
    );
  });

  it('scopes the hover lift to pointer-capable devices and the motion tokens', () => {
    const hoverRule = globalCss.match(
      /@media\s+\(hover:\s*hover\)\s+and\s+\(pointer:\s*fine\)\s*\{([\s\S]*?)\n\}/,
    )?.[1];

    expect(hoverRule).toBeDefined();
    expect(hoverRule).toContain('.motion-hover-lift');
    expect(hoverRule).toContain('translate: 0 calc(var(--motion-hover-lift) * -1)');
    expect(hoverRule).toContain('transition: translate');
    expect(hoverRule).toContain('var(--motion-easing-standard)');
    expect(hoverRule).toContain('var(--motion-duration-fast)');
  });

  it('fades the open lightbox content with opacity only and the approved tokens', () => {
    const rule = globalCss.match(/dialog\[open\]\s+\[data-lightbox-content\]\s*\{([^}]*)\}/)?.[1];
    const keyframes =
      globalCss.match(/@keyframes\s+lightbox-content-in\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';

    expect(rule).toBeDefined();
    expect(rule).toContain('lightbox-content-in');
    expect(rule).toContain('var(--motion-reveal-duration)');
    expect(rule).toContain('var(--motion-easing-standard)');

    expect(keyframes).toContain('opacity');
    expect(keyframes).not.toMatch(/transform|translate|scale|filter|backdrop/i);
    expect(globalCss).not.toMatch(/@keyframes[^{]*slide/i);

    expect(globalCss).toMatch(
      /prefers-reduced-motion:\s*reduce\)[\s\S]*?\[data-lightbox-content\][\s\S]*?animation:\s*none/,
    );
    expect(globalCss).toMatch(
      /@media\s+print\s*\{[\s\S]*?\[data-lightbox-content\][\s\S]*?animation:\s*none/,
    );
  });

  it('animates no layout property and adds no scroll-linked or filtered effects', () => {
    const keyframes = [...globalCss.matchAll(/@keyframes[^{]*\{([\s\S]*?)\n\}/g)].map(
      (match) => match[1] ?? '',
    );

    expect(keyframes.length).toBeGreaterThan(0);

    for (const body of keyframes) {
      expect(body).toMatch(/opacity|transform/);
      expect(body).not.toMatch(
        /\b(?:width|height|margin|padding|top|left|right|bottom|inset|grid|gap|font-size)\s*:/,
      );
    }

    expect(globalCss).not.toMatch(/animation-timeline|scroll-timeline|view-transition/i);
    expect(globalCss).not.toMatch(/backdrop-filter|(?:^|[^.\w])filter\s*:/im);
    expect(globalCss).not.toMatch(/translateX\(/);
  });
});

describe('foundation components', () => {
  it('use no raw visual values or arbitrary utilities', () => {
    const flagArtworkPath = 'features/language-switcher/ui/flags/';
    // Verified official flag artwork carries its own mandated colors and is not a design token.
    const componentSources = Object.entries(tsxModules).filter(
      ([path]) => !path.endsWith('.test.tsx') && !path.includes(flagArtworkPath),
    );

    expect(componentSources.length).toBeGreaterThan(0);

    for (const [path, source] of componentSources) {
      expect(source, `${path} contains a raw hex color`).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(source, `${path} contains a raw rgb/rgba color`).not.toMatch(/\brgba?\(/i);
      // Target arbitrary Tailwind utility values (a bracketed CSS value), not TypeScript array
      // types such as `readonly string[]`.
      expect(source, `${path} contains an arbitrary utility value`).not.toMatch(
        /\[[^\]]*[0-9#%][^\]]*\]/,
      );
    }
  });
});

const isComponentSource = ([path]: [string, string]): boolean => !path.endsWith('.test.tsx');

const componentSourceEntries = (): [string, string][] =>
  Object.entries(tsxModules).filter(isComponentSource);

const componentSource = (suffix: string): string => {
  const match = componentSourceEntries().find(([path]) => path.endsWith(suffix));
  expect(match, `missing component source ${suffix}`).toBeDefined();
  return match?.[1] ?? '';
};

describe('design token governance', () => {
  it('keeps color.teal-primary unchanged and records the accessible variant as Proposed', () => {
    expect(tokensCss).toMatch(/--color-teal-primary:\s*#088d84;/i);
    expect(tokensCss).toMatch(/--color-teal-primary-accessible:\s*#08837b;/i);
    expect(tokensCss).toMatch(/Proposed[^\n]*color\.teal-primary-accessible/);
    expect(tokensCss).toMatch(/Proposed[^\n]*layout\.target-min/);
  });

  it('consumes the accessible teal only by the text-bearing primary button variant', () => {
    const buttonLink = componentSource('shared/ui/ButtonLink.tsx');
    expect(buttonLink).toContain("'primary-accessible': 'bg-teal-primary-accessible text-white'");

    for (const [path, source] of componentSourceEntries()) {
      if (path.endsWith('shared/ui/ButtonLink.tsx')) {
        continue;
      }

      expect(source, `${path} consumes the accessible teal outside ButtonLink`).not.toContain(
        'teal-primary-accessible',
      );
    }
  });

  it('encodes no accessibility conformance claim', () => {
    for (const [path, source] of componentSourceEntries()) {
      expect(source, `${path} claims conformance`).not.toMatch(/WCAG 2\.[0-9]|conformance level/i);
    }
  });
});

describe('cross-cutting layout rules', () => {
  it('never masks horizontal overflow in components', () => {
    for (const [path, source] of componentSourceEntries()) {
      expect(source, `${path} masks overflow`).not.toMatch(/overflow-x-hidden|overflow-hidden/);
    }
  });

  it('never fixes card heights', () => {
    for (const suffix of ['CapabilityCard.tsx', 'RoleCard.tsx', 'ProductCard.tsx']) {
      const source = componentSource(suffix);
      expect(source, `${suffix} fixes a height`).not.toMatch(/(?:^|[\s"])h-(?:\(|\d)/);
      expect(source, `${suffix} clips content`).not.toMatch(/overflow|line-clamp/);
    }
  });

  it('keeps the header non-sticky and non-fixed', () => {
    const header = componentSource('SiteHeader.tsx');
    expect(header).not.toMatch(/sticky|fixed|inset-0|top-0/);
  });

  it('adds no fixed height to a product region', () => {
    for (const suffix of [
      'pages/product/ui/sections/ProductHero.tsx',
      'pages/product/ui/sections/ProductOverview.tsx',
      'pages/product/ui/sections/ProductFeatures.tsx',
      'pages/product/ui/sections/ProductTechnical.tsx',
      'pages/product/ui/sections/ProductProcess.tsx',
      'pages/product/ui/sections/ProductLinks.tsx',
      'pages/product/ui/sections/ProductSiblingNav.tsx',
    ]) {
      expect(componentSource(suffix), `${suffix} fixes a height`).not.toMatch(
        /(?:^|[\s"])h-(?:\(|\d)/,
      );
    }
  });
});

describe('video introduction sources', () => {
  const videoSources = (): [string, string][] =>
    componentSourceEntries().filter(
      ([path]) =>
        path.includes('features/video-introductions') ||
        path.endsWith('pages/home/ui/sections/VideoIntroductionsSection.tsx'),
    );

  it('covers the new feature components', () => {
    expect(videoSources().length).toBeGreaterThanOrEqual(3);
  });

  it('adds no non-essential animation or motion utility', () => {
    for (const [path, source] of videoSources()) {
      expect(source, `${path} animates`).not.toMatch(/\b(?:animate|transition|motion)-/);
    }
  });

  it('contains no autoplay or repeat attribute', () => {
    for (const [path, source] of videoSources()) {
      expect(source, `${path} autoplays`).not.toMatch(/\bautoplay\b|autoPlay/i);
      expect(source, `${path} repeats`).not.toMatch(/\bloop\b|loop=/i);
    }
  });

  it('leaves the existing reduced-motion rule untouched', () => {
    expect(globalCss).toMatch(/@media \(prefers-reduced-motion:\s*reduce\)/);
  });

  it('adds no custom key handler or focus trap around native controls', () => {
    for (const [path, source] of videoSources()) {
      expect(source, `${path} adds a key handler or trap`).not.toMatch(
        /onKeyDown|tabIndex|focus-trap/i,
      );
    }
  });
});

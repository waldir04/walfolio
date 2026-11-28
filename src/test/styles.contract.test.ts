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
});

describe('foundation components', () => {
  it('use no raw visual values or arbitrary utilities', () => {
    const componentSources = Object.entries(tsxModules).filter(
      ([path]) => !path.endsWith('.test.tsx'),
    );

    expect(componentSources.length).toBeGreaterThan(0);

    for (const [path, source] of componentSources) {
      expect(source, `${path} contains a raw hex color`).not.toMatch(/#[0-9a-f]{3,8}\b/i);
      expect(source, `${path} contains a raw rgb/rgba color`).not.toMatch(/\brgba?\(/i);
      expect(source, `${path} contains an arbitrary utility value`).not.toMatch(/\[[^\]]*\]/);
    }
  });
});

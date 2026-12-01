import { describe, expect, it } from 'vitest';

const tsxModules = import.meta.glob<string>('../**/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const source = (suffix: string): string => {
  const entry = Object.entries(tsxModules).find(([path]) => path.endsWith(suffix));
  expect(entry, `missing ${suffix}`).toBeDefined();
  return entry?.[1] ?? '';
};

const targetSources = [
  'shared/ui/ButtonLink.tsx',
  'features/site-navigation/ui/MobileNav.tsx',
  'widgets/site-chrome/ui/SiteHeader.tsx',
  'widgets/site-chrome/ui/SiteFooter.tsx',
  'features/language-switcher/ui/LanguageSwitcher.tsx',
  'features/video-introductions/ui/VideoLanguageControl.tsx',
  'features/video-introductions/ui/VideoPlayer.tsx',
  'shared/ui/ProductCard.tsx',
  'pages/product/ui/sections/ProductHero.tsx',
];

describe('target-size contract', () => {
  it('applies the target token to every control and standalone-link primitive', () => {
    for (const file of targetSources) {
      expect(source(file), `${file} must consume the target token`).toContain(
        '(--layout-target-min)',
      );
    }
  });

  it('adds spacing padding so the effective area, not only the glyph, meets the target', () => {
    const buttonLink = source('shared/ui/ButtonLink.tsx');
    expect(buttonLink).toMatch(/px-\(--space-\d\)/);
    expect(buttonLink).toMatch(/py-\(--space-\d\)/);
  });

  it('meets the target for the language switcher options', () => {
    const switcher = source('features/language-switcher/ui/LanguageSwitcher.tsx');
    expect(switcher).toContain('min-h-(--layout-target-min)');
    expect(switcher).toContain('min-w-(--layout-target-min)');
  });

  it('meets the target for the video language choices', () => {
    const control = source('features/video-introductions/ui/VideoLanguageControl.tsx');
    expect(control).toContain('min-h-(--layout-target-min)');
    expect(control).toContain('min-w-(--layout-target-min)');
  });

  it('meets the target for the video recovery actions', () => {
    const player = source('features/video-introductions/ui/VideoPlayer.tsx');
    expect(player).toContain('min-h-(--layout-target-min)');
    expect(player).toContain('min-w-(--layout-target-min)');
  });

  it('contains no waiver or suppression for a standalone target failure', () => {
    for (const file of targetSources) {
      expect(source(file), `${file} suppresses a failure`).not.toMatch(/waiver|suppress|ignore/i);
    }
  });
});

import { describe, expect, it } from 'vitest';

import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';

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
  'shared/ui/Disclosure.tsx',
  'features/site-navigation/ui/MobileNav.tsx',
  'features/site-navigation/ui/MobileMenuDialog.tsx',
  'widgets/site-chrome/ui/SiteHeader.tsx',
  'widgets/site-chrome/ui/SiteFooter.tsx',
  'features/language-switcher/ui/LanguageSwitcher.tsx',
  'features/video-introductions/ui/VideoLanguageControl.tsx',
  'features/video-introductions/ui/VideoPlayer.tsx',
  'shared/ui/ProductCard.tsx',
  'pages/product/ui/sections/ProductHero.tsx',
  'pages/product/ui/sections/ProductLinkCard.tsx',
  'features/product-gallery/ui/ProductGallery.tsx',
  'features/product-gallery/ui/ImageLightbox.tsx',
  'features/scroll-to-top/ui/ScrollToTopButton.tsx',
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

  it('meets the target for the hamburger/X trigger and overlay controls', () => {
    const trigger = source('features/site-navigation/ui/MobileNav.tsx');
    const dialog = source('features/site-navigation/ui/MobileMenuDialog.tsx');

    expect(trigger).toContain('min-h-(--layout-target-min)');
    expect(trigger).toContain('min-w-(--layout-target-min)');
    expect(dialog).toContain('min-h-(--layout-target-min)');
    expect(dialog).toContain('min-w-(--layout-target-min)');
    expect(dialog).toContain('LanguageSwitcher');
    expect(dialog).toContain('data-menu-topbar="true"');
    expect(dialog).toContain('data-menu-close="true"');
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

  it('delegates experience disclosure targets to the shared primitive', () => {
    for (const file of [
      'pages/home/ui/sections/experience/EmployerCard.tsx',
      'pages/home/ui/sections/experience/ProjectCard.tsx',
      'pages/home/ui/sections/experience/AchievementItem.tsx',
    ]) {
      expect(source(file), `${file} must use the shared disclosure`).toContain(
        "from '@/shared/ui/Disclosure'",
      );
    }
  });

  it('gives the gallery and lightbox icon controls accessible names in English and Spanish', () => {
    const english = resolveMessages('en');
    const spanish = resolveMessages('es');

    for (const key of ['product.galleryPrevious', 'product.galleryNext', 'product.galleryClose']) {
      expect(getMessage(english, key)).not.toBe(key);
      expect(getMessage(spanish, key)).not.toBe(key);
      expect(getMessage(spanish, key)).not.toBe(getMessage(english, key));
    }

    const lightbox = source('features/product-gallery/ui/ImageLightbox.tsx');
    expect(lightbox).toContain('aria-label={labels.close}');
    expect(lightbox).toContain('aria-label={labels.previous}');
    expect(lightbox).toContain('aria-label={labels.next}');
  });

  it('contains no waiver or suppression for a standalone target failure', () => {
    for (const file of targetSources) {
      expect(source(file), `${file} suppresses a failure`).not.toMatch(/waiver|suppress|ignore/i);
    }
  });
});

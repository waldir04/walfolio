import { describe, expect, it } from 'vitest';

import { en } from '@/shared/i18n/en';
import { es, resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';

const leafKeys = (value: unknown, prefix = ''): string[] => {
  if (typeof value === 'string') {
    return [prefix];
  }

  if (typeof value === 'object' && value !== null) {
    return Object.entries(value).flatMap(([key, child]) =>
      leafKeys(child, prefix === '' ? key : `${prefix}.${key}`),
    );
  }

  return [];
};

const leafValue = (value: unknown, path: string): string | null => {
  const segments = path.split('.');
  let current: unknown = value;

  for (const segment of segments) {
    if (typeof current !== 'object' || current === null || !(segment in current)) {
      return null;
    }

    current = (current as Record<string, unknown>)[segment];
  }

  return typeof current === 'string' ? current : null;
};

const hasLeaf = (value: unknown, path: string): boolean => {
  const segments = path.split('.');
  let current: unknown = value;

  for (const segment of segments) {
    if (typeof current !== 'object' || current === null || !(segment in current)) {
      return false;
    }

    current = (current as Record<string, unknown>)[segment];
  }

  return typeof current === 'string';
};

/**
 * Full bilingual parity is the D-010 target, while proper nouns may stay identical. The allowlist
 * names only values that are legitimately the same in both languages.
 */
const properNounAllowlist: readonly string[] = [
  'header.brand',
  'meta.title',
  'ecosystem.products.walday.name',
  'ecosystem.products.walplay.name',
  'common.languages.es',
  'walday.technical.categories.frontend',
  'walday.technical.categories.backend',
  'walday.technical.frontend.label',
  'walday.architecture.nodes.openMeteo.label',
];

const sharedChromeKeys: readonly string[] = [
  'common.activeLanguage',
  'common.externalNewContext',
  'common.languageSwitcher',
  'common.languages.en',
  'common.languages.es',
  'common.present',
  'common.skipToContent',
  'footer.connect',
  'footer.explore',
  'footer.heading',
  'header.brand',
  'header.contactCta',
  'header.nav.about',
  'header.nav.contact',
  'header.nav.ecosystem',
  'header.nav.experience',
  'header.nav.skills',
  'header.navLabel',
  'product.architectureConnectionLabel',
  'product.architectureEdgesLabel',
  'product.architectureNodesLabel',
  'product.audienceHeading',
  'product.backToEcosystem',
  'product.capabilityStates.implemented',
  'product.capabilityStates.in-progress',
  'product.capabilityStates.planned',
  'product.challengeHeading',
  'product.featuresHeading',
  'product.galleryClose',
  'product.galleryHeading',
  'product.galleryNext',
  'product.galleryOpenLabel',
  'product.galleryPositionLabel',
  'product.galleryPrevious',
  'product.gallerySequenceLabel',
  'product.galleryViewerLabel',
  'product.linkKinds.demo',
  'product.linkKinds.docs',
  'product.linkKinds.other',
  'product.linkKinds.source',
  'product.linksHeading',
  'product.overviewHeading',
  'product.processHeading',
  'product.processStepLabel',
  'product.siblingExplorePrefix',
  'product.siblingHeading',
  'product.siblingLinkLabel',
  'product.technicalHeading',
  'product.technicalKinds.architecture',
  'product.technicalKinds.challenge',
  'product.technicalKinds.stack',
];

const requiredEnglishKeys = [...leafKeys(en.walday, 'walday'), ...sharedChromeKeys];

describe('Walday Spanish parity', () => {
  it('defines every required English leaf in the Spanish catalogue', () => {
    const missing = requiredEnglishKeys.filter(
      (key) => !properNounAllowlist.includes(key) && !hasLeaf(es, key),
    );

    expect(requiredEnglishKeys.every((key) => hasLeaf(en, key))).toBe(true);
    expect(missing).toEqual([]);
  });

  it('resolves the Spanish catalogue for every required key', () => {
    const messages = resolveMessages('es');

    for (const key of requiredEnglishKeys) {
      expect(getMessage(messages, key), key).not.toBe('');
    }

    expect(getMessage(messages, 'product.featuresHeading')).toBe('Funciones y capacidades');
    expect(getMessage(messages, 'walday.intro.description')).toContain('planificación diaria');
    expect(getMessage(messages, 'walday.capabilities.authentication.title')).toBe('Autenticación');
    expect(getMessage(messages, 'walday.gallery.home.alt')).toContain('Pantalla de inicio');
  });

  it('keeps the Spanish resource free of English editorial fallbacks', () => {
    const englishOnly = requiredEnglishKeys.filter(
      (key) =>
        !properNounAllowlist.includes(key) &&
        hasLeaf(es, key) &&
        leafValue(es, key) === leafValue(en, key),
    );

    expect(englishOnly).toEqual([]);
  });
});

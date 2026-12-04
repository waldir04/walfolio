import { describe, expect, it } from 'vitest';

import { getMessage, mergeMessages, type DeepPartialMessages, type Messages } from './messages';
import { englishMessages, es, resolveMessages } from './es';

const spanishFixture: DeepPartialMessages<Messages> = {
  hero: { headline: 'Waldir — portafolio' },
  header: { navLabel: 'Principal' },
};

describe('message resolver', () => {
  it('falls back to English when the override is empty', () => {
    const resolved = mergeMessages(englishMessages, {});

    expect(resolved.hero.headline).toBe(englishMessages.hero.headline);
    expect(resolved.header.nav.about).toBe(englishMessages.header.nav.about);
  });

  it('overrides available Spanish keys and falls back per missing key', () => {
    const resolved = mergeMessages(englishMessages, spanishFixture);

    expect(resolved.hero.headline).toBe('Waldir — portafolio');
    expect(resolved.header.navLabel).toBe('Principal');
    expect(resolved.header.nav.about).toBe(englishMessages.header.nav.about);
  });

  it('preserves the catalogue structure', () => {
    const resolved = mergeMessages(englishMessages, spanishFixture);

    expect(Object.keys(resolved)).toEqual(Object.keys(englishMessages));
    expect(Object.keys(resolved.header)).toEqual(Object.keys(englishMessages.header));
  });

  it('ignores blank override values instead of rendering an empty string', () => {
    const resolved = mergeMessages(englishMessages, { hero: { headline: '   ' } });

    expect(resolved.hero.headline).toBe(englishMessages.hero.headline);
  });

  it('throws for a missing or blank English key', () => {
    const incomplete = {
      ...englishMessages,
      header: { ...englishMessages.header, brand: '' },
    } as Messages;

    expect(() => mergeMessages(incomplete)).toThrow(/Missing English translation/);
  });

  it('reads a dotted key and rejects unknown or non-string leaves', () => {
    expect(getMessage(englishMessages, 'header.nav.skills')).toBe(
      englishMessages.header.nav.skills,
    );
    expect(() => getMessage(englishMessages, 'header.nav.unknown')).toThrow(/Unknown/);
    expect(() => getMessage(englishMessages, 'header.nav')).toThrow(/does not resolve/);
  });

  it('resolves English and Spanish without returning a raw key', () => {
    const english = resolveMessages('en');
    const spanish = resolveMessages('es');

    expect(english.hero.headline).toBe(englishMessages.hero.headline);
    expect(spanish.hero.headline).toBe(englishMessages.hero.headline);
    expect(spanish.header.nav.contact).not.toBe('header.nav.contact');
  });

  it('provides the structural product and not-found labels in English', () => {
    const english = resolveMessages('en');

    expect(english.product.overviewHeading).toBe('Overview');
    expect(english.product.featuresHeading).toBe('Features');
    expect(english.product.technicalHeading).toBe('Technical Implementation');
    expect(english.product.processHeading).toBe('Design and Development Process');
    expect(english.product.linksHeading).toBe('Project Links');
    expect(english.product.siblingHeading).toBe('Explore the Wal Ecosystem');
    expect(english.product.capabilityStates['in-progress']).toBe('In Progress');
    expect(english.product.linkKinds.source).toBe('Source code');
    expect(english.notFound.backToPortfolio).toBe('Back to the portfolio');
  });

  it('resolves the approved life copy in English and Spanish', () => {
    const english = resolveMessages('en').life;
    const spanish = resolveMessages('es').life;

    expect(english.heading).toBe('Life Outside Code');
    expect(english.body).toBe(
      "Meet Zelda, my little companion. I adopted her on September 19, when she was just three months old. Since then, she's become part of my everyday life, bringing curiosity, playful moments, and plenty of personality to my days.",
    );
    expect(spanish.heading).toBe('La vida fuera del código');
    expect(spanish.body).toBe(
      'Ella es Zelda, mi pequeña compañera. La adopté el 19 de septiembre, cuando tenía apenas tres meses. Desde entonces, se ha convertido en parte de mi día a día, llenándolo de curiosidad, momentos divertidos y mucha personalidad.',
    );
  });

  it('authors both approved life keys in Spanish rather than relying on fallback', () => {
    expect(es.life?.heading).toBe('La vida fuera del código');
    expect(es.life?.body).toBe(
      'Ella es Zelda, mi pequeña compañera. La adopté el 19 de septiembre, cuando tenía apenas tres meses. Desde entonces, se ha convertido en parte de mi día a día, llenándolo de curiosidad, momentos divertidos y mucha personalidad.',
    );
  });

  it('falls back to English only for a missing or blank Spanish life body defect', () => {
    const missing = mergeMessages(englishMessages, {
      life: { heading: 'La vida fuera del código' },
    });
    const blank = mergeMessages(englishMessages, { life: { body: '   ' } });

    expect(missing.life.body).toBe(englishMessages.life.body);
    expect(blank.life.body).toBe(englishMessages.life.body);
  });

  it('keeps each approved life body within the 70-word limit', () => {
    for (const locale of ['en', 'es'] as const) {
      const words = resolveMessages(locale).life.body.split(/\s+/).filter(Boolean);

      expect(words.length, `${locale} life body words`).toBeLessThanOrEqual(70);
    }
  });

  it('falls back structural product labels to English until Spanish is approved', () => {
    const spanish = resolveMessages('es');

    for (const key of [
      'product.backToEcosystem',
      'product.overviewHeading',
      'product.featuresHeading',
      'product.technicalHeading',
      'product.processHeading',
      'product.linksHeading',
      'product.siblingHeading',
      'notFound.heading',
      'notFound.description',
      'notFound.backToPortfolio',
    ]) {
      expect(getMessage(spanish, key)).not.toBe(key);
      expect(getMessage(spanish, key)).toBe(getMessage(englishMessages, key));
    }
  });
});

describe('gallery labels and conformance honesty', () => {
  const galleryKeys = [
    'product.galleryHeading',
    'product.gallerySequenceLabel',
    'product.galleryPrevious',
    'product.galleryNext',
    'product.galleryClose',
    'product.galleryViewerLabel',
    'product.galleryPositionLabel',
    'product.galleryOpenLabel',
  ];

  it('authors every gallery label in English and Spanish', () => {
    const english = resolveMessages('en');
    const spanish = resolveMessages('es');

    for (const key of galleryKeys) {
      expect(getMessage(english, key)).not.toBe(key);
      expect(getMessage(spanish, key)).not.toBe(key);
      expect(getMessage(spanish, key)).not.toBe(getMessage(english, key));
    }
  });

  it('ships no public WCAG conformance claim', () => {
    const flatten = (value: unknown): string[] => {
      if (typeof value === 'string') {
        return [value];
      }

      if (typeof value === 'object' && value !== null) {
        return Object.values(value).flatMap(flatten);
      }

      return [];
    };

    const shipped = [...flatten(englishMessages), ...flatten(es)].join(' ');

    expect(shipped).not.toMatch(/WCAG|conformance|fully accessible/i);
  });
});

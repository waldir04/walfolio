import { describe, expect, it } from 'vitest';

import { getMessage, mergeMessages, type DeepPartialMessages, type Messages } from './messages';
import { englishMessages, resolveMessages } from './es';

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
});

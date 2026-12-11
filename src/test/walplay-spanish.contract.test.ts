import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { en } from '@/shared/i18n/en';
import { es } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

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

/**
 * Leaves that legitimately stay identical: proper nouns, product and platform names, technology
 * names, and the stage titles the approved Spanish document keeps in English.
 */
const properNounAllowlist: readonly string[] = [
  'walplay.technical.categories.frontend',
  'walplay.technical.categories.backend',
  'walplay.technical.frontend.label',
  'walplay.process.discovery.title',
  'walplay.process.design.title',
  'walplay.process.development.title',
  'walplay.process.testing.title',
  'walplay.architecture.nodes.frontend.label',
  'walplay.architecture.nodes.storage.label',
  'walplay.architecture.nodes.express.label',
  'walplay.architecture.nodes.tmdb.label',
];

const walplayKeys = leafKeys(en.walplay, 'walplay');

describe('Walplay Spanish parity', () => {
  it('defines every approved English Walplay leaf in the Spanish catalogue', () => {
    const missing = walplayKeys.filter((key) => leafValue(es, key) === null);

    expect(walplayKeys.length).toBeGreaterThan(0);
    expect(missing).toEqual([]);
  });

  it('resolves faithful Spanish copy rather than an English fallback', () => {
    const englishOnly = walplayKeys.filter(
      (key) =>
        !properNounAllowlist.includes(key) &&
        leafValue(es, key) !== null &&
        leafValue(es, key) === leafValue(en, key),
    );

    expect(englishOnly).toEqual([]);

    for (const key of walplayKeys) {
      expect(leafValue(es, key), key).not.toBe('');
    }
  });

  it('renders no visible English Walplay editorial string on the Spanish page', () => {
    const { container } = renderWithProviders(
      createElement(ProductPage, { productId: 'walplay' }),
      {
        localeProviderProps: { initialLocale: 'es' },
      },
    );
    const text = container.textContent ?? '';

    expect(text).toContain('Conoce Walplay');
    expect(text).toContain('Tu compañero personal para descubrir qué ver.');
    expect(text).toContain('El desafío');
    expect(text).toContain('Para quién es');
    expect(text).toContain('Walplay forma parte del ecosistema Wal');
    expect(text).not.toContain('Meet Walplay');
    expect(text).not.toContain('Your personal companion for discovering what to watch.');
    expect(text).not.toContain('Content pending owner approval');
  });
});

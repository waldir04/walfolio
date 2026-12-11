import { describe, expect, it } from 'vitest';

import { en } from './en';
import { approvedSpanishStructuralKeys, es } from './es';

/**
 * Inventory of every leaf that still resolves to English because Spanish copy has not been
 * supplied and approved. This is not an approval record and it does not authorize provisional
 * translations: D-010 requires parity, while product names and proper nouns may stay unchanged.
 * When an approved Spanish leaf is added, update this snapshot deliberately.
 */
const collectLeafPaths = (value: unknown, prefix = ''): string[] => {
  if (typeof value === 'string') {
    return [prefix];
  }

  if (typeof value === 'object' && value !== null) {
    return Object.entries(value).flatMap(([key, child]) =>
      collectLeafPaths(child, prefix === '' ? key : `${prefix}.${key}`),
    );
  }

  return [];
};

describe('Spanish translation inventory', () => {
  const englishKeys = collectLeafPaths(en).sort();
  const spanishKeys = collectLeafPaths(es).sort();
  const fallbackKeys = englishKeys.filter((key) => !spanishKeys.includes(key));

  it('documents every key that currently falls back to English', () => {
    expect(fallbackKeys).toMatchInlineSnapshot(`
      [
        "common.pendingAsset",
        "common.pendingContent",
        "meta.title",
        "notFound.backToPortfolio",
        "notFound.description",
        "notFound.heading",
      ]
    `);
  });

  it('keeps the Spanish catalogue limited to the owner-approved leaves', () => {
    expect(spanishKeys.filter((key) => !approvedSpanishStructuralKeys.includes(key))).toEqual([]);
  });

  it('contains no Spanish-only leaves that are absent from the English catalogue', () => {
    expect(spanishKeys.filter((key) => !englishKeys.includes(key))).toEqual([]);
  });

  it('excludes the approved life leaves from the fallback inventory', () => {
    expect(fallbackKeys).not.toContain('life.body');
    expect(fallbackKeys).not.toContain('life.heading');
  });

  it('authors the approved disclosure control labels in Spanish', () => {
    expect(es.common?.viewDetails).toBe('Ver detalles');
    expect(es.common?.hideDetails).toBe('Ocultar detalles');
    expect(approvedSpanishStructuralKeys).toEqual(
      expect.arrayContaining(['common.viewDetails', 'common.hideDetails']),
    );
    expect(fallbackKeys).not.toContain('common.viewDetails');
    expect(fallbackKeys).not.toContain('common.hideDetails');
  });

  it('authors the scroll-to-top control label in Spanish', () => {
    expect(es.common?.scrollToTop).toBe('Volver al inicio');
    expect(approvedSpanishStructuralKeys).toContain('common.scrollToTop');
    expect(fallbackKeys).not.toContain('common.scrollToTop');
  });
});

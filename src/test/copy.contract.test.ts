import { describe, expect, it } from 'vitest';

import { en } from '@/shared/i18n/en';

import contentSource from '../pages/home/model/content.ts?raw';
import esSource from '../shared/i18n/es.ts?raw';
import enSource from '../shared/i18n/en.ts?raw';

const tsxModules = import.meta.glob<string>('../**/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const componentSources = Object.entries(tsxModules).filter(([path]) => !path.endsWith('.test.tsx'));

const productionModules = import.meta.glob<string>('../**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const isProductionModule = (path: string): boolean =>
  !path.endsWith('.test.ts') &&
  !path.endsWith('.test.tsx') &&
  !path.includes('/test/') &&
  !path.endsWith('/i18n/en.ts') &&
  !path.endsWith('/i18n/es.ts');

const collectStrings = (value: unknown): string[] => {
  if (typeof value === 'string') {
    return value.trim() === '' ? [] : [value];
  }

  if (typeof value === 'object' && value !== null) {
    return Object.values(value).flatMap(collectStrings);
  }

  return [];
};

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const catalogueValues = collectStrings(en);

describe('copy contract', () => {
  it('renders no catalogue value as a literal JSX text node', () => {
    for (const [path, source] of componentSources) {
      for (const value of catalogueValues) {
        const literal = new RegExp(`>\\s*${escapeRegExp(value)}\\s*<`);
        expect(source, `${path} hardcodes the catalogue value "${value}"`).not.toMatch(literal);
      }
    }
  });

  it('keeps no lorem ipsum or invented filler in the catalogues or content', () => {
    for (const [name, source] of [
      ['en.ts', enSource],
      ['es.ts', esSource],
      ['content.ts', contentSource],
    ] as const) {
      expect(source, `${name} contains filler`).not.toMatch(
        /lorem ipsum|dolor sit amet|placeholder copy|TBD copy/i,
      );
    }
  });

  it('does not inline the Spanish catalogue values as literals', () => {
    // The Spanish resource is intentionally empty; nothing may be authored ahead of approval.
    expect(esSource).toMatch(/export const es[^=]*= \{\};/);
  });

  it('keeps test fixtures out of every production module', () => {
    const modules = Object.entries(productionModules).filter(([path]) => isProductionModule(path));

    expect(modules.length).toBeGreaterThan(0);

    for (const [path, source] of modules) {
      expect(source, `${path} imports product fixtures`).not.toMatch(
        /test\/fixtures|@\/test\/fixtures/,
      );
    }
  });

  it('hardcodes no catalogue copy as a quoted literal in production code', () => {
    const modules = Object.entries(productionModules).filter(([path]) => isProductionModule(path));

    for (const [path, source] of modules) {
      const codeLines = source.split('\n').filter((line) => {
        const trimmed = line.trim();
        return !trimmed.startsWith('//') && !trimmed.startsWith('*') && !trimmed.startsWith('/*');
      });

      for (const value of catalogueValues) {
        if (value.length < 4) {
          continue;
        }

        const quoted = new RegExp('([\'"`])' + escapeRegExp(value) + '\\1');

        for (const line of codeLines) {
          expect(line, `${path} hardcodes the catalogue value "${value}"`).not.toMatch(quoted);
        }
      }
    }
  });
});

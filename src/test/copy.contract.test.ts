import { describe, expect, it } from 'vitest';

import { pendingIntroVideos } from '@/features/video-introductions';
import { pendingVideoCopy } from '@/features/video-introductions/model/sectionContent';
import { en } from '@/shared/i18n/en';
import { approvedSpanishStructuralKeys, es } from '@/shared/i18n/es';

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
  // The development preview is a separate, non-production graph. Its own isolation guard lives in
  // src/preview/preview-isolation.contract.test.ts; production entries must never import it.
  !path.includes('/preview/') &&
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

const escapeRegExp = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const catalogueValues = collectStrings(en);

const quotedLiteralPattern = /(['"`])((?:\\[\s\S]|(?!\1)[^\\])*)\1/g;

const longCatalogueValues = new Set(catalogueValues.filter((value) => value.length >= 4));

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

  it('authors only the approved life and structural control leaves in Spanish', () => {
    // D-007 approves the two life leaves. This feature approves structural control labels only;
    // body copy remains unauthorized until the owner supplies and approves it.
    const spanishKeys = collectLeafPaths(es).sort();

    expect(spanishKeys).toContain('life.body');
    expect(spanishKeys).toContain('life.heading');
    expect(spanishKeys.filter((key) => !approvedSpanishStructuralKeys.includes(key))).toEqual([]);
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

  it('keeps video fixtures and fake media paths out of production modules', () => {
    const modules = Object.entries(productionModules).filter(
      ([path]) => isProductionModule(path) && !path.includes('/fixtures/'),
    );

    for (const [path, source] of modules) {
      expect(source, `${path} references a video fixture`).not.toMatch(
        /fixture-video|fixture-only|src\/test\/fixtures\/videoIntroductions/,
      );
    }

    for (const [path, source] of componentSources) {
      expect(source, `${path} hardcodes an introduction media path`).not.toMatch(
        /\/media\/introductions\//,
      );
    }
  });

  it('keeps provisional media paths out of the production video configuration', () => {
    const configModules = Object.entries(productionModules).filter(
      ([path]) =>
        isProductionModule(path) && path.endsWith('video-introductions/model/videoConfig.ts'),
    );

    expect(configModules.length).toBeGreaterThan(0);

    for (const [path, source] of configModules) {
      expect(source, `${path} references provisional media`).not.toMatch(
        /preview-|fixture-|\/media\/|\.mp4/i,
      );
    }
  });

  it('keeps the video copy and future media fields pending in production', () => {
    expect(pendingVideoCopy.status).toBe('pending');
    expect(enSource).not.toMatch(/^\s*video\s*:/m);
    expect(enSource).not.toContain('video.fixture');

    for (const version of [pendingIntroVideos.en, pendingIntroVideos.es]) {
      expect(version.captionTrack).toBeNull();
      expect(version.transcript).toBeNull();
    }
  });

  it('keeps life fixtures, pending markers, placeholder media, and extra images out of production', () => {
    const modules = Object.entries(productionModules).filter(
      ([path]) => isProductionModule(path) && path.includes('/features/life-outside-code/'),
    );

    expect(modules.length).toBeGreaterThan(0);

    let imageRecordCount = 0;

    for (const [path, source] of modules) {
      expect(source, `${path} imports life fixtures`).not.toMatch(
        /test\/fixtures|@\/test\/fixtures/,
      );
      expect(source, `${path} renders a pending marker`).not.toContain('PendingContent');
      expect(source, `${path} references placeholder life media`).not.toMatch(/\/media\/life/);
      expect(source, `${path} exports the approved image fixture`).not.toContain(
        'approvedLifeImage',
      );

      imageRecordCount += (source.match(/id: 'life-zelda-photo',/g) ?? []).length;
    }

    expect(imageRecordCount).toBe(1);
  });

  it('hardcodes no catalogue copy as a quoted literal in production code', () => {
    const modules = Object.entries(productionModules).filter(([path]) => isProductionModule(path));
    const violations: string[] = [];

    for (const [path, source] of modules) {
      const codeLines = source.split('\n').filter((line) => {
        const trimmed = line.trim();
        return !trimmed.startsWith('//') && !trimmed.startsWith('*') && !trimmed.startsWith('/*');
      });

      for (const line of codeLines) {
        // Scan each line once for quoted literals and check membership in the catalogue set,
        // instead of building and matching one regex per catalogue value per line.
        quotedLiteralPattern.lastIndex = 0;
        let match: RegExpExecArray | null = quotedLiteralPattern.exec(line);

        while (match !== null) {
          const value = match[2];

          if (value !== undefined && longCatalogueValues.has(value)) {
            violations.push(`${path} hardcodes the catalogue value "${value}"`);
            break;
          }

          match = quotedLiteralPattern.exec(line);
        }
      }
    }

    expect(violations).toEqual([]);
  });
});

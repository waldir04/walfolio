import { describe, expect, it } from 'vitest';

import { pendingIntroVideos } from '@/features/video-introductions';
import { pendingVideoCopy } from '@/features/video-introductions/model/sectionContent';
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

  it('keeps the video copy and future media fields pending in production', () => {
    expect(pendingVideoCopy.status).toBe('pending');
    expect(enSource).not.toMatch(/^\s*video\s*:/m);
    expect(enSource).not.toContain('video.fixture');

    for (const version of [pendingIntroVideos.en, pendingIntroVideos.es]) {
      expect(version.captionTrack).toBeNull();
      expect(version.transcript).toBeNull();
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

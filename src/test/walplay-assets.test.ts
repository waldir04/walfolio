// @vitest-environment node

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import {
  productContent,
  resolveScreenshotSize,
  resolveScreenshotSrc,
} from '@/pages/product/model/content';

const root = process.cwd();

type PngHeader = { readonly width: number; readonly height: number };

const readPngHeader = (path: string): PngHeader => {
  const buffer = readFileSync(path);
  const signature = buffer.subarray(0, 8).toString('hex');

  if (signature !== '89504e470d0a1a0a') {
    throw new Error(`${path} is not a PNG file`);
  }

  if (buffer.subarray(12, 16).toString('ascii') !== 'IHDR') {
    throw new Error(`${path} has no IHDR chunk`);
  }

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
};

const expectedNames = [
  'home',
  'browse',
  'search',
  'saved',
  'settings',
  'details',
  'details_trailer',
] as const;

describe('Walplay gallery assets', () => {
  it('ships a readable PNG for every approved locale source', () => {
    for (const locale of ['en', 'es'] as const) {
      for (const name of expectedNames) {
        const relative = `/projects/walplay/${locale}/${name}.png`;
        const header = readPngHeader(join(root, 'public', relative));

        expect(header.width, relative).toBeGreaterThan(0);
        expect(header.height, relative).toBeGreaterThan(0);
      }
    }

    const screenshotIds = productContent.walplay.screenshots.map((item) => item.id);

    expect(screenshotIds).toEqual([
      'walplay-shot-home',
      'walplay-shot-browse',
      'walplay-shot-search',
      'walplay-shot-saved',
      'walplay-shot-settings',
      'walplay-shot-details',
      'walplay-shot-details-trailer',
    ]);
    expect(productContent.walplay.gallerySequences).toEqual([]);
  });

  it('declares the measured locale dimensions for every screenshot', () => {
    for (const item of productContent.walplay.screenshots) {
      const name = item.id.replace('walplay-shot-', '').replaceAll('-', '_');

      for (const locale of ['en', 'es'] as const) {
        const src = resolveScreenshotSrc(item, locale);

        if (src === null) {
          throw new Error(`Missing ${locale} source for ${item.id}`);
        }

        const declared = resolveScreenshotSize(item, locale);
        const actual = readPngHeader(join(root, 'public', src));

        expect(src, item.id).toBe(`/projects/walplay/${locale}/${name}.png`);
        expect(declared.width, `${item.id} ${locale}`).toBe(actual.width);
        expect(declared.height, `${item.id} ${locale}`).toBe(actual.height);
        expect(declared.aspectRatio, `${item.id} ${locale}`).toBe(
          `${actual.width} / ${actual.height}`,
        );
      }
    }
  });

  it('fails closed for a missing locale path without a cross-locale fallback', () => {
    for (const item of productContent.walplay.screenshots) {
      const incomplete = {
        ...item,
        srcByLocale: { en: item.srcByLocale?.en ?? '/projects/walplay/en/missing.png' },
      };
      const missingPath = join(root, 'public', 'projects/walplay/es/missing.png');

      expect(resolveScreenshotSrc(incomplete, 'es')).toBeNull();
      expect(existsSync(missingPath)).toBe(false);
      expect(() => readPngHeader(missingPath)).toThrow(/missing\.png/);
    }
  });
});

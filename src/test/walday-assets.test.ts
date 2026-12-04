// @vitest-environment node

import { readFileSync } from 'node:fs';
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

describe('Walday gallery assets', () => {
  it('ships a readable PNG for every approved locale source', () => {
    const expected = ['home', 'tasks', 'commitments', 'settings'];

    for (const locale of ['en', 'es'] as const) {
      for (const name of expected) {
        const relative = `/projects/walday/${locale}/${name}.png`;
        const header = readPngHeader(join(root, 'public', relative));

        expect(header.width, relative).toBe(1425);
        expect(header.height, relative).toBeGreaterThan(0);
      }
    }

    const screenshotIds = productContent.walday.screenshots.map((item) =>
      item.id.replace('walday-shot-', ''),
    );

    expect(screenshotIds).toEqual(['home', 'tasks', 'commitments', 'settings']);
    expect(productContent.walday.gallerySequences).toEqual([]);
  });

  it('declares the measured locale dimensions for every screenshot', () => {
    for (const item of productContent.walday.screenshots) {
      const name = item.id.replace('walday-shot-', '');

      for (const locale of ['en', 'es'] as const) {
        const src = resolveScreenshotSrc(item, locale);

        if (src === null) {
          throw new Error(`Missing ${locale} source for ${item.id}`);
        }

        const declared = resolveScreenshotSize(item, locale);
        const actual = readPngHeader(join(root, 'public', src));

        expect(src, item.id).toBe(`/projects/walday/${locale}/${name}.png`);
        expect(declared.width, `${item.id} ${locale}`).toBe(actual.width);
        expect(declared.height, `${item.id} ${locale}`).toBe(actual.height);
        expect(declared.aspectRatio, `${item.id} ${locale}`).toBe(
          `${actual.width} / ${actual.height}`,
        );
      }
    }
  });

  it('fails closed when a locale source is missing', () => {
    for (const item of productContent.walday.screenshots) {
      const incomplete = {
        ...item,
        srcByLocale: { en: '/projects/walday/en/only.png' },
      };

      expect(resolveScreenshotSrc(incomplete, 'es')).toBeNull();
    }
  });
});

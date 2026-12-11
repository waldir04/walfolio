import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { readImageDimensions } from '@/shared/seo/model/imageDimensions';

const SHARE_IMAGES = [
  'home.jpg',
  'walday-en.jpg',
  'walday-es.jpg',
  'walplay-en.jpg',
  'walplay-es.jpg',
] as const;

const pngHeader = (width: number, height: number): Uint8Array => {
  const bytes = new Uint8Array(24);
  bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 0);
  bytes.set([0x49, 0x48, 0x44, 0x52], 12);
  new DataView(bytes.buffer).setUint32(16, width);
  new DataView(bytes.buffer).setUint32(20, height);
  return bytes;
};

describe('image dimension reader', () => {
  it.each(SHARE_IMAGES)('reads %s as a 1200x630 image', async (file) => {
    const bytes = new Uint8Array(await readFile(join(process.cwd(), 'public/og', file)));

    expect(readImageDimensions(bytes)).toEqual({ width: 1200, height: 630 });
  });

  it('parses JPEG start-of-frame and PNG IHDR headers', async () => {
    const jpeg = new Uint8Array(await readFile(join(process.cwd(), 'public/og/home.jpg')));

    expect(jpeg[0]).toBe(0xff);
    expect(jpeg[1]).toBe(0xd8);
    expect(readImageDimensions(jpeg)).toEqual({ width: 1200, height: 630 });
    expect(readImageDimensions(pngHeader(1200, 630))).toEqual({ width: 1200, height: 630 });
  });

  it('returns null for unsupported or truncated data', () => {
    expect(readImageDimensions(new Uint8Array([0, 1, 2, 3]))).toBeNull();
    expect(readImageDimensions(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toBeNull();
    expect(readImageDimensions(new Uint8Array([0xff, 0xd8, 0x00]))).toBeNull();
  });
});

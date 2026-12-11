import { describe, expect, it } from 'vitest';

import type { GalleryItemView, GalleryView } from '@/pages/product/model/pageView';

import lightboxSource from '../ui/ImageLightbox.tsx?raw';
import gallerySource from '../ui/ProductGallery.tsx?raw';

import {
  galleryComposition,
  galleryImages,
  gallerySecondaryLayout,
  galleryShape,
  hasNext,
  hasPrevious,
  nextIndex,
  positionLabel,
  previousIndex,
} from './gallery';

const item = (id: string): GalleryItemView => ({
  id,
  src: `/media/${id}.png`,
  alt: `Fixture ${id}`,
  caption: null,
  width: 1200,
  height: 800,
  aspectRatio: '3 / 2',
  loading: 'lazy',
  source: 'approved',
  previewMarker: null,
});

const primary = item('primary');
const secondary = [item('secondary-1'), item('secondary-2')];
const sequence = {
  id: 'sequence',
  label: 'Related screens',
  items: [secondary[1] as GalleryItemView, item('secondary-3')],
  carouselJustified: true,
};

describe('gallery shape helpers', () => {
  it('classifies empty, primary-only, grid, sequence, and combined views', () => {
    expect(galleryShape(null)).toBe('empty');
    expect(galleryShape({ primary: null, secondary: [], sequences: [], presentation: 'fit' })).toBe(
      'empty',
    );
    expect(galleryShape({ primary, secondary: [], sequences: [], presentation: 'fit' })).toBe(
      'primary-only',
    );
    expect(galleryShape({ primary, secondary, sequences: [], presentation: 'fit' })).toBe('grid');
    expect(
      galleryShape({ primary: null, secondary, sequences: [sequence], presentation: 'fit' }),
    ).toBe('sequence');
    expect(galleryShape({ primary, secondary, sequences: [sequence], presentation: 'fit' })).toBe(
      'grid-and-sequence',
    );
  });

  it('orders and de-duplicates lightbox images', () => {
    const view: GalleryView = { primary, secondary, sequences: [sequence], presentation: 'fit' };
    const ids = galleryImages(view).map((image) => image.id);

    expect(ids).toEqual(['primary', 'secondary-1', 'secondary-2', 'secondary-3']);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('orders primary followed by de-duplicated secondary when no sequence resolves', () => {
    const duplicate = item('secondary-1');
    const ids = galleryImages({
      primary,
      secondary: [secondary[0] as GalleryItemView, duplicate, secondary[1] as GalleryItemView],
      sequences: [],
      presentation: 'fit',
    }).map((image) => image.id);

    expect(ids).toEqual(['primary', 'secondary-1', 'secondary-2']);
  });

  it('classifies 0, 1, 2, 3, and 4+ images into the unified compositions', () => {
    const build = (count: number): GalleryView => ({
      primary: count === 0 ? null : primary,
      secondary: Array.from({ length: Math.max(count - 1, 0) }, (_value, index) =>
        item(`secondary-${index + 1}`),
      ),
      sequences: [],
      presentation: 'fit',
    });

    expect(galleryComposition(null)).toBe('empty');
    expect(galleryComposition(build(0))).toBe('empty');
    expect(galleryComposition(build(1))).toBe('primary-only');
    expect(galleryComposition(build(2))).toBe('adaptive');
    expect(galleryComposition(build(3))).toBe('adaptive');
    expect(galleryComposition(build(4))).toBe('asymmetric');
    expect(galleryComposition(build(6))).toBe('asymmetric');
  });

  it('uses masonry for four or more supporting screenshots and the grid below that', () => {
    const build = (count: number): GalleryView => ({
      primary,
      secondary: Array.from({ length: count }, (_value, index) => item(`secondary-${index + 1}`)),
      sequences: [],
      presentation: 'fit',
    });

    expect(gallerySecondaryLayout(null)).toBe('grid');
    expect(gallerySecondaryLayout(build(0))).toBe('grid');
    expect(gallerySecondaryLayout(build(3))).toBe('grid');
    expect(gallerySecondaryLayout(build(4))).toBe('masonry');
    expect(gallerySecondaryLayout(build(6))).toBe('masonry');
  });

  it('disables previous at the first image and next at the last image', () => {
    expect(hasPrevious(0)).toBe(false);
    expect(hasPrevious(1)).toBe(true);
    expect(hasNext(0, 3)).toBe(true);
    expect(hasNext(2, 3)).toBe(false);
  });

  it('respects reduced motion and preserves a failed-image frame', () => {
    expect(lightboxSource).toContain('motion-reduce:transition-none');
    expect(gallerySource).toContain('data-gallery-frame-preserved');
    expect(gallerySource).not.toContain('stock');
    expect(gallerySource).not.toContain('placeholder-image');
  });

  it('clamps instead of wrapping at the boundaries', () => {
    expect(previousIndex(0, 3)).toBe(0);
    expect(nextIndex(0, 3)).toBe(1);
    expect(nextIndex(2, 3)).toBe(2);
    expect(previousIndex(2, 3)).toBe(1);
    expect(nextIndex(0, 0)).toBe(0);
    expect(positionLabel('Screenshot', 1, 3)).toBe('Screenshot 2 / 3');
  });
});

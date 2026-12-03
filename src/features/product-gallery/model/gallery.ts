import type { GalleryItemView, GalleryView } from '@/pages/product/model/pageView';

export type GalleryShape = 'empty' | 'primary-only' | 'grid' | 'sequence' | 'grid-and-sequence';

/** Classifies the renderable gallery so composition differences stay data-driven. */
export const galleryShape = (view: GalleryView | null): GalleryShape => {
  if (view === null) {
    return 'empty';
  }

  const hasPrimary = view.primary !== null;
  const hasSecondary = view.secondary.length > 0;
  const hasSequence = view.sequences.length > 0;

  if (!hasPrimary && !hasSecondary) {
    return 'empty';
  }

  if (!hasPrimary) {
    return hasSequence ? 'sequence' : 'grid';
  }

  if (!hasSecondary && hasSequence) {
    return 'sequence';
  }

  if (!hasSecondary) {
    return 'primary-only';
  }

  return hasSequence ? 'grid-and-sequence' : 'grid';
};

/** Every image the lightbox can show, in presentation order, de-duplicated by id. */
export const galleryImages = (view: GalleryView | null): readonly GalleryItemView[] => {
  if (view === null) {
    return [];
  }

  const ordered = [
    ...(view.primary === null ? [] : [view.primary]),
    ...view.secondary,
    ...view.sequences.flatMap((sequence) => sequence.items),
  ];
  const seen = new Set<string>();

  return ordered.filter((image) => {
    if (seen.has(image.id)) {
      return false;
    }

    seen.add(image.id);
    return true;
  });
};

const clamp = (value: number, total: number): number => {
  if (total <= 0) {
    return 0;
  }

  return Math.min(Math.max(value, 0), total - 1);
};

/** First/last boundaries disable rather than wrap. */
export const nextIndex = (current: number, total: number): number => clamp(current + 1, total);

export const previousIndex = (current: number, total: number): number => clamp(current - 1, total);

export const hasPrevious = (current: number): boolean => current > 0;

export const hasNext = (current: number, total: number): boolean => current < total - 1;

/** Human-readable position for the visually hidden live region. */
export const positionLabel = (prefix: string, current: number, total: number): string =>
  `${prefix} ${current + 1} / ${total}`;

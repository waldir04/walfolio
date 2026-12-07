import { useMessages } from '@/shared/i18n/locale';

export type GalleryLabels = {
  readonly sequenceLabel: string;
  readonly previous: string;
  readonly next: string;
  readonly open: string;
  readonly close: string;
  readonly viewerLabel: string;
  readonly position: string;
  readonly enlarge: string;
  readonly returnToFit: string;
  readonly scrollRegion: string;
};

/** Structural gallery/lightbox labels from the active catalogue. */
export const useGalleryLabels = (): GalleryLabels => {
  const messages = useMessages();

  return {
    sequenceLabel: messages.product.gallerySequenceLabel,
    previous: messages.product.galleryPrevious,
    next: messages.product.galleryNext,
    open: messages.product.galleryOpenLabel,
    close: messages.product.galleryClose,
    viewerLabel: messages.product.galleryViewerLabel,
    position: messages.product.galleryPositionLabel,
    enlarge: messages.product.galleryEnlarge,
    returnToFit: messages.product.galleryReturnToFit,
    scrollRegion: messages.product.galleryScrollRegionLabel,
  };
};

export const imageOpenLabel = (open: string, alt: string): string => `${open}: ${alt}`;

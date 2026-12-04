import type { ReactElement, RefObject } from 'react';

import type { GalleryItemView } from '@/pages/product/model/pageView';

import { positionLabel } from '../model/gallery';

export type ImageLightboxLabels = {
  readonly viewerLabel: string;
  readonly close: string;
  readonly previous: string;
  readonly next: string;
  readonly position: string;
};

export type ImageLightboxProps = {
  readonly open: boolean;
  readonly dialogRef: RefObject<HTMLDialogElement | null>;
  readonly images: readonly GalleryItemView[];
  readonly index: number;
  readonly labels: ImageLightboxLabels;
  readonly onClose: () => void;
  readonly onDialogClose: () => void;
  readonly onPrevious: () => void;
  readonly onNext: () => void;
};

/**
 * Enlarged viewer using the native `<dialog>` platform pattern. It has a visible accessible name
 * and close control, previous/next controls, a visually hidden live region, Escape close, focus
 * containment, focus return to the opener, and reduced-motion-safe transitions.
 */
export const ImageLightbox = ({
  open,
  dialogRef,
  images,
  index,
  labels,
  onClose,
  onDialogClose,
  onPrevious,
  onNext,
}: ImageLightboxProps): ReactElement => {
  const image = images[index];
  const total = images.length;
  const canGoPrevious = index > 0;
  const canGoNext = index < total - 1;

  return (
    <dialog
      ref={dialogRef}
      aria-label={labels.viewerLabel}
      onClose={onDialogClose}
      data-image-lightbox="true"
      className="m-auto max-h-dvh w-full max-w-none rounded-card border-0 bg-(--surface-section-white) p-0 motion-reduce:transition-none"
    >
      {open && image !== undefined ? (
        <div className="flex max-h-dvh flex-col gap-(--space-4) p-(--space-4)">
          <div className="flex items-center justify-between gap-(--space-3)">
            <p className="font-heading text-h4 text-navy-800">{image.alt}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              className="inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center rounded-button border border-solid border-teal-primary px-(--space-3) text-navy-800"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            style={{ aspectRatio: image.aspectRatio }}
            data-gallery-image={image.id}
            className="h-auto max-h-dvh w-full rounded-media object-contain motion-reduce:transition-none"
            {...(image.srcSet === undefined ? {} : { srcSet: image.srcSet })}
            {...(image.sizes === undefined ? {} : { sizes: image.sizes })}
          />
          {image.caption === null ? null : (
            <p className="text-sm text-text-muted">{image.caption}</p>
          )}
          <div className="flex items-center justify-between gap-(--space-3)">
            <button
              type="button"
              onClick={onPrevious}
              disabled={!canGoPrevious}
              aria-label={labels.previous}
              className="inline-flex min-h-(--layout-target-min) items-center justify-center rounded-button border border-solid border-teal-primary px-(--space-4) font-nav text-navy-800 disabled:opacity-50"
            >
              {labels.previous}
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canGoNext}
              aria-label={labels.next}
              className="inline-flex min-h-(--layout-target-min) items-center justify-center rounded-button border border-solid border-teal-primary px-(--space-4) font-nav text-navy-800 disabled:opacity-50"
            >
              {labels.next}
            </button>
          </div>
          <p aria-live="polite" className="sr-only">
            {positionLabel(labels.position, index, total)}
          </p>
        </div>
      ) : null}
    </dialog>
  );
};

import type { KeyboardEvent, ReactElement, RefObject } from 'react';

import type { GalleryItemView } from '@/pages/product/model/pageView';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '@/shared/ui/icons';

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

const controlClassName =
  'inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center rounded-button border border-solid border-teal-primary text-navy-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary disabled:cursor-not-allowed disabled:opacity-50';

const navControlClassName =
  'absolute top-1/2 inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) -translate-y-1/2 items-center justify-center rounded-circle border border-solid border-border-subtle bg-white/95 text-navy-800 shadow-small focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary disabled:cursor-not-allowed disabled:opacity-50';

/**
 * Enlarged viewer using the native `<dialog>` platform pattern. Controls are icon-only but named,
 * the position is visible and announced, Left/Right Arrow navigate while open, boundaries disable
 * rather than wrap, and focus returns to the exact opener. Escape, focus containment, and the top
 * layer come from the native modal dialog; no manual trap or Escape handler is added.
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

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>): void => {
    if (!open) {
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();

      if (canGoPrevious) {
        onPrevious();
      }
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();

      if (canGoNext) {
        onNext();
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={labels.viewerLabel}
      onClose={onDialogClose}
      onKeyDown={handleKeyDown}
      data-image-lightbox="true"
      className="lightbox-dialog w-11/12 max-w-(--layout-container) rounded-card border-0 bg-(--surface-section-white) p-0 motion-reduce:transition-none"
    >
      {open && image !== undefined ? (
        <div className="lightbox-layout h-full min-h-0">
          <div className="flex shrink-0 items-start justify-between gap-(--space-4) p-(--space-4) pb-(--space-2)">
            <div className="flex min-w-0 flex-col gap-(--space-1)">
              <p className="font-heading text-h6 text-navy-800">{image.alt}</p>
              <p className="text-sm text-text-muted">
                {positionLabel(labels.position, index, total)}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              className={controlClassName}
            >
              <CloseIcon />
            </button>
          </div>
          <div className="lightbox-image-area relative min-h-0 px-(--space-4) py-(--space-2)">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              style={{ aspectRatio: image.aspectRatio }}
              data-gallery-image={image.id}
              className="block h-auto max-h-full w-auto max-w-full rounded-media object-contain motion-reduce:transition-none"
              {...(image.srcSet === undefined ? {} : { srcSet: image.srcSet })}
              {...(image.sizes === undefined ? {} : { sizes: image.sizes })}
            />
            <button
              type="button"
              onClick={onPrevious}
              disabled={!canGoPrevious}
              aria-label={labels.previous}
              className={`${navControlClassName} left-(--space-3)`}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!canGoNext}
              aria-label={labels.next}
              className={`${navControlClassName} right-(--space-3)`}
            >
              <ChevronRightIcon />
            </button>
          </div>
          {image.caption === null ? null : (
            <p className="shrink-0 px-(--space-4) pb-(--space-4) text-sm text-text-muted">
              {image.caption}
            </p>
          )}
          <p aria-live="polite" className="sr-only">
            {positionLabel(labels.position, index, total)}
          </p>
        </div>
      ) : null}
    </dialog>
  );
};

import { useState, type ReactElement } from 'react';

import type { GalleryItemView, GalleryView } from '@/pages/product/model/pageView';
import { RevealItem } from '@/features/section-motion';

import {
  galleryComposition,
  galleryImages,
  gallerySecondaryLayout,
  galleryShape,
} from '../model/gallery';
import { useImageDialog } from '../model/useImageDialog';

import { GallerySequence } from './GallerySequence';
import { ImageLightbox } from './ImageLightbox';
import { imageOpenLabel, useGalleryLabels } from './labels';

export type ProductGalleryProps = {
  readonly view: GalleryView;
};

const GalleryFigure = ({
  image,
  index,
  openLabel,
  onOpen,
  prominent,
}: {
  readonly image: GalleryItemView;
  readonly index: number;
  readonly openLabel: string;
  readonly onOpen: (index: number, opener: HTMLElement) => void;
  readonly prominent: boolean;
}): ReactElement => {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={prominent ? 'flex flex-col gap-(--space-2)' : 'flex flex-col gap-(--space-2)'}
      data-gallery-figure={image.id}
    >
      <button
        type="button"
        onClick={(event) => onOpen(index, event.currentTarget)}
        aria-label={imageOpenLabel(openLabel, image.alt)}
        className="block min-h-(--layout-target-min) w-full rounded-media focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary"
      >
        {failed ? (
          <span
            aria-hidden="true"
            data-gallery-frame-preserved={image.id}
            className="block w-full rounded-media border border-dashed border-magenta-accent bg-surface-card-alt"
            style={{ aspectRatio: image.aspectRatio }}
          />
        ) : (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={image.loading}
            onError={() => setFailed(true)}
            style={{ aspectRatio: image.aspectRatio }}
            data-gallery-image={image.id}
            className="h-auto w-full rounded-media object-cover"
            {...(image.loading === 'eager' ? { fetchPriority: 'high' as const } : {})}
            {...(image.srcSet === undefined ? {} : { srcSet: image.srcSet })}
            {...(image.sizes === undefined ? {} : { sizes: image.sizes })}
          />
        )}
      </button>
      {image.caption === null ? null : (
        <figcaption className="text-sm text-text-muted">{image.caption}</figcaption>
      )}
    </figure>
  );
};

/**
 * Primary product visual plus an independent secondary grid, followed by any approved labeled
 * sequence. There is no empty grid, and a failed image preserves its aspect-ratio frame without a
 * substitute visual. Primary and secondary figures are wrapped by presentation-only fade/translate
 * items inside their existing list items; the bitmap itself never animates.
 */
export const ProductGallery = ({ view }: ProductGalleryProps): ReactElement => {
  const labels = useGalleryLabels();
  const images = galleryImages(view);
  const dialog = useImageDialog(images.length);
  const shape = galleryShape(view);
  const composition = galleryComposition(view);
  const secondaryLayout = gallerySecondaryLayout(view);
  const primaryIndex = 0;
  const secondaryOffset = view.primary === null ? 0 : 1;
  const secondaryColumns =
    view.secondary.length >= 3
      ? 'sm:grid-cols-2 lg:grid-cols-3'
      : view.secondary.length === 2
        ? 'sm:grid-cols-2'
        : '';
  const secondaryListClassName =
    secondaryLayout === 'masonry'
      ? 'columns-1 gap-x-(--layout-grid-gap-md) sm:columns-2 lg:columns-3'
      : `grid gap-(--layout-grid-gap-md) ${secondaryColumns}`;
  const secondaryItemClassName =
    secondaryLayout === 'masonry' ? 'mb-(--layout-grid-gap-md) break-inside-avoid' : '';

  return (
    <div
      className="flex flex-col gap-(--space-7)"
      data-gallery-shape={shape}
      data-gallery-composition={composition}
    >
      {view.primary === null ? null : (
        <RevealItem index={primaryIndex} variant="fade-translate" hoverLift>
          <GalleryFigure
            image={view.primary}
            index={primaryIndex}
            openLabel={labels.open}
            onOpen={dialog.open}
            prominent
          />
        </RevealItem>
      )}
      {view.secondary.length === 0 ? null : (
        <ul className={secondaryListClassName} data-gallery-secondary-layout={secondaryLayout}>
          {view.secondary.map((image, offset) => (
            <li key={image.id} className={secondaryItemClassName}>
              <RevealItem index={secondaryOffset + offset} variant="fade-translate" hoverLift>
                <GalleryFigure
                  image={image}
                  index={secondaryOffset + offset}
                  openLabel={labels.open}
                  onOpen={dialog.open}
                  prominent={false}
                />
              </RevealItem>
            </li>
          ))}
        </ul>
      )}
      {view.sequences.map((sequence) => (
        <GallerySequence key={sequence.id} sequence={sequence} labels={labels} />
      ))}
      <ImageLightbox
        open={dialog.isOpen}
        dialogRef={dialog.dialogRef}
        images={images}
        index={dialog.index}
        labels={labels}
        presentation={view.presentation}
        onClose={() => dialog.close()}
        onDialogClose={dialog.onDialogClose}
        onPrevious={dialog.showPrevious}
        onNext={dialog.showNext}
      />
    </div>
  );
};

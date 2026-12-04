import { useState, type ReactElement } from 'react';

import type { GallerySequenceView } from '@/pages/product/model/pageView';

import { hasNext, hasPrevious, positionLabel } from '../model/gallery';
import { useImageDialog } from '../model/useImageDialog';

import { ImageLightbox } from './ImageLightbox';
import { imageOpenLabel, type GalleryLabels } from './labels';

export type GallerySequenceProps = {
  readonly sequence: GallerySequenceView;
  readonly labels: GalleryLabels;
};

/**
 * A labeled, keyboard-operable previous/next carousel for a genuinely related sequence. Controls
 * identify the sequence and expose the current position programmatically.
 */
export const GallerySequence = ({ sequence, labels }: GallerySequenceProps): ReactElement => {
  const [current, setCurrent] = useState(0);
  const dialog = useImageDialog(sequence.items.length);
  const total = sequence.items.length;
  const image = sequence.items[current];
  const headingId = `sequence-${sequence.id}`;

  return (
    <div role="group" aria-labelledby={headingId} className="flex flex-col gap-(--space-4)">
      <p id={headingId} className="font-heading text-h4 text-navy-800">
        {sequence.label}
      </p>
      {image === undefined ? null : (
        <figure className="flex flex-col gap-(--space-2)">
          <button
            type="button"
            onClick={(event) => dialog.open(current, event.currentTarget)}
            aria-label={imageOpenLabel(labels.open, image.alt)}
            className="block w-full rounded-media focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary"
          >
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading={image.loading}
              style={{ aspectRatio: image.aspectRatio }}
              data-gallery-image={image.id}
              className="h-auto w-full rounded-media object-cover"
              {...(image.srcSet === undefined ? {} : { srcSet: image.srcSet })}
              {...(image.sizes === undefined ? {} : { sizes: image.sizes })}
            />
          </button>
          {image.caption === null ? null : (
            <figcaption className="text-sm text-text-muted">{image.caption}</figcaption>
          )}
        </figure>
      )}
      <div className="flex items-center justify-between gap-(--space-3)">
        <button
          type="button"
          onClick={() => setCurrent((value) => Math.max(0, value - 1))}
          disabled={!hasPrevious(current)}
          aria-label={labels.previous}
          className="inline-flex min-h-(--layout-target-min) items-center justify-center rounded-button border border-solid border-teal-primary px-(--space-4) font-nav text-navy-800 disabled:opacity-50"
        >
          {labels.previous}
        </button>
        <span className="text-sm text-text-muted">
          {positionLabel(labels.position, current, total)}
        </span>
        <button
          type="button"
          onClick={() => setCurrent((value) => Math.min(total - 1, value + 1))}
          disabled={!hasNext(current, total)}
          aria-label={labels.next}
          className="inline-flex min-h-(--layout-target-min) items-center justify-center rounded-button border border-solid border-teal-primary px-(--space-4) font-nav text-navy-800 disabled:opacity-50"
        >
          {labels.next}
        </button>
      </div>
      <ImageLightbox
        open={dialog.isOpen}
        dialogRef={dialog.dialogRef}
        images={sequence.items}
        index={dialog.index}
        labels={labels}
        onClose={() => dialog.close()}
        onDialogClose={dialog.onDialogClose}
        onPrevious={dialog.showPrevious}
        onNext={dialog.showNext}
      />
    </div>
  );
};

import { useState, type ReactElement } from 'react';

import type { LifeSectionView } from '@/features/life-outside-code';
import { AssetSlot } from '@/shared/ui/AssetSlot';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type LifeOutsideCodeSectionProps = {
  readonly view: LifeSectionView;
};

/**
 * A compact, secondary personal band: one heading, one note, and at most one approved photograph.
 * No call to action, caption, motion, or navigation. A failed image keeps the media column and
 * exposes its alternative text instead of substituting any other image.
 */
export const LifeOutsideCodeSection = ({ view }: LifeOutsideCodeSectionProps): ReactElement => {
  const [imageFailed, setImageFailed] = useState(false);
  const { image } = view;

  const content = (
    <div className={image === null ? undefined : 'max-w-(--layout-faq-measure)'}>
      <SectionHeader headingId="life-heading" heading={view.heading} variant="split" />
      <p className="mt-(--space-4) text-lg text-text-muted">{view.body}</p>
    </div>
  );

  return (
    <SectionShell id="life" labelledBy="life-heading" surface="light" topBoundary="straight">
      <div
        className={
          image === null
            ? 'max-w-(--layout-faq-measure)'
            : 'grid items-center gap-(--layout-grid-gap-lg) desktop:grid-cols-2'
        }
      >
        {image === null ? null : imageFailed ? (
          <div
            style={{ aspectRatio: image.aspectRatio }}
            className="flex items-center justify-center rounded-media bg-surface-card-alt p-(--space-4) text-center text-sm text-text-muted"
          >
            <p>{image.alt}</p>
          </div>
        ) : (
          <AssetSlot asset={image} onError={() => setImageFailed(true)} />
        )}
        {content}
      </div>
    </SectionShell>
  );
};

import { useState, type ReactElement } from 'react';

import { RevealBoundary } from '@/features/home-section-reveal';
import type { LifeSectionView } from '@/features/life-outside-code';
import { splitParagraphs } from '@/shared/lib/paragraphs';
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
  const paragraphs = splitParagraphs(view.body);

  const content = (
    <div className={image === null ? undefined : 'max-w-(--layout-faq-measure)'}>
      <SectionHeader headingId="life-heading" heading={view.heading} variant="split" />
      <div className="mt-(--space-4) flex flex-col gap-(--space-3)">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-lg text-text-muted">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );

  return (
    <SectionShell id="life" labelledBy="life-heading" surface="light" topBoundary="straight">
      <RevealBoundary sectionId="life">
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
      </RevealBoundary>
    </SectionShell>
  );
};

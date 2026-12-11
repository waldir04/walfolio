import type { ReactElement } from 'react';

import { RevealGroup, RevealItem } from '@/features/section-motion';
import { AssetSlot, type AssetView } from '@/shared/ui/AssetSlot';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type AboutSectionProps = {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly photo: AssetView;
};

/**
 * About Me: photo-left/text-right at desktop with the four approved paragraphs as separate
 * paragraph elements, creating an intentional alternation with the Hero. The paired reveal
 * coordinates copy and photo; the photo fades/scales without vertical travel. Narrower widths
 * stack readably.
 */
export const AboutSection = ({ heading, paragraphs, photo }: AboutSectionProps): ReactElement => (
  <SectionShell id="about" labelledBy="about-heading" surface="white" topBoundary="diagonal">
    <RevealGroup sectionKey="about" recipe="pair">
      <div className="grid items-center gap-(--layout-grid-gap-lg) md:grid-cols-2">
        <RevealItem index={0} variant="fade-scale">
          <div className="relative">
            <AssetSlot asset={photo} />
            <div
              aria-hidden="true"
              data-decoration="about-circles"
              className="pointer-events-none absolute -bottom-(--space-4) -right-(--space-4) h-(--space-9) w-(--space-9) rounded-circle bg-surface-pale-teal"
            />
          </div>
        </RevealItem>
        <RevealItem index={1}>
          <div>
            <SectionHeader headingId="about-heading" heading={heading} variant="split" />
            {paragraphs.length === 0 ? null : (
              <div className="mt-(--space-4) flex flex-col gap-(--space-3)">
                {paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-lg text-text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>
        </RevealItem>
      </div>
    </RevealGroup>
  </SectionShell>
);

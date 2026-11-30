import type { ReactElement } from 'react';

import { AssetSlot, type AssetView } from '@/shared/ui/AssetSlot';
import { PendingContent } from '@/shared/ui/PendingContent';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type AboutSectionProps = {
  readonly heading: string;
  readonly body: string | null;
  readonly photo: AssetView;
};

/** About Me: media/content split with a first-person body slot; no stat cards. */
export const AboutSection = ({ heading, body, photo }: AboutSectionProps): ReactElement => (
  <SectionShell id="about" labelledBy="about-heading" surface="white" topBoundary="diagonal">
    <div className="grid items-center gap-(--layout-grid-gap-lg) md:grid-cols-2">
      <div className="relative">
        <AssetSlot asset={photo} />
        <div
          aria-hidden="true"
          data-decoration="about-circles"
          className="pointer-events-none absolute -bottom-(--space-4) -right-(--space-4) h-(--space-9) w-(--space-9) rounded-circle bg-surface-pale-teal"
        />
      </div>
      <div>
        <SectionHeader headingId="about-heading" heading={heading} variant="split" />
        <div className="mt-(--space-4)">
          {body ? (
            <p className="text-lg text-text-muted">{body}</p>
          ) : (
            <PendingContent id="about-copy" />
          )}
        </div>
      </div>
    </div>
  </SectionShell>
);

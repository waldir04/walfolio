import type { ReactElement } from 'react';

import { AssetSlot, type AssetView } from '@/shared/ui/AssetSlot';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type AboutSectionProps = {
  readonly heading: string;
  readonly body: string | null;
  readonly photo: AssetView;
};

/**
 * About Me: media/content split with a first-person body slot. Pending body copy is omitted rather
 * than marked in production; review mode supplies approved placeholder copy instead.
 */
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
        {body === null ? null : (
          <div className="mt-(--space-4)">
            <p className="text-lg text-text-muted">{body}</p>
          </div>
        )}
      </div>
    </div>
  </SectionShell>
);

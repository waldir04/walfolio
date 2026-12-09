import type { ReactElement } from 'react';

import { RevealBoundary } from '@/features/section-motion';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type ProductOverviewProps = {
  readonly heading: string;
  readonly body: string;
};

/** Overview region: an H2 and approved copy only. No invented supporting text. */
export const ProductOverview = ({ heading, body }: ProductOverviewProps): ReactElement => (
  <SectionShell id="overview" labelledBy="overview-heading" surface="white" topBoundary="diagonal">
    <RevealBoundary sectionKey="overview" recipe="section">
      <SectionHeader headingId="overview-heading" heading={heading} variant="split" />
      <p className="mt-(--space-5) max-w-(--layout-faq-measure) text-md text-navy-700">{body}</p>
    </RevealBoundary>
  </SectionShell>
);

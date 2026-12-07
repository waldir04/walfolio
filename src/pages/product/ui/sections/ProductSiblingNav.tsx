import type { ReactElement } from 'react';

import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type ProductSiblingNavProps = {
  readonly heading: string;
  /** Approved Explore Wal Ecosystem copy; rendered even without a sibling detail link. */
  readonly ecosystem: string | null;
  readonly link: LinkView | null;
};

/** Ecosystem region: approved copy plus an optional sibling link only when it is published. */
export const ProductSiblingNav = ({
  heading,
  ecosystem,
  link,
}: ProductSiblingNavProps): ReactElement => (
  <SectionShell id="sibling" labelledBy="sibling-heading" surface="light" topBoundary="straight">
    <SectionHeader headingId="sibling-heading" heading={heading} variant="split" />
    {ecosystem === null ? null : (
      <p className="mt-(--space-5) max-w-(--layout-faq-measure) text-md text-text-muted">
        {ecosystem}
      </p>
    )}
    {link === null ? null : (
      <div className="mt-(--space-5)">
        <ButtonLink {...link} variant="secondary" />
      </div>
    )}
  </SectionShell>
);

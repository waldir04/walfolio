import type { ReactElement } from 'react';

import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type ProductSiblingNavProps = {
  readonly heading: string;
  readonly link: LinkView;
};

/** Sibling navigation: rendered only when the other product is published. */
export const ProductSiblingNav = ({ heading, link }: ProductSiblingNavProps): ReactElement => (
  <SectionShell id="sibling" labelledBy="sibling-heading" surface="light" topBoundary="straight">
    <SectionHeader headingId="sibling-heading" heading={heading} variant="split" />
    <div className="mt-(--space-5)">
      <ButtonLink {...link} variant="secondary" />
    </div>
  </SectionShell>
);

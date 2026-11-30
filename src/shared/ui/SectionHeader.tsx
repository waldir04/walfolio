import type { ReactElement } from 'react';

import { cx } from '@/shared/lib/cx';

export type SectionHeaderVariant = 'split' | 'centered';

export type SectionHeaderProps = {
  readonly headingId: string;
  readonly heading: string;
  readonly eyebrow?: string | null;
  readonly supporting?: string | null;
  readonly variant: SectionHeaderVariant;
};

/** Eyebrow → H2 → supporting text. It never renders a sales call to action. */
export const SectionHeader = ({
  headingId,
  heading,
  eyebrow,
  supporting,
  variant,
}: SectionHeaderProps): ReactElement => (
  <div
    className={cx(
      variant === 'centered'
        ? 'mx-auto max-w-(--layout-faq-measure) text-center'
        : 'max-w-(--layout-faq-measure)',
    )}
  >
    {eyebrow ? (
      <p className="mb-(--space-3) text-sm font-nav tracking-wide text-navy-700 uppercase">
        {eyebrow}
      </p>
    ) : null}
    <h2 id={headingId} className="text-h2-mobile font-heading text-navy-800 md:text-h2">
      {heading}
    </h2>
    {supporting ? <p className="mt-(--space-4) text-lg text-text-muted">{supporting}</p> : null}
  </div>
);

import type { ReactElement, ReactNode } from 'react';

import { cx } from '@/shared/lib/cx';

import { AngledDivider } from './AngledDivider';
import { Container } from './Container';

export type SectionSurface = 'white' | 'light' | 'navy';
export type SectionBoundary = 'straight' | 'diagonal';

export type SectionShellProps = {
  readonly id: string;
  readonly labelledBy: string;
  readonly surface: SectionSurface;
  readonly topBoundary: SectionBoundary;
  readonly children: ReactNode;
  readonly className?: string;
};

const surfaceClasses: Record<SectionSurface, string> = {
  white: 'bg-(--surface-section-white) text-navy-700',
  light: 'bg-(--surface-section-light) text-navy-700',
  navy: 'bg-(--surface-dark) text-white',
};

const dividerFill: Record<SectionSurface, string> = {
  white: 'fill-(--surface-section-white)',
  light: 'fill-(--surface-section-light)',
  navy: 'fill-(--surface-dark)',
};

/**
 * A titled section landmark: stable `id` fragment target, `aria-labelledby` to its heading, the
 * band surface, and an optional decorative diagonal top boundary. No fixed height, no overflow
 * clipping.
 */
export const SectionShell = ({
  id,
  labelledBy,
  surface,
  topBoundary,
  children,
  className,
}: SectionShellProps): ReactElement => (
  <section
    id={id}
    aria-labelledby={labelledBy}
    className={cx('relative py-(--layout-section-padding-y)', surfaceClasses[surface], className)}
  >
    {topBoundary === 'diagonal' ? <AngledDivider fillClass={dividerFill[surface]} /> : null}
    <Container>{children}</Container>
  </section>
);

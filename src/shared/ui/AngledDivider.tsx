import type { ReactElement } from 'react';

import { cx } from '@/shared/lib/cx';

export type AngledDividerProps = {
  /** Surface fill expressed as a token class; geometry lives in the inline SVG asset. */
  readonly fillClass: string;
  readonly className?: string;
};

/**
 * Decorative diagonal section boundary. Geometry is contained in the SVG asset (no arbitrary CSS
 * polygon values) and it is hidden from assistive technology.
 */
export const AngledDivider = ({ fillClass, className }: AngledDividerProps): ReactElement => (
  <div aria-hidden="true" data-decoration="angled-divider" className={cx('w-full', className)}>
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      focusable="false"
      className={cx('block h-(--space-8) w-full', fillClass)}
    >
      <path d="M0 0 L1440 0 L0 60 Z" />
    </svg>
  </div>
);

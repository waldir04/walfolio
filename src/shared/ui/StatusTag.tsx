import type { ReactElement } from 'react';

import { cx } from '@/shared/lib/cx';

export type StatusTagProps = {
  readonly children: string;
  readonly className?: string;
};

/** Textual status tag; the wording, not color alone, carries the meaning. */
export const StatusTag = ({ children, className }: StatusTagProps): ReactElement => (
  <span
    className={cx(
      'inline-flex items-center rounded-pill bg-surface-tag px-(--space-3) py-(--space-1) text-sm font-nav text-navy-700',
      className,
    )}
  >
    {children}
  </span>
);

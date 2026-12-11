import type { ReactElement, ReactNode } from 'react';

import { cx } from '@/shared/lib/cx';

export type ContainerProps = {
  readonly children: ReactNode;
  readonly className?: string;
};

/** Centers content on the container token and applies the fluid gutter token. */
export const Container = ({ children, className }: ContainerProps): ReactElement => (
  <div className={cx('mx-auto w-full max-w-(--layout-container) px-(--layout-gutter)', className)}>
    {children}
  </div>
);

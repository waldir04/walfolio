import type { ReactElement } from 'react';

import { cx } from '@/shared/lib/cx';

import type { FlagProps } from './UnitedStatesFlag';

/** Civil Spain flag: red-yellow-red bands in a 1:2:1 ratio, no coat of arms. */
export const SpainFlag = ({ className }: FlagProps): ReactElement => (
  <svg
    viewBox="0 0 3 2"
    role="img"
    aria-hidden="true"
    focusable="false"
    preserveAspectRatio="xMidYMid meet"
    data-flag="es"
    data-variant="civil"
    className={cx('block h-full w-full', className)}
  >
    <rect width="3" height="2" fill="#aa151b" />
    <rect y="0.5" width="3" height="1" fill="#f1bf00" />
  </svg>
);

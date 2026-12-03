import type { ReactElement } from 'react';

import { cx } from '@/shared/lib/cx';

export type FlagProps = {
  readonly className?: string;
};

/** Unit-radius five-point star used for the 50-star union. */
const STAR_POINTS =
  '0,-1 0.2245,-0.309 0.9511,-0.309 0.3633,0.118 0.5878,0.809 0,0.382 -0.5878,0.809 -0.3633,0.118 -0.9511,-0.309 -0.2245,-0.309';

const CANTON_WIDTH = 76;
const CANTON_HEIGHT = (7 / 13) * 100;
const STAR_RADIUS = 2.6;

type Star = { readonly cx: number; readonly cy: number };

const stars: readonly Star[] = Array.from({ length: 9 }, (_, row) => {
  const columns = row % 2 === 0 ? 6 : 5;
  const offset = row % 2 === 0 ? 1 : 2;
  const cy = ((row + 1) * CANTON_HEIGHT) / 10;

  return Array.from({ length: columns }, (_, index) => ({
    cx: ((offset + index * 2) * CANTON_WIDTH) / 12,
    cy,
  }));
}).flat();

/** Official United States flag: 13 stripes and a 50-star union (9 alternating rows). */
export const UnitedStatesFlag = ({ className }: FlagProps): ReactElement => (
  <svg
    viewBox="0 0 190 100"
    role="img"
    aria-hidden="true"
    focusable="false"
    preserveAspectRatio="xMidYMid meet"
    data-flag="us"
    data-variant="national"
    className={cx('block h-full w-full', className)}
  >
    <rect width="190" height="100" fill="#ffffff" />
    {Array.from({ length: 7 }, (_, index) => (
      <rect
        key={`stripe-${index}`}
        y={(index * 2 * 100) / 13}
        width="190"
        height={100 / 13}
        fill="#b22234"
      />
    ))}
    <rect width={CANTON_WIDTH} height={CANTON_HEIGHT} fill="#3c3b6e" />
    {stars.map((star, index) => (
      <polygon
        key={`star-${index}`}
        points={STAR_POINTS}
        fill="#ffffff"
        transform={`translate(${star.cx} ${star.cy}) scale(${STAR_RADIUS})`}
      />
    ))}
  </svg>
);

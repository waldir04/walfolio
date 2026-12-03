import type { ReactElement } from 'react';

import { cx } from '@/shared/lib/cx';

export type MenuTriggerIconProps = {
  readonly open: boolean;
};

const opacityTransition =
  'transition-opacity duration-(--motion-duration-fast) ease-(--motion-easing-standard) motion-reduce:transition-none';

/**
 * Hamburger/X glyph drawn with inline SVG. The two glyphs cross-fade instead of transforming the
 * individual lines, so the X stays centered on every browser and the trigger's layout never changes.
 * The icon is decorative because the trigger carries the accessible name.
 */
export const MenuTriggerIcon = ({ open }: MenuTriggerIconProps): ReactElement => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <g
      data-menu-icon="hamburger"
      className={cx(opacityTransition, open ? 'opacity-0' : 'opacity-100')}
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </g>
    <g data-menu-icon="close" className={cx(opacityTransition, open ? 'opacity-100' : 'opacity-0')}>
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </g>
  </svg>
);

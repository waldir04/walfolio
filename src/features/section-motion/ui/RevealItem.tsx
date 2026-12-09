import { motion } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

import { groupDelaySeconds } from '../model/choreography';
import {
  MOTION_EASING_STANDARD,
  MOTION_REVEAL_DURATION_SECONDS,
  MOTION_REVEAL_OFFSET_PX,
  MOTION_REVEAL_SCALE_START,
} from '../model/motionConstants';
import type { RecipeVariant } from '../model/motionTypes';

import { HOVER_LIFT_CLASS } from './hoverLift';
import { useRevealInstant } from './revealTiming';

export type RevealItemProps = {
  /** Position in the parent group; clamped to the final delay batch by `choreography`. */
  readonly index?: number;
  readonly variant?: RecipeVariant;
  /** Element to render. Both choices add no semantics beyond their tag. */
  readonly as?: 'div' | 'li';
  readonly className?: string;
  /** Applies the pointer-only CSS hover lift and its `data-hover-lift` hook. */
  readonly hoverLift?: boolean;
  readonly children: ReactNode;
};

const buildVariants = (index: number, variant: RecipeVariant, instant: boolean) => {
  const delay = instant ? 0 : groupDelaySeconds(index);
  const duration = instant ? 0 : MOTION_REVEAL_DURATION_SECONDS;
  const transition = { duration, ease: MOTION_EASING_STANDARD, delay };

  if (variant === 'fade-scale') {
    return {
      hidden: { opacity: 0, scale: MOTION_REVEAL_SCALE_START, transition: { duration: 0 } },
      visible: { opacity: 1, scale: 1, transition },
    };
  }

  if (variant === 'fade-translate') {
    return {
      hidden: { opacity: 0, y: MOTION_REVEAL_OFFSET_PX, transition: { duration: 0 } },
      visible: { opacity: 1, y: 0, transition },
    };
  }

  return {
    hidden: {
      opacity: 0,
      y: MOTION_REVEAL_OFFSET_PX,
      scale: MOTION_REVEAL_SCALE_START,
      transition: { duration: 0 },
    },
    visible: { opacity: 1, y: 0, scale: 1, transition },
  };
};

/**
 * Presentation-only item that inherits the parent group's `hidden`/`visible` variants.
 * It adds no heading, landmark, list item, focusable element, or layout property, and its index is
 * clamped to the final delay group so extra items never extend the stagger spread.
 */
export const RevealItem = ({
  index = 0,
  variant = 'entrance',
  as = 'div',
  className,
  hoverLift = false,
  children,
}: RevealItemProps): ReactElement => {
  const instant = useRevealInstant();
  const classes = [hoverLift ? HOVER_LIFT_CLASS : null, className]
    .filter((value) => value !== null && value !== undefined && value !== '')
    .join(' ');
  const shared = {
    'data-motion-item': 'true',
    'data-motion-item-variant': variant,
    'data-motion-item-index': index,
    ...(hoverLift ? { 'data-hover-lift': 'true' } : {}),
    ...(classes === '' ? {} : { className: classes }),
    variants: buildVariants(index, variant, instant),
  };

  return as === 'li' ? (
    <motion.li {...shared}>{children}</motion.li>
  ) : (
    <motion.div {...shared}>{children}</motion.div>
  );
};

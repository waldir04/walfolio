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

import { useRevealInstant } from './revealTiming';

export type RevealItemProps = {
  /** Position in the parent group; clamped to the final delay batch by `choreography`. */
  readonly index?: number;
  readonly variant?: RecipeVariant;
  readonly children: ReactNode;
};

const buildVariants = (index: number, variant: RecipeVariant, instant: boolean) => {
  const delay = instant ? 0 : groupDelaySeconds(index);
  const duration = instant ? 0 : MOTION_REVEAL_DURATION_SECONDS;
  const visible = {
    opacity: 1,
    scale: 1,
    transition: { duration, ease: MOTION_EASING_STANDARD, delay },
  };

  if (variant === 'fade-scale') {
    return {
      hidden: { opacity: 0, scale: MOTION_REVEAL_SCALE_START, transition: { duration: 0 } },
      visible,
    };
  }

  return {
    hidden: {
      opacity: 0,
      y: MOTION_REVEAL_OFFSET_PX,
      scale: MOTION_REVEAL_SCALE_START,
      transition: { duration: 0 },
    },
    visible: { ...visible, y: 0 },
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
  children,
}: RevealItemProps): ReactElement => {
  const instant = useRevealInstant();

  return (
    <motion.div data-motion-item="true" variants={buildVariants(index, variant, instant)}>
      {children}
    </motion.div>
  );
};

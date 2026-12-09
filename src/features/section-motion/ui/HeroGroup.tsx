import { motion } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

import {
  MOTION_EASING_STANDARD,
  MOTION_REVEAL_DURATION_SECONDS,
  MOTION_REVEAL_OFFSET_PX,
  MOTION_REVEAL_SCALE_START,
} from '../model/motionConstants';

import { useRevealInstant } from './revealTiming';

export type HeroGroupVariant = 'fade-translate' | 'fade-scale';

export type HeroGroupProps = {
  /** Visual order within the hero; at most 0-3. */
  readonly index: number;
  /** Optional stable group name for the `data-hero-group` attribute. */
  readonly name?: string;
  readonly variant?: HeroGroupVariant;
  readonly children: ReactNode;
};

const buildVariants = (variant: HeroGroupVariant, instant: boolean) => {
  const duration = instant ? 0 : MOTION_REVEAL_DURATION_SECONDS;
  const transition = { duration, ease: MOTION_EASING_STANDARD };

  if (variant === 'fade-scale') {
    return {
      hidden: { opacity: 0, scale: MOTION_REVEAL_SCALE_START, transition: { duration: 0 } },
      visible: { opacity: 1, scale: 1, transition },
    };
  }

  return {
    hidden: { opacity: 0, y: MOTION_REVEAL_OFFSET_PX, transition: { duration: 0 } },
    visible: { opacity: 1, y: 0, transition },
  };
};

/**
 * One presentation-only group in the mount-time hero sequence. The group inherits the sequence's
 * `hidden`/`visible` labels and stagger; `fade-scale` never translates. No observer, heading,
 * landmark, or layout property is added.
 */
export const HeroGroup = ({
  index,
  name,
  variant = 'fade-translate',
  children,
}: HeroGroupProps): ReactElement => {
  const instant = useRevealInstant();

  return (
    <motion.div
      data-hero-group={name ?? 'true'}
      data-hero-group-index={index}
      data-hero-group-variant={variant}
      variants={buildVariants(variant, instant)}
    >
      {children}
    </motion.div>
  );
};

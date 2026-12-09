import { motion } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

import { MOTION_EASING_STANDARD, MOTION_REVEAL_OFFSET_PX } from '../model/motionConstants';
import type { RevealSectionKey } from '../model/motionTypes';

import { useSectionReveal } from './useSectionReveal';

export type RevealBoundaryRecipe = 'section' | 'pair' | 'stagger';

export type RevealBoundaryProps = {
  readonly sectionKey: RevealSectionKey;
  readonly recipe: RevealBoundaryRecipe;
  readonly instant?: boolean;
  readonly children: ReactNode;
};

/**
 * Wraps one eligible section's content in a single opacity/transform boundary.
 *
 * The server and first client render are always visible. A client-only layout effect arms only
 * below-fold, non-destination sections, so prerendered HTML and no-JavaScript documents never
 * hide content. The first real intersection reveals the section once; hash destinations, sections
 * already in view, history restores, and reduced-motion users never arm.
 */
export const RevealBoundary = ({
  sectionKey,
  recipe,
  instant = false,
  children,
}: RevealBoundaryProps): ReactElement => {
  const { ref, hidden, state, duration, scale } = useSectionReveal({ sectionKey, instant });

  return (
    <motion.div
      ref={ref}
      data-motion="true"
      data-motion-section={sectionKey}
      data-motion-recipe={recipe}
      data-motion-state={state}
      initial={false}
      animate={{
        opacity: hidden ? 0 : 1,
        y: hidden ? MOTION_REVEAL_OFFSET_PX : 0,
        scale,
      }}
      transition={{ duration, ease: MOTION_EASING_STANDARD }}
    >
      {children}
    </motion.div>
  );
};

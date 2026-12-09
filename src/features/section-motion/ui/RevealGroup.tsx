import { motion } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

import { MOTION_EASING_STANDARD } from '../model/motionConstants';
import type { RevealSectionKey } from '../model/motionTypes';

import type { RevealBoundaryRecipe } from './RevealBoundary';
import { RevealInstantContext } from './revealTiming';
import { useSectionReveal } from './useSectionReveal';

export type RevealGroupProps = {
  readonly sectionKey: RevealSectionKey;
  readonly recipe: RevealBoundaryRecipe;
  readonly hoverLift?: boolean;
  readonly children: ReactNode;
};

/**
 * One section boundary with a single visibility trigger. The Motion variant container exposes the
 * `hidden`/`visible` labels that `RevealItem` children follow; `choreography` clamps each item's
 * delay so the parent orchestration never exceeds four batches or 200 ms.
 */
export const RevealGroup = ({ sectionKey, recipe, children }: RevealGroupProps): ReactElement => {
  const { ref, hidden, instant, state, duration } = useSectionReveal({ sectionKey });

  const variants = {
    hidden: { opacity: 0, transition: { duration: 0 } },
    visible: {
      opacity: 1,
      transition: { duration, ease: MOTION_EASING_STANDARD },
    },
  };

  return (
    <motion.div
      ref={ref}
      data-motion="true"
      data-motion-section={sectionKey}
      data-motion-recipe={recipe}
      data-motion-state={state}
      initial={false}
      animate={hidden ? 'hidden' : 'visible'}
      variants={variants}
    >
      <RevealInstantContext.Provider value={instant || hidden}>
        {children}
      </RevealInstantContext.Provider>
    </motion.div>
  );
};

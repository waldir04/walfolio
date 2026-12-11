import { motion } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

import { MOTION_EASING_STANDARD, MOTION_REVEAL_OFFSET_PX } from '../model/motionConstants';
import type { RevealSectionKey } from '../model/motionTypes';

import { RevealInstantContext } from './revealTiming';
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
 *
 * With `recipe="stagger"` the boundary additionally nests one presentation-only variant container
 * so `RevealItem` children follow the same boundary state. That container has no `data-motion`
 * attribute, observer, state, or layout property; the outer boundary keeps the 015 entrance values
 * and remains the only visibility boundary for the section.
 */
export const RevealBoundary = ({
  sectionKey,
  recipe,
  instant: instantProp = false,
  children,
}: RevealBoundaryProps): ReactElement => {
  const { ref, hidden, instant, state, duration, scale } = useSectionReveal({
    sectionKey,
    instant: instantProp,
  });

  const content =
    recipe === 'stagger' ? (
      <motion.div
        initial={false}
        animate={hidden ? 'hidden' : 'visible'}
        variants={{ hidden: {}, visible: {} }}
      >
        <RevealInstantContext.Provider value={instant || hidden}>
          {children}
        </RevealInstantContext.Provider>
      </motion.div>
    ) : (
      children
    );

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
      {content}
    </motion.div>
  );
};

import { motion } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

import { useHeroPlayback } from '../model/heroPlayback';
import { MOTION_STAGGER_STEP_MS } from '../model/motionConstants';

import { RevealInstantContext } from './revealTiming';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: MOTION_STAGGER_STEP_MS / 1000, delayChildren: 0 } },
};

const instantContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0, delayChildren: 0 } },
};

export type HeroSequenceProps = {
  readonly children: ReactNode;
};

/**
 * The product hero's mount-time sequence. It owns zero visibility observers, renders the first
 * frame (server and no-JavaScript) visible, and plays once on a fresh top-of-page load. Group
 * content is layout-agnostic so the page keeps its own markup.
 */
export const HeroSequence = ({ children }: HeroSequenceProps): ReactElement => {
  const { phase, state, instant } = useHeroPlayback();

  return (
    <motion.div
      data-motion="true"
      data-motion-section="top"
      data-motion-recipe="hero"
      data-motion-state={state}
      initial={false}
      animate={phase === 'hidden' ? 'hidden' : 'visible'}
      variants={instant ? instantContainerVariants : containerVariants}
    >
      <RevealInstantContext.Provider value={instant}>{children}</RevealInstantContext.Provider>
    </motion.div>
  );
};

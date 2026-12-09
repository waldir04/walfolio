import { motion } from 'motion/react';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

import {
  MOTION_EASING_STANDARD,
  MOTION_REVEAL_DURATION_SECONDS,
  MOTION_REVEAL_OFFSET_PX,
  MOTION_REVEAL_SCALE_START,
  MOTION_STAGGER_STEP_MS,
} from '../model/motionConstants';
import type { RevealState } from '../model/motionTypes';

import { useSectionMotion } from './SectionMotionProvider';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const groupVariants = {
  hidden: {
    opacity: 0,
    y: MOTION_REVEAL_OFFSET_PX,
    scale: MOTION_REVEAL_SCALE_START,
    transition: { duration: 0 },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: MOTION_REVEAL_DURATION_SECONDS, ease: MOTION_EASING_STANDARD },
  },
};

/** The portrait fades and scales only; it never translates vertically (FR-024). */
const portraitVariants = {
  hidden: { opacity: 0, scale: MOTION_REVEAL_SCALE_START, transition: { duration: 0 } },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: MOTION_REVEAL_DURATION_SECONDS, ease: MOTION_EASING_STANDARD },
  },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: MOTION_STAGGER_STEP_MS / 1000, delayChildren: 0 } },
};

const instantGroupVariants = {
  hidden: groupVariants.hidden,
  visible: { ...groupVariants.visible, transition: { duration: 0 } },
};

const instantPortraitVariants = {
  hidden: portraitVariants.hidden,
  visible: { ...portraitVariants.visible, transition: { duration: 0 } },
};

const instantContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0, delayChildren: 0 } },
};

export type HeroRevealProps = {
  readonly heading: ReactNode;
  readonly body?: ReactNode;
  readonly actions: ReactNode;
  readonly portrait: ReactNode;
};

/**
 * The single mount-time exception to the scroll-revealed contract.
 *
 * The first render is always visible, so server output and no-JavaScript documents never hide the
 * Hero. A client-only layout effect arms the sequence only on a fresh top-of-page load — no section
 * hash, no reduced motion, no history restore, and no prior play — then plays once and never
 * re-arms on locale changes, rerenders, or hydration retries.
 */
export const HeroReveal = ({ heading, body, actions, portrait }: HeroRevealProps): ReactElement => {
  const { activeHash, prefersReducedMotion, historyRestore, enabled } = useSectionMotion();
  const playedRef = useRef(false);
  const [phase, setPhase] = useState<'visible' | 'hidden'>('visible');

  useIsomorphicLayoutEffect(() => {
    if (!enabled || playedRef.current) {
      return;
    }

    if (prefersReducedMotion || historyRestore || activeHash !== '') {
      playedRef.current = true;
      return;
    }

    playedRef.current = true;
    setPhase('hidden');
  }, [activeHash, enabled, historyRestore, prefersReducedMotion]);

  useEffect(() => {
    if (phase === 'hidden') {
      setPhase('visible');
    }
  }, [phase]);

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('visible');
    }
  }, [prefersReducedMotion]);

  const state: RevealState = !enabled ? 'idle' : phase === 'hidden' ? 'revealing' : 'visible';
  const groups = prefersReducedMotion ? instantGroupVariants : groupVariants;
  const portraitGroups = prefersReducedMotion ? instantPortraitVariants : portraitVariants;
  const container = prefersReducedMotion ? instantContainerVariants : containerVariants;

  return (
    <motion.div
      data-motion="true"
      data-motion-section="top"
      data-motion-recipe="hero"
      data-motion-state={state}
      initial={false}
      animate={phase === 'hidden' ? 'hidden' : 'visible'}
      variants={container}
    >
      <div className="grid items-center gap-(--layout-grid-gap-lg) md:grid-cols-2">
        <div>
          <motion.div data-hero-group="heading" variants={groups}>
            {heading}
          </motion.div>
          {body === null || body === undefined ? null : (
            <motion.div data-hero-group="body" variants={groups}>
              {body}
            </motion.div>
          )}
          <motion.div data-hero-group="actions" variants={groups}>
            {actions}
          </motion.div>
        </div>
        <motion.div data-hero-group="portrait" variants={portraitGroups}>
          {portrait}
        </motion.div>
      </div>
    </motion.div>
  );
};

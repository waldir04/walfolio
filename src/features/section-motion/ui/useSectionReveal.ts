import { useInView } from 'motion/react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

import {
  MOTION_REVEAL_DURATION_SECONDS,
  MOTION_REVEAL_SCALE_START,
  MOTION_REVEAL_THRESHOLD,
} from '../model/motionConstants';
import { revealAmount } from '../model/revealAmount';
import { decideReveal } from '../model/revealDecision';
import type { RevealSectionKey, RevealState } from '../model/motionTypes';

import { useSectionMotion } from './SectionMotionProvider';

/** Runs before paint in the browser and safely skips on the server. */
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export type UseSectionRevealOptions = {
  readonly sectionKey: RevealSectionKey;
  /** Forces the final visible state immediately (used by tests and conditional rendering). */
  readonly instant?: boolean;
};

export type UseSectionRevealResult = {
  readonly ref: RefObject<HTMLDivElement | null>;
  readonly enabled: boolean;
  readonly hidden: boolean;
  readonly instant: boolean;
  readonly state: RevealState;
  readonly duration: number;
  /** The hidden starting scale, or 1 when the boundary is not armed. */
  readonly scale: number;
};

/**
 * Shared once-only reveal controller for scroll-revealed section boundaries.
 *
 * The server and first client render are always visible. A client-only layout effect arms only
 * below-fold, non-destination, non-restored sections. The first real intersection reveals the
 * section once and releases the observation; hash destinations, reduced motion, and history
 * restores jump straight to the final visible state.
 */
export const useSectionReveal = ({
  sectionKey,
  instant: instantProp = false,
}: UseSectionRevealOptions): UseSectionRevealResult => {
  const ref = useRef<HTMLDivElement>(null);
  const { activeHash, prefersReducedMotion, historyRestore, enabled } = useSectionMotion();
  const [amount, setAmount] = useState<number>(MOTION_REVEAL_THRESHOLD);
  const inView = useInView(ref, { once: true, amount });
  const completedRef = useRef(false);
  const [armed, setArmed] = useState(false);
  const [instant, setInstant] = useState(instantProp);

  const complete = useCallback((): void => {
    completedRef.current = true;
    setArmed(false);
    setInstant(true);
  }, []);

  useEffect(() => {
    if (instantProp) {
      complete();
    }
  }, [complete, instantProp]);

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;

    if (!enabled || element === null) {
      setArmed(false);
      return;
    }

    if (completedRef.current) {
      setArmed(false);
      return;
    }

    if (prefersReducedMotion || historyRestore) {
      complete();
      return;
    }

    if (activeHash === `#${sectionKey}`) {
      complete();
      return;
    }

    const hash = typeof window === 'undefined' ? '' : window.location.hash;
    const targetId = hash.length > 1 ? hash.slice(1) : '';
    const target = targetId === '' ? null : document.getElementById(targetId);
    const rect = element.getBoundingClientRect();
    const targetTop = target === null ? 0 : target.getBoundingClientRect().top;

    setAmount(
      typeof window === 'undefined'
        ? MOTION_REVEAL_THRESHOLD
        : revealAmount(rect.height, window.innerHeight),
    );

    const decision = decideReveal({
      trigger: 'scroll',
      sectionKey,
      hash,
      prefersReducedMotion,
      historyRestore,
      alreadyRevealed: completedRef.current,
      geometry: {
        top: rect.top,
        height: rect.height,
        targetTop,
        viewportHeight: typeof window === 'undefined' ? 0 : window.innerHeight,
      },
    });

    setArmed(decision === 'armed');
  }, [activeHash, complete, enabled, historyRestore, prefersReducedMotion, sectionKey]);

  useEffect(() => {
    if (enabled && inView) {
      completedRef.current = true;
      setArmed(false);
    }
  }, [enabled, inView]);

  useEffect(() => {
    if (enabled && activeHash === `#${sectionKey}`) {
      complete();
    }
  }, [activeHash, complete, enabled, sectionKey]);

  useEffect(() => {
    if (enabled && prefersReducedMotion) {
      complete();
    }
  }, [complete, enabled, prefersReducedMotion]);

  const visible = !enabled || instant || prefersReducedMotion || historyRestore || inView;
  const hidden = enabled && armed && !visible;
  const state: RevealState = !enabled ? 'idle' : hidden ? 'armed' : 'visible';
  const duration = hidden || instant ? 0 : MOTION_REVEAL_DURATION_SECONDS;

  return {
    ref,
    enabled,
    hidden,
    instant,
    state,
    duration,
    scale: hidden ? MOTION_REVEAL_SCALE_START : 1,
  };
};

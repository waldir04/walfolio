import { motion, useInView } from 'motion/react';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

import {
  REVEAL_DURATION_SECONDS,
  REVEAL_EASING,
  REVEAL_OFFSET_PX,
  REVEAL_THRESHOLD,
} from '../model/revealConstants';
import { decideReveal } from '../model/revealDecision';
import type { RevealSectionId, RevealState } from '../model/revealTypes';

import { useRevealSystem } from './RevealSystem';

/** Runs before paint in the browser and safely skips on the server. */
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export type RevealBoundaryProps = {
  readonly sectionId: RevealSectionId;
  readonly children: ReactNode;
};

/**
 * Wraps one eligible Home section's content in a single opacity/transform boundary.
 *
 * The server and first client render are always visible. A client-only layout effect arms only
 * below-fold, non-destination sections, so prerendered HTML and no-JavaScript documents never
 * hide content. The first real intersection reveals the section once; hash destinations, sections
 * already in view, and reduced-motion users never arm.
 */
export const RevealBoundary = ({ sectionId, children }: RevealBoundaryProps): ReactElement => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: REVEAL_THRESHOLD });
  const { activeHash, prefersReducedMotion, enabled } = useRevealSystem();
  const [armed, setArmed] = useState(false);
  const [instant, setInstant] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;

    if (!enabled || element === null) {
      setArmed(false);
      return;
    }

    const hash = typeof window === 'undefined' ? '' : window.location.hash;
    const targetId = hash.length > 1 ? hash.slice(1) : '';
    const target = targetId === '' ? null : document.getElementById(targetId);
    const rect = element.getBoundingClientRect();
    const targetTop = target === null ? 0 : target.getBoundingClientRect().top;

    const decision = decideReveal({
      sectionId,
      hash,
      prefersReducedMotion,
      geometry: {
        top: rect.top,
        height: rect.height,
        targetTop,
        viewportHeight: typeof window === 'undefined' ? 0 : window.innerHeight,
      },
    });

    setArmed(decision === 'armed');
  }, [enabled, sectionId, prefersReducedMotion]);

  useEffect(() => {
    if (enabled && activeHash === `#${sectionId}`) {
      setArmed(false);
      setInstant(true);
    }
  }, [activeHash, enabled, sectionId]);

  useEffect(() => {
    if (enabled && prefersReducedMotion) {
      setArmed(false);
      setInstant(true);
    }
  }, [enabled, prefersReducedMotion]);

  const hidden = enabled && armed && !inView && !instant && !prefersReducedMotion;
  const duration = hidden || instant || prefersReducedMotion ? 0 : REVEAL_DURATION_SECONDS;
  const state: RevealState = !enabled
    ? 'idle'
    : prefersReducedMotion
      ? 'visible'
      : hidden
        ? 'armed'
        : instant || inView
          ? 'visible'
          : 'idle';

  const boundaryProps = {
    'data-reveal': 'true',
    'data-reveal-section': sectionId,
    'data-reveal-state': state,
  } as const;

  return (
    <motion.div
      ref={ref}
      {...boundaryProps}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? REVEAL_OFFSET_PX : 0 }}
      transition={{ duration, ease: REVEAL_EASING }}
    >
      {children}
    </motion.div>
  );
};

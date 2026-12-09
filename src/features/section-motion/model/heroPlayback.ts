import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { useSectionMotion } from '../ui/SectionMotionProvider';

import type { RevealState } from './motionTypes';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export type HeroPlaybackPhase = 'visible' | 'hidden';

export type UseHeroPlaybackResult = {
  readonly enabled: boolean;
  readonly phase: HeroPlaybackPhase;
  readonly state: RevealState;
  /** True when reduced motion requires the final state immediately. */
  readonly instant: boolean;
};

/**
 * The single mount-time playback decision shared by the Home and product heroes.
 *
 * The server and first render are always visible. A client-only layout effect plays the sequence
 * once on a fresh top-of-page load — no section hash, no reduced motion, no history restore, and no
 * prior play. Suppression and rerenders never re-arm; a late reduced-motion preference completes
 * the pending state immediately.
 */
export const useHeroPlayback = (): UseHeroPlaybackResult => {
  const { activeHash, prefersReducedMotion, historyRestore, enabled } = useSectionMotion();
  const playedRef = useRef(false);
  const [phase, setPhase] = useState<HeroPlaybackPhase>('visible');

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

  return { enabled, phase, state, instant: prefersReducedMotion };
};

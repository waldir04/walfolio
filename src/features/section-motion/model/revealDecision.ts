import type { RevealDecision, RevealDecisionInput } from './motionTypes';

/**
 * Decides how one section boundary starts.
 *
 * Evaluation order, first match wins:
 * 1. Reduced motion never arms.
 * 2. An already-revealed section stays visible (once-only, no replay).
 * 3. A section matching the active hash is a navigation destination and never arms.
 * 4. A restored history visit never arms.
 * 5. A mount trigger arms only the Hero (`top`); every other mount use is excluded.
 * 6. A section that intersects the viewport after the destination scroll is visible immediately.
 * 7. Every other section arms.
 *
 * The function is total and side-effect free so it can be unit-tested without a DOM.
 */
export const decideReveal = (input: RevealDecisionInput): RevealDecision => {
  if (input.prefersReducedMotion) {
    return 'visible';
  }

  if (input.alreadyRevealed) {
    return 'visible';
  }

  if (input.hash === `#${input.sectionKey}`) {
    return 'visible';
  }

  if (input.historyRestore) {
    return 'visible';
  }

  if (input.trigger === 'mount') {
    return input.sectionKey === 'top' ? 'armed' : 'excluded';
  }

  const adjustedTop = input.geometry.top - input.geometry.targetTop;
  const adjustedBottom = adjustedTop + input.geometry.height;

  if (adjustedTop < input.geometry.viewportHeight && adjustedBottom > 0) {
    return 'visible';
  }

  return 'armed';
};

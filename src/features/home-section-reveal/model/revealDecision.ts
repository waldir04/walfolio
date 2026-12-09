import type { RevealDecision, RevealDecisionInput } from './revealTypes';

/**
 * Decides whether a section starts hidden below the fold.
 *
 * Evaluation order, first match wins:
 * 1. Reduced motion never arms.
 * 2. A section matching the active hash is a navigation destination and never arms.
 * 3. A section that intersects the viewport after the destination scroll is visible immediately.
 * 4. Every other section arms.
 *
 * The function is total and side-effect free so it can be unit-tested without a DOM.
 */
export const decideReveal = (input: RevealDecisionInput): RevealDecision => {
  if (input.prefersReducedMotion) {
    return 'idle';
  }

  if (input.hash === `#${input.sectionId}`) {
    return 'idle';
  }

  const adjustedTop = input.geometry.top - input.geometry.targetTop;
  const adjustedBottom = adjustedTop + input.geometry.height;

  if (adjustedTop < input.geometry.viewportHeight && adjustedBottom > 0) {
    return 'idle';
  }

  return 'armed';
};

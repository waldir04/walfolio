import { MOTION_REVEAL_THRESHOLD } from './motionConstants';

/**
 * Resolves the intersection ratio that arms one section boundary.
 *
 * The approved reveal threshold is 20 % visibility, but IntersectionObserver ratios are a
 * fraction of the observed element. For a section taller than the viewport the element ratio can
 * never reach 20 % (the mobile Walplay gallery is several viewports tall), so the boundary would
 * arm and never reveal. When the section is taller than the viewport, the ratio is capped at the
 * coverage equal to 20 % of the viewport instead, which preserves the approved intent. Shorter
 * sections keep the exact `MOTION_REVEAL_THRESHOLD` ratio.
 */
export const revealAmount = (sectionHeight: number, viewportHeight: number): number => {
  if (!Number.isFinite(sectionHeight) || !Number.isFinite(viewportHeight)) {
    return MOTION_REVEAL_THRESHOLD;
  }

  if (sectionHeight <= 0 || viewportHeight <= 0) {
    return MOTION_REVEAL_THRESHOLD;
  }

  const viewportCoverage = (MOTION_REVEAL_THRESHOLD * viewportHeight) / sectionHeight;

  return Math.min(MOTION_REVEAL_THRESHOLD, viewportCoverage);
};

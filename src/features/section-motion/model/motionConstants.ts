/**
 * Owner-approved motion tokens mirrored from `design-system.md` §9 and `tokens.css`.
 * Every motion value in the feature comes from here; no arbitrary value is allowed (FR-021).
 */

/** Entrance duration in seconds (500 ms). */
export const MOTION_REVEAL_DURATION_SECONDS = 0.5;

/** Entrance vertical offset in pixels (24 px). */
export const MOTION_REVEAL_OFFSET_PX = 24;

/** Viewport visibility ratio that triggers the single reveal observer (0.2, ratio only). */
export const MOTION_REVEAL_THRESHOLD = 0.2;

/** Starting scale for the subtle entrance scale (0.98 → 1). */
export const MOTION_REVEAL_SCALE_START = 0.98;

/** Delay step between stagger groups in milliseconds (50 ms). */
export const MOTION_STAGGER_STEP_MS = 50;

/** Maximum number of staggered items before every extra item joins the final batch (4). */
export const MOTION_STAGGER_MAX_ITEMS = 4;

/** Maximum total stagger spread in milliseconds (200 ms). */
export const MOTION_STAGGER_MAX_SPREAD_MS = 200;

/** Pointer-only hover lift in pixels (4 px). */
export const MOTION_HOVER_LIFT_PX = 4;

/** Reused standard easing: cubic-bezier(0.2, 0, 0, 1). */
export const MOTION_EASING_STANDARD: [number, number, number, number] = [0.2, 0, 0, 1];

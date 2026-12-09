/**
 * Pointer-only hover-lift contract consumed by the CSS rule in `global.css`.
 * No JS pointer detection and no Motion hover state: the media query in CSS decides capability, and
 * hover/focus is never the only way to perceive information (FR-020, SC-019).
 */
export const HOVER_LIFT_CLASS = 'motion-hover-lift';

/** Spreadable class/attribute contract for a hover-lift target. */
export const hoverLift = {
  className: HOVER_LIFT_CLASS,
  'data-hover-lift': 'true',
} as const;

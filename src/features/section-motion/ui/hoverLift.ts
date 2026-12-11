/**
 * Pointer-only hover contracts consumed by the CSS rules in `global.css`.
 * No JS pointer detection and no Motion hover state: the media query in CSS decides capability, and
 * hover/focus is never the only way to perceive information (FR-020, SC-019).
 */
export const HOVER_LIFT_CLASS = 'motion-hover-lift';

/** Spreadable class/attribute contract for a hover-lift target. */
export const hoverLift = {
  className: HOVER_LIFT_CLASS,
  'data-hover-lift': 'true',
} as const;

/**
 * Group lift contract: the group stays fixed (for example an `<li>` and its left rule) while the
 * inner target translates. This keeps structural accents stable.
 */
export const HOVER_GROUP_LIFT_CLASS = 'motion-hover-lift-group';
export const HOVER_GROUP_LIFT_TARGET_CLASS = 'motion-hover-lift-target';

/** Spreadable class/attribute contract for a group-lift container. */
export const hoverLiftGroup = {
  className: HOVER_GROUP_LIFT_CLASS,
  'data-hover-lift-group': 'true',
} as const;

/** Pointer-only shadow emphasis with no translation, used where geometry must not move. */
export const HOVER_SHADOW_CLASS = 'motion-hover-shadow';

/** Spreadable class/attribute contract for a shadow-emphasis target. */
export const hoverShadow = {
  className: HOVER_SHADOW_CLASS,
  'data-hover-shadow': 'true',
} as const;

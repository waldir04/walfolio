import {
  MOTION_STAGGER_MAX_SPREAD_MS,
  MOTION_STAGGER_STEP_MS,
  MOTION_STAGGER_MAX_ITEMS,
} from './motionConstants';

/**
 * Maps an item index to its delay group. Indices at or beyond the final group (four items) clamp to
 * that group, so every extra item joins the final batch and the total spread never exceeds the
 * approved maximum (FR-016, FR-017).
 */
export const groupIndex = (index: number): number =>
  Math.min(Math.max(Math.trunc(index), 0), MOTION_STAGGER_MAX_ITEMS - 1);

/** Delay in milliseconds for one item index. */
export const groupDelay = (index: number): number =>
  Math.min(groupIndex(index) * MOTION_STAGGER_STEP_MS, MOTION_STAGGER_MAX_SPREAD_MS);

/** Delay in seconds for one item index, for Motion's transition values. */
export const groupDelaySeconds = (index: number): number => groupDelay(index) / 1000;

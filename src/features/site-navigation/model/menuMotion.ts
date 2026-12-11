import {
  MOTION_EASING_STANDARD,
  MOTION_REVEAL_DURATION_SECONDS,
  MOTION_REVEAL_OFFSET_PX,
  MOTION_REVEAL_SCALE_START,
  MOTION_STAGGER_MAX_SPREAD_MS,
  MOTION_STAGGER_STEP_MS,
  groupDelay,
} from '@/features/section-motion';

/** Observable lifecycle of the full-screen menu. */
export type MenuPhase = 'closed' | 'opening' | 'open' | 'closing';

/** Why the menu is closing; applied exactly once when the exit completes. */
export type CloseIntent =
  | { readonly kind: 'trigger' }
  | { readonly kind: 'destination'; readonly href: string }
  | { readonly kind: 'desktop' }
  | { readonly kind: 'none' };

/** Animatable layers of the menu. */
export type MenuLayer = 'backdrop' | 'panel' | 'destination' | 'contact';

/**
 * Maximum time any approved entrance layer can take: reveal duration plus the panel step plus the
 * maximum stagger spread. Derived from the shared motion tokens, never a new visual value.
 */
export const MENU_COMPLETION_BUDGET_MS =
  Math.round(MOTION_REVEAL_DURATION_SECONDS * 1000) +
  MOTION_STAGGER_STEP_MS +
  MOTION_STAGGER_MAX_SPREAD_MS;

/** Entrance delay in milliseconds for one layer; destinations clamp extra items to the last group. */
export const menuEntranceDelayMs = (layer: MenuLayer, index = 0): number => {
  switch (layer) {
    case 'backdrop':
      return 0;
    case 'panel':
      return MOTION_STAGGER_STEP_MS;
    case 'destination':
      return MOTION_STAGGER_STEP_MS + groupDelay(index);
    case 'contact':
      return MOTION_STAGGER_STEP_MS + MOTION_STAGGER_MAX_SPREAD_MS;
  }
};

/** Exit delay in milliseconds; the sequence is the reverse of the entrance order. */
export const menuExitDelayMs = (layer: MenuLayer, index = 0): number => {
  switch (layer) {
    case 'backdrop':
      return MOTION_STAGGER_MAX_SPREAD_MS;
    case 'panel':
      return MOTION_STAGGER_STEP_MS;
    case 'destination':
      return MOTION_STAGGER_MAX_SPREAD_MS - groupDelay(index);
    case 'contact':
      return 0;
  }
};

const hiddenTransform = (layer: MenuLayer): Record<string, number> => {
  if (layer === 'backdrop') {
    return {};
  }

  const translate = { y: MOTION_REVEAL_OFFSET_PX };

  return layer === 'panel' ? { ...translate, scale: MOTION_REVEAL_SCALE_START } : translate;
};

const visibleTransform = (layer: MenuLayer): Record<string, number> => {
  if (layer === 'backdrop') {
    return {};
  }

  return layer === 'panel' ? { y: 0, scale: 1 } : { y: 0 };
};

export type MenuLayerVariantOptions = {
  readonly reducedMotion?: boolean;
  /** Position among destinations; ignored for other layers. */
  readonly index?: number;
};

type MenuVariantTarget = {
  opacity: number;
  y?: number;
  scale?: number;
  transition: {
    duration: number;
    delay?: number;
    ease?: [number, number, number, number];
  };
};

export type MenuLayerVariants = {
  hidden: MenuVariantTarget;
  visible: MenuVariantTarget;
  exit: MenuVariantTarget;
};

/**
 * Builds `hidden`/`visible`/`exit` variants for one layer. Only opacity and transform are animated.
 * Reduced motion zeroes every duration and delay so the browser applies the end state immediately.
 */
export const buildMenuLayerVariants = (
  layer: MenuLayer,
  { reducedMotion = false, index = 0 }: MenuLayerVariantOptions = {},
): MenuLayerVariants => {
  const duration = reducedMotion ? 0 : MOTION_REVEAL_DURATION_SECONDS;
  const entranceDelay = reducedMotion ? 0 : menuEntranceDelayMs(layer, index) / 1000;
  const exitDelay = reducedMotion ? 0 : menuExitDelayMs(layer, index) / 1000;

  return {
    hidden: {
      opacity: 0,
      ...hiddenTransform(layer),
      transition: { duration: 0 },
    },
    visible: {
      opacity: 1,
      ...visibleTransform(layer),
      transition: { duration, delay: entranceDelay, ease: MOTION_EASING_STANDARD },
    },
    exit: {
      opacity: 0,
      ...hiddenTransform(layer),
      transition: { duration, delay: exitDelay, ease: MOTION_EASING_STANDARD },
    },
  };
};

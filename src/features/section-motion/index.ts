export {
  MOTION_EASING_STANDARD,
  MOTION_HOVER_LIFT_PX,
  MOTION_REVEAL_DURATION_SECONDS,
  MOTION_REVEAL_OFFSET_PX,
  MOTION_REVEAL_SCALE_START,
  MOTION_REVEAL_THRESHOLD,
  MOTION_STAGGER_MAX_ITEMS,
  MOTION_STAGGER_MAX_SPREAD_MS,
  MOTION_STAGGER_STEP_MS,
} from './model/motionConstants';
export { motion } from 'motion/react';
export { groupDelay, groupDelaySeconds, groupIndex } from './model/choreography';
export { productHeroGroupIndices } from './model/heroGroups';
export type { ProductHeroIndices, ProductHeroPresence } from './model/heroGroups';
export { decideReveal } from './model/revealDecision';
export type {
  HomeSectionId,
  MotionEffectKind,
  ProductSectionId,
  RecipeKind,
  RecipeVariant,
  RevealDecision,
  RevealDecisionInput,
  RevealGeometry,
  RevealSectionKey,
  RevealState,
  RevealTrigger,
} from './model/motionTypes';
export { useHistoryRestore } from './model/useHistoryRestore';
export { usePrefersReducedMotion } from './model/usePrefersReducedMotion';
export {
  SectionMotionProvider,
  useSectionMotion,
  type SectionMotionProviderProps,
} from './ui/SectionMotionProvider';
export {
  RevealBoundary,
  type RevealBoundaryProps,
  type RevealBoundaryRecipe,
} from './ui/RevealBoundary';
export { RevealGroup, type RevealGroupProps } from './ui/RevealGroup';
export { RevealItem, type RevealItemProps } from './ui/RevealItem';
export { HeroReveal, type HeroRevealProps } from './ui/HeroReveal';
export { HeroSequence, type HeroSequenceProps } from './ui/HeroSequence';
export { HeroGroup, type HeroGroupProps, type HeroGroupVariant } from './ui/HeroGroup';
export {
  HOVER_GROUP_LIFT_CLASS,
  HOVER_GROUP_LIFT_TARGET_CLASS,
  HOVER_LIFT_CLASS,
  HOVER_SHADOW_CLASS,
  hoverLift,
  hoverLiftGroup,
  hoverShadow,
} from './ui/hoverLift';

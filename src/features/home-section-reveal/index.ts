export {
  REVEAL_DURATION_SECONDS,
  REVEAL_EASING,
  REVEAL_OFFSET_PX,
  REVEAL_SECTION_IDS,
  REVEAL_THRESHOLD,
} from './model/revealConstants';
export { decideReveal } from './model/revealDecision';
export type {
  RevealDecision,
  RevealDecisionInput,
  RevealGeometry,
  RevealSectionId,
  RevealState,
} from './model/revealTypes';
export { RevealBoundary, type RevealBoundaryProps } from './ui/RevealBoundary';
export { RevealSystem, type RevealSystemProps } from './ui/RevealSystem';

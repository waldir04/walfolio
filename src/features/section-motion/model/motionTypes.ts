/** The closed motion-effect vocabulary (FR-013). `crossfade` is allowed but unused. */
export type MotionEffectKind = 'entrance' | 'scale' | 'crossfade' | 'hover-lift';

/** Whether the reveal is driven by a viewport intersection or a client mount decision. */
export type RevealTrigger = 'scroll' | 'mount';

/** Eligible Home content sections. */
export type HomeSectionId =
  'skills' | 'about' | 'experience' | 'ecosystem' | 'video' | 'life' | 'contact';

/** Eligible product content sections. */
export type ProductSectionId =
  'overview' | 'gallery' | 'features' | 'technical' | 'process' | 'links' | 'sibling';

/** Every key that may appear on a motion boundary, including the Hero (`top`). */
export type RevealSectionKey = HomeSectionId | ProductSectionId | 'top';

/** The observable reveal state exposed through `data-motion-state`. */
export type RevealState = 'idle' | 'armed' | 'revealing' | 'visible' | 'excluded';

/** The pure policy result for one boundary. */
export type RevealDecision = 'visible' | 'armed' | 'excluded';

/** The client-measured geometry used to decide whether a section may arm. */
export type RevealGeometry = {
  readonly top: number;
  readonly height: number;
  readonly targetTop: number;
  readonly viewportHeight: number;
};

/** Inputs to the pure reveal decision. */
export type RevealDecisionInput = {
  readonly trigger: RevealTrigger;
  readonly sectionKey: RevealSectionKey;
  readonly hash: string;
  readonly prefersReducedMotion: boolean;
  readonly historyRestore: boolean;
  readonly alreadyRevealed: boolean;
  readonly geometry: RevealGeometry;
};

/** The section-level choreography recipe kinds. */
export type RecipeKind = 'section' | 'pair' | 'stagger' | 'hero';

/** The item variant applied by a reveal item. */
export type RecipeVariant = 'entrance' | 'fade-scale' | 'fade-translate';

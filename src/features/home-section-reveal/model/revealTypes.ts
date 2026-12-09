/** The eligible Home sections that may render a reveal boundary. */
export type RevealSectionId =
  'skills' | 'about' | 'experience' | 'ecosystem' | 'video' | 'life' | 'contact';

/** The observable reveal state exposed through `data-reveal-state`. */
export type RevealState = 'idle' | 'armed' | 'visible';

/** The client-measured geometry used to decide whether a section may arm. */
export type RevealGeometry = {
  readonly top: number;
  readonly height: number;
  readonly targetTop: number;
  readonly viewportHeight: number;
};

/** Inputs to the pure reveal decision. */
export type RevealDecisionInput = {
  readonly sectionId: RevealSectionId;
  readonly hash: string;
  readonly prefersReducedMotion: boolean;
  readonly geometry: RevealGeometry;
};

/** Whether the section starts hidden (`armed`) or visible (`idle`). */
export type RevealDecision = 'idle' | 'armed';

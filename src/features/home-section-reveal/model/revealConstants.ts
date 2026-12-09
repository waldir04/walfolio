import type { RevealSectionId } from './revealTypes';

/** Owner-approved duration for the reveal entrance, in seconds (500 ms). */
export const REVEAL_DURATION_SECONDS = 0.5;

/** Owner-approved vertical offset for the hidden starting position, in pixels. */
export const REVEAL_OFFSET_PX = 24;

/** Owner-approved viewport visibility ratio that triggers the reveal. */
export const REVEAL_THRESHOLD = 0.2;

/** The reused standard easing: cubic-bezier(0.2, 0, 0, 1). */
export const REVEAL_EASING: [number, number, number, number] = [0.2, 0, 0, 1];

/** Every eligible section id, always-rendered sections first. */
export const REVEAL_SECTION_IDS: readonly RevealSectionId[] = [
  'skills',
  'about',
  'experience',
  'ecosystem',
  'video',
  'life',
  'contact',
];

/**
 * Content record and resolved view for the Life Outside Code section.
 *
 * D-019 supersedes the D-007 copy and facts with the approved v1 three-paragraph copy, the Spanish
 * heading `Mi vida fuera del código`, the September 19, 2026 adoption date, the three-month age at
 * adoption, and the personal photograph. The record owns approval state; it never duplicates copy.
 */
import type { AssetView } from '@/shared/ui/AssetSlot';

export type LifeContentStatus = 'approved' | 'pending' | 'withdrawn';

export type LifeContentRecord = {
  readonly id: 'life-content';
  readonly status: LifeContentStatus;
  readonly approvalReference: string | null;
  readonly headingKey: 'life.heading';
  readonly bodyKey: 'life.body';
  readonly approvedFacts: readonly string[];
};

export type LifeImageStatus = 'absent' | 'approved' | 'pending' | 'withdrawn';

export type LifeImageRecord = {
  readonly id: 'life-zelda-photo';
  readonly status: LifeImageStatus;
  readonly src: string | null;
  readonly altKey: string | null;
  readonly width: number | null;
  readonly height: number | null;
  readonly aspectRatio: string;
  readonly rights: string | null;
  readonly thirdPartyConsent: 'not-applicable' | 'recorded' | 'missing';
  readonly approvalReference: string | null;
};

export type LifeSectionView = {
  readonly heading: string;
  readonly body: string;
  readonly image: AssetView | null;
};

export type LifeOmissionReason =
  | 'content-pending'
  | 'content-withdrawn'
  | 'approval-reference-missing'
  | 'copy-key-missing'
  | 'copy-blank';

export type LifeSectionAvailability =
  | { readonly status: 'omitted'; readonly reason: LifeOmissionReason }
  | { readonly status: 'published'; readonly view: LifeSectionView };

/** Production record: D-019 approves the section copy and facts (superseding D-007). */
export const approvedLifeContent: LifeContentRecord = {
  id: 'life-content',
  status: 'approved',
  approvalReference: 'D-019',
  headingKey: 'life.heading',
  bodyKey: 'life.body',
  approvedFacts: ['September 19, 2026', 'Three months old at adoption'],
};

/** Production image record: the approved owner-provided photograph at its canonical path. */
export const approvedLifeImage: LifeImageRecord = {
  id: 'life-zelda-photo',
  status: 'approved',
  src: '/images/home/life-outside-code.jpeg',
  altKey: 'life.imageAlt',
  width: 2316,
  height: 3088,
  aspectRatio: '3 / 4',
  rights: 'Owner-provided personal photograph; all rights reserved.',
  thirdPartyConsent: 'not-applicable',
  approvalReference: 'D-019',
};

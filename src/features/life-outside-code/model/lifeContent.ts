/**
 * Content record and resolved view for the Life Outside Code section.
 *
 * D-007 approves the inclusion, the English and Spanish copy in the i18n catalogue, and only the
 * two recorded personal facts. The record owns approval state; it never duplicates copy. The
 * optional photograph is an independent record that stays `absent` until a real file is approved.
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

/** Production record: D-007 approves the section and its bilingual copy. */
export const approvedLifeContent: LifeContentRecord = {
  id: 'life-content',
  status: 'approved',
  approvalReference: 'D-007',
  headingKey: 'life.heading',
  bodyKey: 'life.body',
  approvedFacts: ['September 19 (no year)', 'Three months old at adoption'],
};

/**
 * Production image record: no photograph is selected, so the section ships text-only and no
 * pending slot, alt key, or media request exists in the release build.
 */
export const absentLifeImage: LifeImageRecord = {
  id: 'life-zelda-photo',
  status: 'absent',
  src: null,
  altKey: null,
  width: null,
  height: null,
  aspectRatio: '4 / 3',
  rights: null,
  thirdPartyConsent: 'not-applicable',
  approvalReference: null,
};

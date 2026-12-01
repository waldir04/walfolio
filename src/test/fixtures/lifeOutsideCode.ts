/**
 * FIXTURE DATA ONLY — never imported by a production module and never published.
 *
 * These records exercise the approved, pending, and withdrawn content paths and the optional-image
 * paths. They are structurally typed so they compose with the feature slice without importing it;
 * the image source is a fake site-root path with no file under `public/`.
 */
import { resolveMessages } from '@/shared/i18n/es';
import type { Messages } from '@/shared/i18n/messages';
import type { AssetView } from '@/shared/ui/AssetSlot';

type FixtureContentStatus = 'approved' | 'pending' | 'withdrawn';

export type FixtureLifeContentRecord = {
  readonly id: 'life-content';
  readonly status: FixtureContentStatus;
  readonly approvalReference: string | null;
  readonly headingKey: 'life.heading';
  readonly bodyKey: 'life.body';
  readonly approvedFacts: readonly string[];
};

export type FixtureLifeImageRecord = {
  readonly id: 'life-zelda-photo';
  readonly status: 'absent' | 'approved' | 'pending' | 'withdrawn';
  readonly src: string | null;
  readonly altKey: string | null;
  readonly width: number | null;
  readonly height: number | null;
  readonly aspectRatio: string;
  readonly rights: string | null;
  readonly thirdPartyConsent: 'not-applicable' | 'recorded' | 'missing';
  readonly approvalReference: string | null;
};

export type FixtureLifeSectionView = {
  readonly heading: string;
  readonly body: string;
  readonly image: AssetView | null;
};

const approvedFacts = ['September 19 (no year)', 'Three months old at adoption'] as const;

export const approvedLifeContent: FixtureLifeContentRecord = {
  id: 'life-content',
  status: 'approved',
  approvalReference: 'D-007',
  headingKey: 'life.heading',
  bodyKey: 'life.body',
  approvedFacts,
};

export const pendingLifeContent: FixtureLifeContentRecord = {
  ...approvedLifeContent,
  status: 'pending',
  approvalReference: null,
};

export const withdrawnLifeContent: FixtureLifeContentRecord = {
  ...approvedLifeContent,
  status: 'withdrawn',
  approvalReference: null,
};

export const absentLifeImage: FixtureLifeImageRecord = {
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

export const approvedLifeImage: FixtureLifeImageRecord = {
  id: 'life-zelda-photo',
  status: 'approved',
  src: '/media/life/fixture-zelda.webp',
  altKey: 'life.imageAlt',
  width: 1200,
  height: 900,
  aspectRatio: '4 / 3',
  rights: 'owner-supplied; all rights reserved',
  thirdPartyConsent: 'not-applicable',
  approvalReference: 'fixture-only',
};

export const fixtureImageAlt = 'Zelda resting indoors on a soft surface.';

const englishMessages = resolveMessages('en');
const englishWithImageAlt = {
  ...englishMessages,
  life: { ...englishMessages.life, imageAlt: fixtureImageAlt },
} as Messages & { readonly life: Messages['life'] & { readonly imageAlt: string } };

export const fixtureLifeMessagesWithImageAlt = englishWithImageAlt;

export const fixtureLifeSectionView: FixtureLifeSectionView = {
  heading: englishMessages.life.heading,
  body: englishMessages.life.body,
  image: null,
};

export const fixtureLifeSpanishSectionView: FixtureLifeSectionView = {
  heading: resolveMessages('es').life.heading,
  body: resolveMessages('es').life.body,
  image: null,
};

export const fixtureLifeImageSectionView: FixtureLifeSectionView = {
  heading: englishMessages.life.heading,
  body: englishMessages.life.body,
  image: {
    id: approvedLifeImage.id,
    role: 'meaningful',
    source: 'approved',
    src: approvedLifeImage.src,
    alt: englishWithImageAlt.life.imageAlt,
    aspectRatio: approvedLifeImage.aspectRatio,
    context: 'life',
  },
};

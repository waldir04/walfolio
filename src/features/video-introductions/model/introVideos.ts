import type { Locale, TranslationKey } from '@/shared/i18n/messages';

/**
 * Asset record for the bilingual video introductions.
 *
 * D-003 reserves captions and transcripts for a later owner-approved enhancement; both stay `null`
 * here. D-004 places the section between Wal Ecosystem and Contact. D-005 governs the Proposed
 * layout. D-006 records the rights position: the recordings and posters are owner-produced with all
 * rights reserved. ADR 0003 fixes one MP4 (H.264/AAC) per language with no fallback source.
 *
 * Approval is a discriminated record, not file presence: an `approved` entry requires a non-empty
 * approval reference. The production record stays `pending` until the owner delivers the videos,
 * posters, and approved copy, so the section is omitted rather than filled with invented content.
 */

export type PendingApproval = {
  readonly status: 'pending';
  readonly approvalReference: null;
  readonly notes: string;
};

export type ApprovedApproval = {
  readonly status: 'approved';
  readonly approvalReference: string;
  readonly notes: string | null;
};

export type Approval = PendingApproval | ApprovedApproval;

/** True only for an approved record with a non-empty approval reference. */
export const isVideoApproved = (approval: Approval): approval is ApprovedApproval =>
  approval.status === 'approved' &&
  typeof approval.approvalReference === 'string' &&
  approval.approvalReference.trim() !== '';

export type PosterAsset = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly hasLocalizedText: boolean;
  readonly approval: Approval;
};

export type CaptionTrack = {
  readonly src: string;
  readonly language: Locale;
  readonly completeness: 'complete';
  readonly approval: Approval;
};

export type Transcript = {
  readonly content: string;
  readonly format: 'plain-text' | 'html';
  readonly approval: Approval;
};

export type IntroVideoAsset = {
  readonly language: Locale;
  readonly labelKey: TranslationKey;
  readonly videoSrc: string | null;
  readonly videoFormat: 'video/mp4';
  readonly poster: PosterAsset | null;
  readonly rights: string;
  readonly captionTrack: CaptionTrack | null;
  readonly transcript: Transcript | null;
  readonly durationSeconds: number | null;
  readonly approval: Approval;
};

export type IntroVideoRecord = Readonly<Record<Locale, IntroVideoAsset>>;

/** D-006 rights position for owner-produced recordings. */
export const INTRO_VIDEO_RIGHTS = 'owner-produced; all rights reserved';

const pendingApproval = (notes: string): PendingApproval => ({
  status: 'pending',
  approvalReference: null,
  notes,
});

export const pendingIntroVideos: IntroVideoRecord = {
  en: {
    language: 'en',
    labelKey: 'common.languages.en',
    videoSrc: null,
    videoFormat: 'video/mp4',
    poster: null,
    rights: INTRO_VIDEO_RIGHTS,
    captionTrack: null,
    transcript: null,
    durationSeconds: null,
    approval: pendingApproval(
      'D-003–D-006/ADR 0003: English introduction pending owner delivery and approval.',
    ),
  },
  es: {
    language: 'es',
    labelKey: 'common.languages.es',
    videoSrc: null,
    videoFormat: 'video/mp4',
    poster: null,
    rights: INTRO_VIDEO_RIGHTS,
    captionTrack: null,
    transcript: null,
    durationSeconds: null,
    approval: pendingApproval(
      'D-003–D-006/ADR 0003: Spanish introduction pending owner delivery and approval.',
    ),
  },
};

/**
 * Adds the build base path exactly once. Records store site-root-relative paths; the helper is
 * applied at render/resolve time so a future subpath deployment does not break first-party media.
 */
export const toPublicAssetSrc = (path: string): string => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const base = import.meta.env.BASE_URL;

  if (base === '' || base === '/') {
    return normalizedPath;
  }

  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;

  if (normalizedPath === normalizedBase || normalizedPath.startsWith(`${normalizedBase}/`)) {
    return normalizedPath;
  }

  return `${normalizedBase}${normalizedPath}`;
};

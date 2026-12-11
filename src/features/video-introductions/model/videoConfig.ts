import type { Locale } from '@/shared/i18n/messages';

import type { Approval, IntroVideoAsset } from './introVideos';
import { pendingIntroVideos } from './introVideos';

/**
 * Owner-owned video enablement configuration.
 *
 * Availability is explicit here: one general flag, independent English/Spanish flags, and one
 * approved asset record per language. It is never inferred from a URL or file presence. The
 * production record stays pending until the owner delivers and approves the recordings, posters,
 * and copy, so the section is omitted rather than filled with invented media.
 */

export type LanguageVideoState = {
  readonly enabled: boolean;
  readonly asset: IntroVideoAsset | null;
};

export type VideoConfiguration = {
  readonly enabled: boolean;
  readonly languages: Readonly<Record<Locale, LanguageVideoState>>;
  readonly approval: Approval;
};

const pendingApproval = (notes: string): Approval => ({
  status: 'pending',
  approvalReference: null,
  notes,
});

export const videoConfiguration: VideoConfiguration = {
  enabled: true,
  languages: {
    en: { enabled: true, asset: pendingIntroVideos.en },
    es: { enabled: true, asset: pendingIntroVideos.es },
  },
  approval: pendingApproval(
    'D-003–D-006/ADR 0003: video enablement and language assets pending owner approval.',
  ),
};

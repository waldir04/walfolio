import {
  getUrlPair,
  pathForLocale,
  type PendingPageMetadata,
  type UrlPairId,
} from '@/shared/config/site';
import type { Locale } from '@/shared/i18n/messages';

/**
 * Preview metadata is deliberately pending and noindex: it is not an approved page record and
 * never reaches the production build.
 */
export const previewMetadata: PendingPageMetadata = {
  titleKey: 'meta.title',
  descriptionKey: null,
  share: null,
  status: 'pending',
  approvalReference: null,
  path: '/preview.html',
  robots: 'noindex',
};

/** Per-document preview metadata: pending, preview-labelled, and always `noindex`. */
export const previewMetadataFor = (pairId: UrlPairId, locale: Locale): PendingPageMetadata => ({
  titleKey: 'meta.title',
  descriptionKey: null,
  share: null,
  status: 'pending',
  approvalReference: null,
  path: pathForLocale(getUrlPair(pairId), locale),
  robots: 'noindex',
});

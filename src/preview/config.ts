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
  pairId: 'previewHome',
  titleKey: 'meta.title',
  descriptionKey: null,
  share: null,
  status: 'pending',
  approvalReference: null,
  path: '/preview.html',
};

/**
 * Per-document preview metadata: pending, preview-labelled, and always `noindex`. The preview pair
 * is never indexable, so `resolveRobots` derives `noindex` without a stored directive.
 */
export const previewMetadataFor = (pairId: UrlPairId, locale: Locale): PendingPageMetadata => ({
  pairId,
  titleKey: 'meta.title',
  descriptionKey: null,
  share: null,
  status: 'pending',
  approvalReference: null,
  path: pathForLocale(getUrlPair(pairId), locale),
});

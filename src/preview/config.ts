import type { PendingPageMetadata } from '@/shared/config/site';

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

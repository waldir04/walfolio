import { isApproved, type EvidenceRecord, type ProductIdentity } from '@/entities/product';
import type { TranslationKey } from '@/shared/i18n/messages';

import type { ProductDetailContent } from './content';

/**
 * Publication aggregate. A green test run is never publication approval: the page is publishable
 * only when the minimum content set, every rendered record, the design and chrome gates, the
 * approved base URL and share metadata, and owner sign-off are all present.
 */

export type PublicationGateInput = {
  readonly product: ProductIdentity;
  readonly content: ProductDetailContent;
  readonly evidence: readonly EvidenceRecord[];
  readonly designApproved: boolean;
  readonly chromeFinal: boolean;
  readonly baseUrl: string | null;
  readonly shareMetadataApproved: boolean;
  readonly ownerSignOff: boolean;
};

const hasApprovedMetadata = (content: ProductDetailContent): boolean =>
  content.metadata.status === 'approved' &&
  content.metadata.descriptionKey !== null &&
  content.metadata.approvalReference.trim() !== '';

const hasApprovedCopy = (copy: ProductDetailContent['problem']): boolean =>
  copy !== null && copy.key !== null && isApproved(copy.approval);

/**
 * Minimum publishable set: name, one-sentence description, problem, verified status, path, and
 * approved title/description metadata. Overview is deliberately not required.
 */
export const isMinimumPublishableSetApproved = (
  product: ProductIdentity,
  content: ProductDetailContent,
): boolean =>
  product.nameKey.trim() !== '' &&
  product.summaryKey !== null &&
  product.statusKey !== null &&
  isApproved(product.approval) &&
  content.id === product.id &&
  hasApprovedCopy(content.problem) &&
  hasApprovedMetadata(content) &&
  hasPublishableScreenshot(content) &&
  isApproved(content.approval);

const resolves = (evidenceId: string | null, evidence: readonly EvidenceRecord[]): boolean =>
  evidenceId !== null && evidence.some((record) => record.id === evidenceId);

const hasApprovedRequiredKey = (key: TranslationKey | null): boolean => key !== null;

/** At least one real, rights-cleared, redacted, accurately described screenshot is required. */
export const hasPublishableScreenshot = (content: ProductDetailContent): boolean =>
  content.screenshots.some(
    (item) =>
      isApproved(item.approval) &&
      item.src !== null &&
      item.rights !== null &&
      item.personalDataRedacted === true &&
      item.altKey !== null &&
      item.width > 0 &&
      item.height > 0,
  );

export const areRenderedRecordsApproved = (
  content: ProductDetailContent,
  evidence: readonly EvidenceRecord[],
): boolean => {
  const capabilities = content.capabilities.every(
    (claim) =>
      isApproved(claim.approval) &&
      hasApprovedRequiredKey(claim.titleKey) &&
      hasApprovedRequiredKey(claim.descriptionKey) &&
      resolves(claim.evidenceId, evidence),
  );

  const technical = content.technical.every(
    (record) =>
      isApproved(record.approval) &&
      hasApprovedRequiredKey(record.labelKey) &&
      (record.kind === 'stack' || hasApprovedRequiredKey(record.bodyKey)) &&
      resolves(record.evidenceId, evidence),
  );

  const process = content.process.every(
    (record) =>
      isApproved(record.approval) &&
      hasApprovedRequiredKey(record.titleKey) &&
      hasApprovedRequiredKey(record.bodyKey) &&
      resolves(record.evidenceId, evidence),
  );

  const links = content.links.every(
    (link) => isApproved(link.approval) && link.href !== null && link.lastVerified !== null,
  );

  const media = content.media;

  const mediaApproved =
    media === null ||
    (isApproved(media.approval) &&
      media.src !== null &&
      media.rights !== null &&
      (media.role === 'decorative' || media.altKey !== null));

  const screenshotsApproved = content.screenshots.every(
    (item) =>
      isApproved(item.approval) &&
      item.src !== null &&
      item.rights !== null &&
      item.personalDataRedacted === true &&
      item.altKey !== null &&
      item.width > 0 &&
      item.height > 0,
  );

  const sequencesApproved = content.gallerySequences.every(
    (sequence) => isApproved(sequence.approval) && sequence.labelKey.trim() !== '',
  );

  return (
    capabilities &&
    technical &&
    process &&
    links &&
    mediaApproved &&
    screenshotsApproved &&
    sequencesApproved
  );
};

/** Requires every Section 13 gate plus the content records; any missing input returns false. */
export const derivePublication = (input: PublicationGateInput): boolean =>
  isMinimumPublishableSetApproved(input.product, input.content) &&
  areRenderedRecordsApproved(input.content, input.evidence) &&
  input.designApproved &&
  input.chromeFinal &&
  input.baseUrl !== null &&
  input.shareMetadataApproved &&
  input.ownerSignOff;

/** A product marked `published` must agree with the derived aggregate. */
export const publicationAgreesWithCatalog = (
  product: ProductIdentity,
  publishable: boolean,
): boolean => product.publication !== 'published' || publishable;

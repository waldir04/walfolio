import {
  type IndexabilityApproval,
  type IndexablePairId,
  type PageMetadata,
  type UrlPair,
  type RobotsDirective,
} from '@/shared/config/site';
import { getMessage, type Messages } from '@/shared/i18n/messages';

/**
 * Pure pair-level indexability derivation.
 *
 * Both locales of a pair receive the same directive. A one-sided indexable pair cannot occur:
 * preview, not-found, unpublished product, missing approval, a pending record or an unresolved
 * title/description on either locale makes the whole pair `noindex`.
 */

export type ProductPublication = 'published' | 'unpublished' | null;

export type IndexabilityInput = {
  readonly pair: UrlPair;
  readonly pairId: IndexablePairId;
  readonly approval: IndexabilityApproval;
  /** English and Spanish records for the pair. */
  readonly records: readonly [PageMetadata, PageMetadata];
  readonly productPublication: ProductPublication;
  readonly messages: Messages;
};

const isProductPair = (pairId: IndexablePairId): boolean =>
  pairId === 'walday' || pairId === 'walplay';

const resolvesNonEmpty = (record: PageMetadata, messages: Messages): boolean => {
  if (getMessage(messages, record.titleKey).trim() === '') {
    return false;
  }

  if (record.descriptionKey === null) {
    return false;
  }

  return getMessage(messages, record.descriptionKey).trim() !== '';
};

export const resolveRobots = (input: IndexabilityInput): RobotsDirective => {
  const { pair, pairId, approval, records, productPublication, messages } = input;

  if (pair.preview) {
    return 'noindex';
  }

  if (pairId === 'notFound') {
    return 'noindex';
  }

  if (isProductPair(pairId) && productPublication !== 'published') {
    return 'noindex';
  }

  if (approval.approved !== true || approval.approvalReference === null) {
    return 'noindex';
  }

  if (records[0].status !== 'approved' || records[1].status !== 'approved') {
    return 'noindex';
  }

  if (records[0].descriptionKey === null || records[1].descriptionKey === null) {
    return 'noindex';
  }

  if (!resolvesNonEmpty(records[0], messages) || !resolvesNonEmpty(records[1], messages)) {
    return 'noindex';
  }

  return 'index';
};

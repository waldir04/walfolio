import type { TranslationKey } from '@/shared/i18n/messages';

/**
 * Shared product identity, status, route, and publication source.
 *
 * The landing card, product detail page, sibling navigation, and routing contract all read this
 * catalog so status wording and destinations cannot drift. Publication is the owner's explicit
 * publish action and must agree with the derived aggregate in `pages/product/model/publication`.
 */

export type ProductId = 'walday' | 'walplay';

export type ProductPath = `/products/${ProductId}`;

export type PublicationState = 'unpublished' | 'published';

export type ApprovalStatus = 'pending' | 'approved';

export type Approval = {
  readonly status: ApprovalStatus;
  readonly approvalReference: string | null;
  readonly notes: string | null;
};

export type EvidenceRecord = {
  readonly id: string;
  readonly subjectId: string;
  readonly source: string;
  readonly verifiedOn: string;
  readonly approvalReference: string;
};

export type ProductIdentity = {
  readonly id: ProductId;
  readonly path: ProductPath;
  readonly nameKey: TranslationKey;
  readonly statusKey: TranslationKey | null;
  readonly summaryKey: TranslationKey | null;
  readonly publication: PublicationState;
  readonly approval: Approval;
};

const pending = (notes: string): Approval => ({
  status: 'pending',
  approvalReference: null,
  notes,
});

export const products: readonly ProductIdentity[] = [
  {
    id: 'walday',
    path: '/products/walday',
    nameKey: 'ecosystem.products.walday.name',
    statusKey: null,
    summaryKey: null,
    publication: 'unpublished',
    approval: pending('OD-04/OQ-05: Walday status and summary pending owner approval.'),
  },
  {
    id: 'walplay',
    path: '/products/walplay',
    nameKey: 'ecosystem.products.walplay.name',
    statusKey: null,
    summaryKey: null,
    publication: 'unpublished',
    approval: pending('OD-04/OQ-12: Walplay status and summary pending owner approval.'),
  },
];

/** True only when a record is approved with a non-empty approval reference. */
export const isApproved = (approval: Approval): boolean =>
  approval.status === 'approved' &&
  approval.approvalReference !== null &&
  approval.approvalReference.trim() !== '';

export const getProduct = (id: ProductId): ProductIdentity => {
  const product = products.find((candidate) => candidate.id === id);

  if (product === undefined) {
    throw new Error(`Unknown product id "${id}"`);
  }

  return product;
};

export const getProductByPath = (path: string): ProductIdentity | null =>
  products.find((candidate) => candidate.path === path) ?? null;

/** A detail destination is enabled only for an owner-published product. */
export const isLinkEnabled = (product: ProductIdentity): boolean =>
  product.publication === 'published';

/** Landing link and sibling link href, or `null` while the product is unpublished. */
export const getDetailHref = (product: ProductIdentity): ProductPath | null =>
  isLinkEnabled(product) ? product.path : null;

export const publishedProducts = (
  catalog: readonly ProductIdentity[] = products,
): readonly ProductIdentity[] => catalog.filter((product) => product.publication === 'published');

/** The other product when it is published; `null` otherwise. */
export const getPublishedSibling = (
  id: ProductId,
  catalog: readonly ProductIdentity[] = products,
): ProductIdentity | null =>
  catalog.find((candidate) => candidate.id !== id && candidate.publication === 'published') ?? null;

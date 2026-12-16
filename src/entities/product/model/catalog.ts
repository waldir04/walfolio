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

const approved = (approvalReference: string): Approval => ({
  status: 'approved',
  approvalReference,
  notes: null,
});

/**
 * Owner-approved order (Walplay, Walday), Available status, and publication under D-025, which
 * supersedes D-018's functional-prototype status clause while preserving its order and publication
 * decisions. Both products read the same shared status key so the Home card and detail page cannot
 * diverge.
 */
export const products: readonly ProductIdentity[] = [
  {
    id: 'walplay',
    path: '/products/walplay',
    nameKey: 'ecosystem.products.walplay.name',
    statusKey: 'ecosystem.availability.available',
    summaryKey: 'ecosystem.products.walplay.summary',
    publication: 'published',
    approval: approved('D-025'),
  },
  {
    id: 'walday',
    path: '/products/walday',
    nameKey: 'ecosystem.products.walday.name',
    statusKey: 'ecosystem.availability.available',
    summaryKey: 'ecosystem.products.walday.summary',
    publication: 'published',
    approval: approved('D-025'),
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

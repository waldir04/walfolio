import type { ReactElement } from 'react';

import { cx } from '@/shared/lib/cx';

import { AssetSlot, type AssetView } from './AssetSlot';
import { StatusTag } from './StatusTag';
import { ArrowRightIcon } from './icons';

/**
 * Shared Explore action vocabulary. It lives with this shared primitive so the shared layer keeps
 * importing downward only; `global.css` owns the matching pointer/reduced-motion rules.
 */
const ECOSYSTEM_EXPLORE_LINK_CLASS = 'ecosystem-explore-link';
const ECOSYSTEM_EXPLORE_ARROW_CLASS = 'ecosystem-explore-arrow';

export type ProductDetailAction =
  | { readonly status: 'published'; readonly href: string; readonly label: string }
  | {
      readonly status: 'pending';
      readonly label: string;
      readonly comingSoonLabel: string;
    };

export type ProductCardProps = {
  readonly name: string;
  readonly description: string | null;
  readonly availability: string | null;
  /** Review-only neutral marker for an unassigned state; `null` in production. */
  readonly reviewAvailabilityMarker: string | null;
  readonly detailAction: ProductDetailAction;
  readonly visual: AssetView | null;
};

/**
 * Product card: approved name, optional approved description, exactly one approved availability
 * state, an optional approved visual, and the required detail action. A pending detail page renders
 * a visible non-link with `aria-disabled`, no `href`, and the localized coming-soon label.
 */
export const ProductCard = ({
  name,
  description,
  availability,
  reviewAvailabilityMarker,
  detailAction,
  visual,
}: ProductCardProps): ReactElement => (
  <article className="flex h-full flex-col rounded-card bg-surface-card-alt p-(--space-6) text-navy-700">
    {visual ? <AssetSlot asset={visual} className="mb-(--space-4)" /> : null}
    <h3 className="text-h4 font-heading text-navy-800">{name}</h3>
    {description === null ? null : (
      <p className="mt-(--space-3) text-md text-text-muted">{description}</p>
    )}
    {availability === null ? null : (
      <p className="mt-(--space-4)">
        <StatusTag>{availability}</StatusTag>
      </p>
    )}
    {reviewAvailabilityMarker === null ? null : (
      <p className="mt-(--space-3)">
        <span
          data-review-availability="true"
          className="inline-flex items-center rounded-pill border border-dashed border-magenta-accent px-(--space-3) py-(--space-1) text-sm text-magenta-accent"
        >
          {reviewAvailabilityMarker}
        </span>
      </p>
    )}
    {detailAction.status === 'published' ? (
      <a
        href={detailAction.href}
        data-ecosystem-explore-link="true"
        className={cx(
          ECOSYSTEM_EXPLORE_LINK_CLASS,
          'mt-auto inline-flex min-h-(--layout-target-min) items-center gap-(--space-2) pt-(--space-4) font-nav text-navy-800 underline',
        )}
      >
        <span>{detailAction.label}</span>
        <ArrowRightIcon
          data-ecosystem-explore-arrow="true"
          className={cx(ECOSYSTEM_EXPLORE_ARROW_CLASS, 'h-4 w-4')}
        />
      </a>
    ) : (
      <p className="mt-(--space-4)">
        <span
          aria-disabled="true"
          data-detail-action="pending"
          className="inline-flex min-h-(--layout-target-min) items-center gap-(--space-2) font-nav text-text-muted"
        >
          <span>{detailAction.label}</span>
          <span className="text-sm">({detailAction.comingSoonLabel})</span>
        </span>
      </p>
    )}
  </article>
);

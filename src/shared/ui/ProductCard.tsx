import type { ReactElement } from 'react';

import { StatusTag } from './StatusTag';
import { AssetSlot, type AssetView } from './AssetSlot';

export type ProductCardProps = {
  readonly name: string;
  readonly description: string;
  readonly status: string;
  /** Present only when a real, approved product detail destination exists. */
  readonly detailLink: { readonly href: string; readonly label: string } | null;
  readonly visual: AssetView | null;
};

/** Product card: H3 name, one-sentence description, textual status, optional approved visual. */
export const ProductCard = ({
  name,
  description,
  status,
  detailLink,
  visual,
}: ProductCardProps): ReactElement => (
  <article className="flex h-full flex-col rounded-card bg-surface-card-alt p-(--space-6) text-navy-700">
    {visual ? <AssetSlot asset={visual} className="mb-(--space-4)" /> : null}
    <h3 className="text-h4 font-heading text-navy-800">{name}</h3>
    <p className="mt-(--space-3) text-md text-text-muted">{description}</p>
    <p className="mt-(--space-4)">
      <StatusTag>{status}</StatusTag>
    </p>
    {detailLink ? (
      <a
        href={detailLink.href}
        className="mt-(--space-4) inline-flex min-h-(--layout-target-min) items-center font-nav text-navy-800 underline"
      >
        {detailLink.label}
      </a>
    ) : null}
  </article>
);

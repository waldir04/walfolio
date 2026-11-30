import type { ReactElement } from 'react';

import { PendingContent } from '@/shared/ui/PendingContent';
import { ProductCard } from '@/shared/ui/ProductCard';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { ProductView } from '../../model/presenters';

export type EcosystemSectionProps = {
  readonly heading: string;
  readonly supporting: string | null;
  readonly products: readonly ProductView[];
  readonly pendingIds: readonly string[];
};

/** Wal Ecosystem: centered header and a two-column product grid that accepts extra content. */
export const EcosystemSection = ({
  heading,
  supporting,
  products,
  pendingIds,
}: EcosystemSectionProps): ReactElement => (
  <SectionShell
    id="ecosystem"
    labelledBy="ecosystem-heading"
    surface="white"
    topBoundary="diagonal"
  >
    <SectionHeader
      headingId="ecosystem-heading"
      heading={heading}
      supporting={supporting}
      variant="centered"
    />
    {products.length > 0 ? (
      <ul className="mt-(--space-7) grid grid-cols-1 gap-(--layout-grid-gap-lg) md:grid-cols-2">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard
              name={product.name}
              description={product.description}
              status={product.status}
              detailLink={product.detailLink}
              visual={product.visual}
            />
          </li>
        ))}
      </ul>
    ) : null}
    {pendingIds.length > 0 ? (
      <ul className="mt-(--space-7) flex flex-col gap-(--space-3)">
        {pendingIds.map((id) => (
          <li key={id}>
            <PendingContent id={id} />
          </li>
        ))}
      </ul>
    ) : null}
  </SectionShell>
);

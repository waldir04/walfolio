import type { ReactElement } from 'react';

import { RevealBoundary } from '@/features/home-section-reveal';
import { ProductCard } from '@/shared/ui/ProductCard';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { ProductView } from '../../model/presenters';

export type EcosystemSectionProps = {
  readonly heading: string;
  readonly supporting: string | null;
  readonly products: readonly ProductView[];
};

/** Wal Ecosystem: centered header and the two product cards, side by side on desktop. */
export const EcosystemSection = ({
  heading,
  supporting,
  products,
}: EcosystemSectionProps): ReactElement => (
  <SectionShell
    id="ecosystem"
    labelledBy="ecosystem-heading"
    surface="white"
    topBoundary="diagonal"
  >
    <RevealBoundary sectionId="ecosystem">
      <SectionHeader
        headingId="ecosystem-heading"
        heading={heading}
        supporting={supporting}
        variant="centered"
      />
      <ul className="mt-(--space-7) grid grid-cols-1 gap-(--layout-grid-gap-lg) md:grid-cols-2">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard
              name={product.name}
              description={product.description}
              availability={product.availability}
              reviewAvailabilityMarker={product.reviewAvailabilityMarker}
              detailAction={product.detailAction}
              visual={product.visual}
            />
          </li>
        ))}
      </ul>
    </RevealBoundary>
  </SectionShell>
);

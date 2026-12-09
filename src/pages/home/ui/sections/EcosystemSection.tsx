import type { ReactElement } from 'react';

import { hoverLift, RevealGroup, RevealItem } from '@/features/section-motion';
import { ProductCard } from '@/shared/ui/ProductCard';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { ProductView } from '../../model/presenters';

export type EcosystemSectionProps = {
  readonly heading: string;
  readonly supporting: string | null;
  readonly products: readonly ProductView[];
};

/**
 * Wal Ecosystem: centered header and the two product cards, side by side on desktop. The cards
 * share the capped stagger and a pointer-only hover lift, with no per-card observer.
 */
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
    <RevealGroup sectionKey="ecosystem" recipe="stagger">
      <SectionHeader
        headingId="ecosystem-heading"
        heading={heading}
        supporting={supporting}
        variant="centered"
      />
      <ul className="mt-(--space-7) grid grid-cols-1 gap-(--layout-grid-gap-lg) md:grid-cols-2">
        {products.map((product, index) => (
          <li key={product.id}>
            <RevealItem index={index}>
              <div {...hoverLift}>
                <ProductCard
                  name={product.name}
                  description={product.description}
                  availability={product.availability}
                  reviewAvailabilityMarker={product.reviewAvailabilityMarker}
                  detailAction={product.detailAction}
                  visual={product.visual}
                />
              </div>
            </RevealItem>
          </li>
        ))}
      </ul>
    </RevealGroup>
  </SectionShell>
);

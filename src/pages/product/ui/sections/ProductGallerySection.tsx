import type { ReactElement } from 'react';

import { ProductGallery } from '@/features/product-gallery';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { GalleryView } from '../../model/pageView';

export type ProductGallerySectionProps = {
  readonly heading: string;
  readonly view: GalleryView | null;
};

/**
 * Product experience region. Omitted entirely when no renderable screenshot exists; otherwise an
 * H2 followed by the shared gallery composition.
 */
export const ProductGallerySection = ({
  heading,
  view,
}: ProductGallerySectionProps): ReactElement | null => {
  if (view === null) {
    return null;
  }

  return (
    <SectionShell id="gallery" labelledBy="gallery-heading" surface="light" topBoundary="straight">
      <SectionHeader headingId="gallery-heading" heading={heading} variant="split" />
      <div className="mt-(--space-6)">
        <ProductGallery view={view} />
      </div>
    </SectionShell>
  );
};

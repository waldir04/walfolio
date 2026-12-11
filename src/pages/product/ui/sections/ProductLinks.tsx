import type { ReactElement } from 'react';

import { RevealBoundary } from '@/features/section-motion';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';
import { ExternalLinkIcon } from '@/shared/ui/icons';

import type { ProjectLinkRow } from '../../model/presenters';

import { ProductLinkCard } from './ProductLinkCard';

/**
 * Project links region. Approved destinations render as one shared card grid; review rows render a
 * dashed non-link example card with no destination. A missing destination renders nothing.
 */
export const ProductLinks = ({
  heading,
  links,
}: {
  readonly heading: string;
  readonly links: readonly ProjectLinkRow[];
}): ReactElement => (
  <SectionShell id="links" labelledBy="links-heading" surface="white" topBoundary="diagonal">
    <RevealBoundary sectionKey="links" recipe="section">
      <SectionHeader headingId="links-heading" heading={heading} variant="split" />
      <ul className="mt-(--space-6) grid grid-cols-1 gap-(--space-4) md:grid-cols-2">
        {links.map((item) => (
          <li key={item.id} className="min-w-0">
            {item.status === 'link' ? (
              <ProductLinkCard {...item} />
            ) : (
              <div
                data-link-example="true"
                className="flex min-h-(--layout-target-min) flex-col rounded-card border border-dashed border-magenta-accent p-(--space-5) text-magenta-accent"
              >
                <span className="flex items-center gap-(--space-3)">
                  <span aria-hidden="true">
                    <ExternalLinkIcon />
                  </span>
                  <span className="font-nav text-lg">{item.label}</span>
                </span>
                {item.description === null ? null : (
                  <span className="mt-(--space-2) block text-md">{item.description}</span>
                )}
                <span className="mt-(--space-2) block text-sm">({item.marker})</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </RevealBoundary>
  </SectionShell>
);

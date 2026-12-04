import type { ReactElement } from 'react';

import { ButtonLink } from '@/shared/ui/ButtonLink';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';
import { StatusTag } from '@/shared/ui/StatusTag';

import type { ProjectLinkRow, ProjectLinkView } from '../../model/presenters';

export type ProductLinkItem = ProjectLinkView | ProjectLinkRow;

const isExampleRow = (
  item: ProductLinkItem,
): item is Extract<ProjectLinkRow, { status: 'example' }> =>
  'status' in item && item.status === 'example';

/**
 * Project links region. Every action carries a visible kind label and routes through `ButtonLink`
 * for safe external behavior. Production renders only approved link rows; review rows are clearly
 * marked examples with no destination. A missing destination renders nothing.
 */
export const ProductLinks = ({
  heading,
  links,
}: {
  readonly heading: string;
  readonly links: readonly ProductLinkItem[];
}): ReactElement => (
  <SectionShell id="links" labelledBy="links-heading" surface="white" topBoundary="diagonal">
    <SectionHeader headingId="links-heading" heading={heading} variant="split" />
    <ul className="mt-(--space-6) flex flex-col gap-(--space-4)">
      {links.map((item) => (
        <li key={item.id} className="flex flex-wrap items-center gap-(--space-4)">
          <StatusTag>{item.kindLabel}</StatusTag>
          {isExampleRow(item) ? (
            <span
              data-link-example="true"
              className="inline-flex items-center gap-(--space-2) rounded-button border border-dashed border-magenta-accent px-(--space-4) py-(--space-3) font-nav text-magenta-accent"
            >
              <span>{item.label}</span>
              <span className="text-sm">({item.marker})</span>
            </span>
          ) : (
            <ButtonLink
              id={item.id}
              label={item.label}
              href={item.href}
              external={item.external}
              newContext={item.newContext}
              variant="secondary"
            />
          )}
        </li>
      ))}
    </ul>
  </SectionShell>
);

import type { ReactElement } from 'react';

import { ButtonLink } from '@/shared/ui/ButtonLink';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { ProcessItemView } from '../../model/presenters';

export type ProductProcessProps = {
  readonly heading: string;
  readonly items: readonly ProcessItemView[];
};

/**
 * Process region. Each record renders an approved title and description and links only to an
 * existing approved artifact. No productivity or quality claim is invented.
 */
export const ProductProcess = ({ heading, items }: ProductProcessProps): ReactElement => (
  <SectionShell id="process" labelledBy="process-heading" surface="light" topBoundary="straight">
    <SectionHeader headingId="process-heading" heading={heading} variant="split" />
    <ul className="mt-(--space-6) grid gap-(--layout-grid-gap-md) md:grid-cols-2">
      {items.map((item) => (
        <li key={item.id} className="rounded-card bg-surface-card-alt p-(--space-6)">
          <h3 className="text-h4 font-heading text-navy-800">{item.title}</h3>
          <p className="mt-(--space-3) text-md text-text-muted">{item.body}</p>
          {item.artifact ? (
            <div className="mt-(--space-4)">
              <ButtonLink {...item.artifact} variant="secondary" />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  </SectionShell>
);

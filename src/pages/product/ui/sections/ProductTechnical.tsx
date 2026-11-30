import type { ReactElement } from 'react';

import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';
import { StatusTag } from '@/shared/ui/StatusTag';

import type { TechnicalGroupView } from '../../model/presenters';

export type ProductTechnicalProps = {
  readonly heading: string;
  readonly groups: readonly TechnicalGroupView[];
};

/**
 * Technical region. Stack technologies reuse the shared tag treatment; architecture and challenge
 * records render documented titles and explanations only. No inferred technology is added.
 */
export const ProductTechnical = ({ heading, groups }: ProductTechnicalProps): ReactElement => (
  <SectionShell
    id="technical"
    labelledBy="technical-heading"
    surface="white"
    topBoundary="diagonal"
  >
    <SectionHeader headingId="technical-heading" heading={heading} variant="split" />
    <div className="mt-(--space-6) flex flex-col gap-(--space-7)">
      {groups.map((group) => {
        const labelId = `technical-${group.kind}-label`;

        return (
          <div key={group.kind} role="group" aria-labelledby={labelId}>
            <p id={labelId} className="text-sm font-nav tracking-wide text-navy-700 uppercase">
              {group.label}
            </p>
            {group.kind === 'stack' ? (
              <ul className="mt-(--space-4) flex flex-wrap gap-(--space-3)">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <StatusTag>{item.label}</StatusTag>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-(--space-4) grid gap-(--layout-grid-gap-md) md:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.id} className="rounded-card bg-surface-card-alt p-(--space-6)">
                    <h3 className="text-h4 font-heading text-navy-800">{item.label}</h3>
                    {item.body ? (
                      <p className="mt-(--space-3) text-md text-text-muted">{item.body}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  </SectionShell>
);

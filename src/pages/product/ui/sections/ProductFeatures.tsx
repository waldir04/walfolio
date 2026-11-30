import type { ReactElement } from 'react';

import { CapabilityCard } from '@/shared/ui/CapabilityCard';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { CapabilityGroupView } from '../../model/presenters';

export type ProductFeaturesProps = {
  readonly heading: string;
  readonly groups: readonly CapabilityGroupView[];
};

/**
 * Features region. Each present state is a structural group whose label is non-heading text, so
 * capability titles stay H3. Every item carries a textual state; implemented and planned items are
 * never mixed.
 */
export const ProductFeatures = ({ heading, groups }: ProductFeaturesProps): ReactElement => (
  <SectionShell id="features" labelledBy="features-heading" surface="light" topBoundary="straight">
    <SectionHeader headingId="features-heading" heading={heading} variant="split" />
    <div className="mt-(--space-6) flex flex-col gap-(--space-7)">
      {groups.map((group) => {
        const labelId = `features-${group.state}-label`;

        return (
          <div key={group.state} role="group" aria-labelledby={labelId}>
            <p id={labelId} className="text-sm font-nav tracking-wide text-navy-700 uppercase">
              {group.label}
            </p>
            <ul className="mt-(--space-4) grid gap-(--layout-grid-gap-md) md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <li key={item.id}>
                  <CapabilityCard
                    title={item.title}
                    description={item.description}
                    icon={null}
                    status={item.stateLabel}
                  />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  </SectionShell>
);

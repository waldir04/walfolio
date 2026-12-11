import type { ReactElement } from 'react';

import { RevealBoundary, RevealItem } from '@/features/section-motion';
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
 * never mixed. Motion is item-level only: one fade/translate item per card inside the existing 015
 * boundary, with a running index across groups.
 */
export const ProductFeatures = ({ heading, groups }: ProductFeaturesProps): ReactElement => {
  let runningIndex = 0;

  return (
    <SectionShell
      id="features"
      labelledBy="features-heading"
      surface="light"
      topBoundary="straight"
    >
      <RevealBoundary sectionKey="features" recipe="stagger">
        <SectionHeader headingId="features-heading" heading={heading} variant="split" />
        <div className="mt-(--space-6) flex flex-col gap-(--space-7)">
          {groups.map((group) => {
            const labelId = `features-${group.state}-label`;

            return (
              <div key={group.state} role="group" aria-labelledby={labelId}>
                <p id={labelId} className="text-sm font-nav tracking-wide text-navy-700 uppercase">
                  {group.label}
                </p>
                <ul className="product-grid mt-(--space-4) grid gap-(--layout-grid-gap-md)">
                  {group.items.map((item) => {
                    const index = runningIndex;
                    runningIndex += 1;

                    return (
                      <li key={item.id} className="h-full">
                        <RevealItem
                          index={index}
                          variant="fade-translate"
                          hoverLift
                          className="h-full"
                        >
                          <CapabilityCard
                            title={item.title}
                            description={item.description}
                            iconName={null}
                            status={item.stateLabel}
                          />
                        </RevealItem>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </RevealBoundary>
    </SectionShell>
  );
};

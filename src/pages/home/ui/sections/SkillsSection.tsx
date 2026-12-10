import type { ReactElement } from 'react';

import { hoverLift, RevealGroup, RevealItem } from '@/features/section-motion';
import { CapabilityCard } from '@/shared/ui/CapabilityCard';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';
import { cx } from '@/shared/lib/cx';

import type { CapabilityView } from '../../model/presenters';

export type DevelopmentToolsView = {
  readonly heading: string;
  readonly description: string;
  readonly technologies: readonly string[];
};

export type SkillsSectionProps = {
  readonly heading: string;
  readonly eyebrow: string | null;
  readonly supporting: string | null;
  readonly items: readonly CapabilityView[];
  readonly tools: DevelopmentToolsView | null;
};

const columnsFor = (count: number): string => {
  if (count === 3) {
    return 'md:grid-cols-2 desktop:grid-cols-3';
  }

  if (count === 4) {
    return 'md:grid-cols-2 desktop:grid-cols-4';
  }

  return 'md:grid-cols-2 desktop:grid-cols-3';
};

/**
 * Skills & Capabilities: split header, the six content-driven capability cards, and the
 * complementary Development Tools & Practices area rendered discreetly outside the grid. Cards
 * stagger in capped batches while Development Tools stays inside the section boundary without a
 * per-item observation. No proficiency indicator of any kind is rendered.
 */
export const SkillsSection = ({
  heading,
  eyebrow,
  supporting,
  items,
  tools,
}: SkillsSectionProps): ReactElement => (
  <SectionShell id="skills" labelledBy="skills-heading" surface="light" topBoundary="straight">
    <RevealGroup sectionKey="skills" recipe="stagger">
      <SectionHeader
        headingId="skills-heading"
        heading={heading}
        eyebrow={eyebrow}
        supporting={supporting}
        variant="split"
      />
      {items.length > 0 ? (
        <ul
          className={cx(
            'mt-(--space-7) grid grid-cols-1 gap-(--layout-grid-gap-md)',
            columnsFor(items.length),
          )}
        >
          {items.map((item, index) => (
            <li key={item.id} className="h-full">
              <RevealItem index={index} className="h-full">
                <div {...hoverLift} className={cx(hoverLift.className, 'h-full')}>
                  <CapabilityCard
                    title={item.title}
                    description={item.description}
                    iconName={item.iconName}
                    technologies={item.technologies}
                  />
                </div>
              </RevealItem>
            </li>
          ))}
        </ul>
      ) : null}
      {tools === null ? null : (
        <div
          data-development-tools="true"
          className="mt-(--space-7) rounded-card border border-solid border-border-subtle bg-surface-card-alt p-(--space-5)"
        >
          <h3 className="text-h5 font-heading text-navy-800">{tools.heading}</h3>
          <p className="mt-(--space-2) text-md text-text-muted">{tools.description}</p>
          {tools.technologies.length === 0 ? null : (
            <ul className="mt-(--space-3) flex flex-wrap gap-(--space-2)">
              {tools.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-pill bg-surface-tag px-(--space-3) py-(--space-1) text-sm text-navy-700"
                >
                  {technology}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </RevealGroup>
  </SectionShell>
);

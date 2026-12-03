import type { ReactElement } from 'react';

import { PendingContent } from '@/shared/ui/PendingContent';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { EmployerView } from '../../model/presenters';
import { EmployerCard } from './experience/EmployerCard';

export type ExperienceSectionProps = {
  readonly heading: string;
  readonly supporting: string | null;
  readonly employers: readonly EmployerView[];
  readonly pendingIds: readonly string[];
};

/**
 * Professional Experience: an independent employer → project → achievement hierarchy beside an
 * abstract typographic composition. The right column contains no personal photograph and is hidden
 * from assistive technology.
 */
export const ExperienceSection = ({
  heading,
  supporting,
  employers,
  pendingIds,
}: ExperienceSectionProps): ReactElement => (
  <SectionShell
    id="experience"
    labelledBy="experience-heading"
    surface="light"
    topBoundary="straight"
  >
    <SectionHeader
      headingId="experience-heading"
      heading={heading}
      supporting={supporting}
      variant="split"
    />
    <div className="mt-(--space-7) grid gap-(--layout-grid-gap-lg) md:grid-cols-2">
      <div>
        <ul className="flex flex-col gap-(--space-5)">
          {employers.map((employer) => (
            <li key={employer.id}>
              <EmployerCard employer={employer} />
            </li>
          ))}
          {pendingIds.map((id) => (
            <li key={id}>
              <PendingContent id={id} />
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-hidden="true"
        data-decoration="experience-abstract"
        className="relative hidden min-h-(--space-11) rounded-card bg-(--surface-section-white) md:block"
      >
        <div className="absolute left-(--space-6) top-(--space-6) h-(--space-2) w-(--space-9) rounded-pill bg-teal-primary" />
        <div className="absolute left-(--space-6) top-(--space-9) h-(--space-2) w-(--space-7) rounded-pill bg-navy-800" />
        <div className="absolute left-(--space-6) top-(--space-10) h-(--space-2) w-(--space-8) rounded-pill bg-magenta-accent" />
      </div>
    </div>
  </SectionShell>
);

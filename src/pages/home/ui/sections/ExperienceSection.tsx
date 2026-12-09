import type { ReactElement } from 'react';

import { RevealBoundary } from '@/features/home-section-reveal';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { EmployerView } from '../../model/presenters';
import { EmployerCard } from './experience/EmployerCard';

export type ExperienceSectionProps = {
  readonly heading: string;
  readonly supporting: string | null;
  readonly employers: readonly EmployerView[];
};

/**
 * Professional Experience: the employer → project → achievement hierarchy across the full section
 * width. No side photograph or half-width column reduces the content width, and card heights grow
 * with their content.
 */
export const ExperienceSection = ({
  heading,
  supporting,
  employers,
}: ExperienceSectionProps): ReactElement => (
  <SectionShell
    id="experience"
    labelledBy="experience-heading"
    surface="light"
    topBoundary="straight"
  >
    <RevealBoundary sectionId="experience">
      <SectionHeader
        headingId="experience-heading"
        heading={heading}
        supporting={supporting}
        variant="split"
      />
      <ul className="mt-(--space-7) flex flex-col gap-(--space-5)">
        {employers.map((employer) => (
          <li key={employer.id}>
            <EmployerCard employer={employer} />
          </li>
        ))}
      </ul>
    </RevealBoundary>
  </SectionShell>
);

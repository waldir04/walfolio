import type { ReactElement } from 'react';

import { RevealGroup, RevealItem } from '@/features/section-motion';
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
 * width. Employer cards stagger in capped batches; the disclosure behavior is untouched. No side
 * photograph or half-width column reduces the content width, and card heights grow with content.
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
    <RevealGroup sectionKey="experience" recipe="stagger">
      <SectionHeader
        headingId="experience-heading"
        heading={heading}
        supporting={supporting}
        variant="split"
      />
      <ul className="mt-(--space-7) flex flex-col gap-(--space-5)">
        {employers.map((employer, index) => (
          <li key={employer.id}>
            <RevealItem index={index}>
              <EmployerCard employer={employer} />
            </RevealItem>
          </li>
        ))}
      </ul>
    </RevealGroup>
  </SectionShell>
);

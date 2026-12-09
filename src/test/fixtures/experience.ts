/**
 * FIXTURE DATA ONLY — approved experience data for behavior and accessibility tests. It is never
 * imported by a production module.
 */
import type { Approval } from '@/entities/product';

import type { AchievementEntry, EmployerEntry, ProjectEntry } from '@/pages/home/model/content';

export const approvedExperienceApproval: Approval = {
  status: 'approved',
  approvalReference: 'fixture-only',
  notes: 'Fixture data; never published.',
};

const achievement = (id: string): AchievementEntry => ({
  id,
  titleKey: 'experience.heading',
  descriptionKey: 'about.heading',
  approval: approvedExperienceApproval,
});

const project = (id: string, client: string): ProjectEntry => ({
  id,
  client,
  contextKey: 'about.heading',
  startDate: { year: 2020, month: 1 },
  endDate: { year: 2021, month: 6 },
  technologies: ['TypeScript'],
  responsibilitiesKey: 'about.heading',
  achievements: [achievement(`${id}-achievement`)],
  approval: approvedExperienceApproval,
});

const employer = (
  id: string,
  organization: string,
  projects: readonly ProjectEntry[],
): EmployerEntry => ({
  id,
  organization,
  organizationMark: null,
  titleKey: 'experience.heading',
  location: null,
  startDate: { year: 2018, month: 1 },
  endDate: { year: 2022, month: 12 },
  descriptionKey: 'about.heading',
  technologies: ['TypeScript'],
  projects,
  approval: approvedExperienceApproval,
});

export const approvedExperienceEmployers: readonly EmployerEntry[] = [
  employer(
    'employer-globant',
    'Globant',
    ['Aeroméxico', 'Pluto TV', 'Disney Parks', 'Royal Caribbean', 'Sportian'].map((client, index) =>
      project(`globant-project-${index + 1}`, client),
    ),
  ),
  employer('employer-scotiabank-colpatria', 'Scotiabank Colpatria', []),
  employer('employer-domicilios-com', 'Domicilios.com', []),
  employer('employer-joonik', 'Joonik', []),
];

import type { ReactElement } from 'react';

import { AssetSlot, type AssetView } from '@/shared/ui/AssetSlot';
import { PendingContent } from '@/shared/ui/PendingContent';
import { RoleCard } from '@/shared/ui/RoleCard';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type { RoleView } from '../../model/presenters';

export type ExperienceSectionProps = {
  readonly heading: string;
  readonly supporting: string | null;
  readonly roles: readonly RoleView[];
  readonly pendingIds: readonly string[];
  readonly photo: AssetView;
};

/** Professional Experience: one vertical role list beside supporting media. */
export const ExperienceSection = ({
  heading,
  supporting,
  roles,
  pendingIds,
  photo,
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
          {roles.map((role) => (
            <li key={role.id}>
              <RoleCard
                organization={role.organization}
                title={role.title}
                dateRange={role.dateRange}
                description={role.description}
                technologies={role.technologies}
                mark={role.mark}
              />
            </li>
          ))}
          {pendingIds.map((id) => (
            <li key={id}>
              <PendingContent id={id} />
            </li>
          ))}
        </ul>
      </div>
      <div>
        <AssetSlot asset={photo} />
      </div>
    </div>
  </SectionShell>
);

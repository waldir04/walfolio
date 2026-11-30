import type { ReactElement } from 'react';

import { CapabilityCard } from '@/shared/ui/CapabilityCard';
import { PendingContent } from '@/shared/ui/PendingContent';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';
import { cx } from '@/shared/lib/cx';

import type { CapabilityView } from '../../model/presenters';

export type SkillsSectionProps = {
  readonly heading: string;
  readonly eyebrow: string | null;
  readonly supporting: string | null;
  readonly items: readonly CapabilityView[];
  readonly pendingIds: readonly string[];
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

/** Skills & Capabilities: split header and a content-driven capability grid. */
export const SkillsSection = ({
  heading,
  eyebrow,
  supporting,
  items,
  pendingIds,
}: SkillsSectionProps): ReactElement => (
  <SectionShell id="skills" labelledBy="skills-heading" surface="light" topBoundary="straight">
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
        {items.map((item) => (
          <li key={item.id}>
            <CapabilityCard title={item.title} description={item.description} icon={item.icon} />
          </li>
        ))}
      </ul>
    ) : null}
    {pendingIds.length > 0 ? (
      <ul className="mt-(--space-7) flex flex-col gap-(--space-3)">
        {pendingIds.map((id) => (
          <li key={id}>
            <PendingContent id={id} />
          </li>
        ))}
      </ul>
    ) : null}
  </SectionShell>
);

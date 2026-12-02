import type { ReactElement } from 'react';

import { AssetSlot, type AssetView } from './AssetSlot';

export type RoleCardProps = {
  readonly organization: string;
  readonly title: string;
  readonly dateRange: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly mark: AssetView | null;
};

/**
 * Role card: organization (mark only when approved), H3 role title, formatted date range,
 * approved description, and optional approved technologies. No fixed height, no invented detail.
 */
export const RoleCard = ({
  organization,
  title,
  dateRange,
  description,
  technologies,
  mark,
}: RoleCardProps): ReactElement => (
  <article className="rounded-card bg-(--surface-section-white) p-(--space-6) text-navy-700">
    <div className="flex items-center gap-(--space-3)">
      {mark ? <AssetSlot asset={mark} className="w-(--space-7)" /> : null}
      <p className="font-nav text-navy-800">{organization}</p>
    </div>
    <h3 className="mt-(--space-2) text-h4 font-heading text-navy-800">{title}</h3>
    <p className="mt-(--space-1) text-sm text-text-muted">{dateRange}</p>
    <p className="mt-(--space-3) text-md text-text-muted">{description}</p>
    {technologies.length > 0 ? (
      <ul className="mt-(--space-3) flex flex-wrap gap-(--space-2)">
        {technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-pill bg-surface-tag px-(--space-3) py-(--space-1) text-sm text-navy-700"
          >
            {technology}
          </li>
        ))}
      </ul>
    ) : null}
  </article>
);

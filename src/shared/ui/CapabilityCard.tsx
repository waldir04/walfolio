import type { ReactElement } from 'react';

import { CapabilityIcon, type CapabilityIconName } from '@/shared/ui/CapabilityIcon';
import { StatusTag } from '@/shared/ui/StatusTag';

export type CapabilityCardProps = {
  readonly title: string;
  readonly description: string;
  /** Conceptual icon for the Home capability cards; the product page reuses the card without one. */
  readonly iconName?: CapabilityIconName | null;
  readonly technologies?: readonly string[];
  /** Optional textual state; never color-only. */
  readonly status?: string | null;
};

/**
 * Capability card: optional conceptual icon, H3 title, short description, optional technology tags,
 * and an optional textual state. The height follows its content; no equal height is forced and no
 * proficiency measure exists.
 */
export const CapabilityCard = ({
  title,
  description,
  iconName = null,
  technologies = [],
  status = null,
}: CapabilityCardProps): ReactElement => (
  <article className="flex flex-col rounded-card bg-surface-card-alt p-(--space-6) text-navy-700">
    {iconName === null ? null : <CapabilityIcon name={iconName} />}
    <h3 className="mt-(--space-4) text-h4 font-heading text-navy-800">{title}</h3>
    {status === null ? null : (
      <p className="mt-(--space-3)">
        <StatusTag>{status}</StatusTag>
      </p>
    )}
    <p className="mt-(--space-3) text-md text-text-muted">{description}</p>
    {technologies.length === 0 ? null : (
      <ul className="mt-(--space-4) flex flex-wrap gap-(--space-2)">
        {technologies.map((technology) => (
          <li
            key={technology}
            className="rounded-pill bg-surface-tag px-(--space-3) py-(--space-1) text-sm text-navy-700"
          >
            {technology}
          </li>
        ))}
      </ul>
    )}
  </article>
);

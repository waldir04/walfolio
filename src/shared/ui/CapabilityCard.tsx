import type { ReactElement } from 'react';

import { AssetSlot, type AssetView } from './AssetSlot';

export type CapabilityCardProps = {
  readonly title: string;
  readonly description: string;
  readonly icon: AssetView | null;
};

/**
 * Capability card: H3 title, short description, optional decorative icon. No fixed height and no
 * proficiency measure.
 */
export const CapabilityCard = ({ title, description, icon }: CapabilityCardProps): ReactElement => (
  <article className="flex h-full flex-col rounded-card bg-surface-card-alt p-(--space-6) text-navy-700">
    {icon ? <AssetSlot asset={icon} className="mb-(--space-4) w-(--space-8)" /> : null}
    <h3 className="text-h4 font-heading text-navy-800">{title}</h3>
    <p className="mt-(--space-3) text-md text-text-muted">{description}</p>
  </article>
);

import { Blocks, Code2, Gauge, Layers, TestTube, Workflow } from 'lucide-react';
import type { ReactElement } from 'react';

/**
 * The six owner-approved conceptual capability icons. The union is shared with the content model
 * and the capability card; only these names and only these six lucide glyphs are imported, so the
 * bundle stays tree-shaken. Icons are decorative: the category title carries the meaning.
 */
export type CapabilityIconName =
  'code-2' | 'blocks' | 'workflow' | 'test-tube' | 'gauge' | 'layers';

const iconMap = {
  'code-2': Code2,
  blocks: Blocks,
  workflow: Workflow,
  'test-tube': TestTube,
  gauge: Gauge,
  layers: Layers,
} as const;

export type CapabilityIconProps = {
  readonly name: CapabilityIconName;
  readonly className?: string;
};

/** A uniform, soft-surface icon container using existing semantic tokens. */
export const CapabilityIcon = ({ name, className }: CapabilityIconProps): ReactElement => {
  const Icon = iconMap[name];

  return (
    <span
      aria-hidden="true"
      data-capability-icon={name}
      className={
        className ??
        'inline-flex h-(--space-9) w-(--space-9) items-center justify-center rounded-media bg-surface-pale-teal text-teal-primary'
      }
    >
      <Icon aria-hidden="true" focusable="false" className="h-(--space-5) w-(--space-5)" />
    </span>
  );
};

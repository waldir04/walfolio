import type { ReactElement } from 'react';

import { RevealBoundary } from '@/features/section-motion';
import { useMessages } from '@/shared/i18n/locale';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import type {
  ArchitectureDiagramView,
  TechnicalGroupView,
  TechnicalItemView,
} from '../../model/presenters';

import { ArchitectureDiagram } from './ArchitectureDiagram';

export type ProductTechnicalProps = {
  readonly heading: string;
  readonly groups: readonly TechnicalGroupView[];
  readonly architecture?: ArchitectureDiagramView | null;
};

const TechnologyItems = ({
  items,
}: {
  readonly items: readonly TechnicalItemView[];
}): ReactElement => (
  <ul className="mt-(--space-3) flex flex-wrap gap-(--space-2)">
    {items.flatMap((item) =>
      item.label
        .split(',')
        .map((segment) => segment.trim())
        .filter((segment) => segment.length > 0)
        .map((label, index) => (
          <li
            key={`${item.id}-${index}`}
            data-technology-badge="true"
            className="rounded-pill bg-surface-tag px-(--space-3) py-(--space-1) text-sm break-words text-navy-700"
          >
            {label}
          </li>
        )),
    )}
  </ul>
);

const TechnologyColumn = ({ group }: { readonly group: TechnicalGroupView }): ReactElement => (
  <div className="flex min-w-0 flex-col">
    {group.categories.length > 0 ? (
      <div className="mt-(--space-4) flex flex-col gap-(--space-5)">
        {group.categories.map((category) => (
          <div key={category.key}>
            <p className="text-xs font-nav tracking-wide text-text-muted uppercase">
              {category.label}
            </p>
            <TechnologyItems items={category.items} />
          </div>
        ))}
      </div>
    ) : (
      <TechnologyItems items={group.items} />
    )}
  </div>
);

const ArchitectureColumn = ({
  group,
  diagram,
}: {
  readonly group: TechnicalGroupView | undefined;
  readonly diagram: ArchitectureDiagramView | null;
}): ReactElement => (
  <div className="flex min-w-0 flex-col gap-(--space-4)">
    {group === undefined
      ? null
      : group.items.map((item) => (
          <div key={item.id} className="flex flex-col gap-(--space-2)">
            {item.label === group.label ? null : (
              <h4 className="text-h6 font-heading text-navy-800">{item.label}</h4>
            )}
            {item.body === null ? null : (
              <p className="max-w-(--layout-faq-measure) text-md text-navy-700">{item.body}</p>
            )}
          </div>
        ))}
    {diagram === null ? null : <ArchitectureDiagram diagram={diagram} />}
  </div>
);

/**
 * Technical region presented as two balanced editorial columns: Technology on the left and
 * Architecture on the right, side by side from `md` and stacked with Technology first on smaller
 * screens. Technology groups approved records by concise categories and renders each approved
 * comma-separated segment as one badge. Architecture pairs the approved narrative with the optional
 * accessible diagram. The challenge kind is retained in the model but never rendered here.
 */
export const ProductTechnical = ({
  heading,
  groups,
  architecture = null,
}: ProductTechnicalProps): ReactElement => {
  const messages = useMessages();
  const technology = groups.find((group) => group.kind === 'stack');
  const architectureGroup = groups.find((group) => group.kind === 'architecture');
  const hasArchitecture = architectureGroup !== undefined || architecture !== null;
  const twoColumns = technology !== undefined && hasArchitecture;

  return (
    <SectionShell
      id="technical"
      labelledBy="technical-heading"
      surface="white"
      topBoundary="diagonal"
    >
      <RevealBoundary sectionKey="technical" recipe="stagger">
        <SectionHeader headingId="technical-heading" heading={heading} variant="split" />
        <div
          data-technical-layout={twoColumns ? 'two-column' : 'single-column'}
          className={`mt-(--space-6) grid items-start gap-(--layout-grid-gap-lg) ${
            twoColumns ? 'md:grid-cols-2' : ''
          }`}
        >
          {technology === undefined ? null : (
            <div
              role="group"
              aria-labelledby="technical-stack-label"
              data-technical-column="technology"
              className="min-w-0"
            >
              <h3 id="technical-stack-label" className="text-h4 font-heading text-navy-800">
                {technology.label}
              </h3>
              <TechnologyColumn group={technology} />
            </div>
          )}
          {hasArchitecture ? (
            <div
              role="group"
              aria-labelledby="technical-architecture-label"
              data-technical-column="architecture"
              className="min-w-0"
            >
              <h3 id="technical-architecture-label" className="text-h4 font-heading text-navy-800">
                {architectureGroup?.label ?? messages.product.technicalKinds.architecture}
              </h3>
              <ArchitectureColumn group={architectureGroup} diagram={architecture} />
            </div>
          ) : null}
        </div>
      </RevealBoundary>
    </SectionShell>
  );
};

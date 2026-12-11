import type { ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { splitParagraphs } from '@/shared/lib/paragraphs';
import { AssetSlot } from '@/shared/ui/AssetSlot';
import { Disclosure } from '@/shared/ui/Disclosure';

import type { EmployerView } from '../../../model/presenters';
import { ProjectCard } from './ProjectCard';

export type EmployerCardProps = {
  readonly employer: EmployerView;
};

/**
 * Employer-level disclosure. Organization, role title, and any documented location/date stay
 * visible while collapsed. Globant is the only employer with project sub-levels; non-Globant
 * employers expand to role details only.
 */
export const EmployerCard = ({ employer }: EmployerCardProps): ReactElement => {
  const messages = useMessages();
  const paragraphs = employer.description === null ? [] : splitParagraphs(employer.description);

  return (
    <Disclosure
      id={`employer-panel-${employer.id}`}
      label={employer.organization}
      expandLabel={messages.common.viewDetails}
      collapseLabel={messages.common.hideDetails}
      className="rounded-card border border-solid border-border-subtle bg-(--surface-section-white) p-(--space-6)"
      activeClassName="ring-1 ring-inset ring-teal-primary shadow-small"
      summary={
        <div className="flex flex-col gap-(--space-2)">
          <div className="flex items-center gap-(--space-3)">
            {employer.mark === null ? null : (
              <AssetSlot asset={employer.mark} className="w-(--space-7)" />
            )}
            <p className="text-xs font-nav tracking-wide text-text-muted uppercase">
              {employer.organization}
            </p>
          </div>
          <h3 className="text-h4 font-heading text-navy-800">{employer.title}</h3>
          {employer.location === null && employer.dateRange === null ? null : (
            <div
              data-experience-metadata="true"
              className="flex flex-wrap items-center gap-x-(--space-3) gap-y-(--space-1) text-sm text-text-muted"
            >
              {employer.location === null ? null : <span>{employer.location}</span>}
              {employer.dateRange === null ? null : (
                <span className="tabular-nums">{employer.dateRange}</span>
              )}
            </div>
          )}
        </div>
      }
    >
      <div className="flex flex-col gap-(--space-4)">
        {paragraphs.length === 0 ? null : (
          <div className="flex flex-col gap-(--space-2)">
            {paragraphs.map((paragraph, index) => (
              <p key={index} className="max-w-(--layout-faq-measure) text-md text-text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        )}
        {employer.technologies.length > 0 ? (
          <ul className="flex flex-wrap gap-(--space-2)">
            {employer.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-pill bg-surface-tag px-(--space-3) py-(--space-1) text-sm text-navy-700"
              >
                {technology}
              </li>
            ))}
          </ul>
        ) : null}
        {employer.projects.length > 0 ? (
          <ul className="flex flex-col">
            {employer.projects.map((project) => (
              <li key={project.id}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Disclosure>
  );
};

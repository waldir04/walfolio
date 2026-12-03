import type { ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { Disclosure } from '@/shared/ui/Disclosure';

import type { ProjectView } from '../../../model/presenters';
import { AchievementItem } from './AchievementItem';

export type ProjectCardProps = {
  readonly project: ProjectView;
};

/**
 * Globant client engagement. The client name stays visible while collapsed; context, period,
 * technologies, responsibilities, and independently disclosed achievements render when expanded.
 */
export const ProjectCard = ({ project }: ProjectCardProps): ReactElement => {
  const messages = useMessages();

  return (
    <Disclosure
      id={`project-panel-${project.id}`}
      label={project.client}
      expandLabel={messages.common.viewDetails}
      collapseLabel={messages.common.hideDetails}
      className="rounded-card bg-(--surface-section-white) p-(--space-5)"
      summary={<h4 className="text-h5 font-heading text-navy-800">{project.client}</h4>}
    >
      <div className="flex flex-col gap-(--space-3)">
        {project.context === null ? null : (
          <p className="text-md text-text-muted">{project.context}</p>
        )}
        {project.dateRange === null ? null : (
          <p className="text-sm text-text-muted">{project.dateRange}</p>
        )}
        {project.responsibilities === null ? null : (
          <p className="text-md text-text-muted">{project.responsibilities}</p>
        )}
        {project.technologies.length > 0 ? (
          <ul className="flex flex-wrap gap-(--space-2)">
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-pill bg-surface-tag px-(--space-3) py-(--space-1) text-sm text-navy-700"
              >
                {technology}
              </li>
            ))}
          </ul>
        ) : null}
        {project.achievements.length > 0 ? (
          <ul className="flex flex-col gap-(--space-3)">
            {project.achievements.map((achievement) => (
              <li key={achievement.id}>
                <AchievementItem achievement={achievement} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Disclosure>
  );
};

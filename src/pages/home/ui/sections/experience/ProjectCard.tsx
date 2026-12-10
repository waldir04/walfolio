import type { ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { splitParagraphs } from '@/shared/lib/paragraphs';
import { Disclosure } from '@/shared/ui/Disclosure';

import type { ProjectView } from '../../../model/presenters';
import { AchievementItem } from './AchievementItem';

export type ProjectCardProps = {
  readonly project: ProjectView;
};

/**
 * Globant client engagement. The client name stays visible while collapsed; context, any documented
 * period, technologies, responsibilities, and independently disclosed achievements render when
 * expanded. Multi-paragraph copy renders as paragraph blocks.
 */
export const ProjectCard = ({ project }: ProjectCardProps): ReactElement => {
  const messages = useMessages();
  const contextParagraphs = project.context === null ? [] : splitParagraphs(project.context);
  const responsibilityParagraphs =
    project.responsibilities === null ? [] : splitParagraphs(project.responsibilities);

  return (
    <Disclosure
      id={`project-panel-${project.id}`}
      label={project.client}
      expandLabel={messages.common.viewDetails}
      collapseLabel={messages.common.hideDetails}
      className="ms-(--space-4) rounded-card border border-solid border-border-subtle bg-surface-subtle px-(--space-5) pt-(--space-5) pb-(--space-2)"
      activeClassName="ring-1 ring-inset ring-teal-primary shadow-small"
      summary={<h4 className="text-h5 font-heading text-navy-800">{project.client}</h4>}
    >
      <div className="flex flex-col gap-(--space-3) pb-(--space-3)">
        {contextParagraphs.length === 0 ? null : (
          <div className="flex flex-col gap-(--space-2)">
            {contextParagraphs.map((paragraph, index) => (
              <p key={index} className="max-w-(--layout-faq-measure) text-md text-text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        )}
        {project.dateRange === null ? null : (
          <p className="text-sm text-text-muted">{project.dateRange}</p>
        )}
        {responsibilityParagraphs.length === 0 ? null : (
          <div className="flex flex-col gap-(--space-2)">
            {responsibilityParagraphs.map((paragraph, index) => (
              <p key={index} className="max-w-(--layout-faq-measure) text-md text-text-muted">
                {paragraph}
              </p>
            ))}
          </div>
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

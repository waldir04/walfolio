import type { ReactElement } from 'react';

import { ExternalLinkIcon, GitHubIcon, GlobeIcon } from '@/shared/ui/icons';

import type { ProjectLinkCardView } from '../../model/presenters';

export type ProductLinkCardProps = ProjectLinkCardView;

/**
 * One approved project link rendered as a whole-card native link. The accessible name carries the
 * card label, viewed project, and new-context wording; the visible description is referenced once
 * with `aria-describedby`. The destination icon and external indicator are decorative.
 */
export const ProductLinkCard = ({
  id,
  cardLabel,
  description,
  href,
  external,
  newContext,
  icon,
  accessibleName,
}: ProductLinkCardProps): ReactElement => {
  const opensNewContext = external && newContext;
  const descriptionId = `${id}-description`;

  return (
    <a
      href={href}
      aria-label={accessibleName}
      {...(description === null ? {} : { 'aria-describedby': descriptionId })}
      data-project-link-card="true"
      className="flex min-h-(--layout-target-min) flex-col rounded-card border border-solid border-border-subtle bg-(--surface-section-white) p-(--space-5) text-navy-800 shadow-small no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-primary"
      {...(opensNewContext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(external ? { 'data-external': 'true' } : {})}
    >
      <span className="flex items-center gap-(--space-3)">
        <span aria-hidden="true" className="text-navy-700">
          {icon === 'github' ? (
            <GitHubIcon />
          ) : icon === 'globe' ? (
            <GlobeIcon />
          ) : (
            <ExternalLinkIcon />
          )}
        </span>
        <span className="font-nav text-lg text-navy-800">{cardLabel}</span>
        <span aria-hidden="true" className="ml-auto text-text-muted">
          <ExternalLinkIcon />
        </span>
      </span>
      {description === null ? null : (
        <span id={descriptionId} className="mt-(--space-2) block text-md text-text-muted">
          {description}
        </span>
      )}
    </a>
  );
};

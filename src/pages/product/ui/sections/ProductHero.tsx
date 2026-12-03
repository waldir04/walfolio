import type { MouseEventHandler, ReactElement } from 'react';

import type { LinkView } from '@/shared/ui/ButtonLink';
import { AssetSlot } from '@/shared/ui/AssetSlot';
import { SectionShell } from '@/shared/ui/SectionShell';
import { StatusTag } from '@/shared/ui/StatusTag';

import type { ReviewStatus } from '../../model/pageView';
import type { IntroductionView } from '../../model/presenters';

export type ProductHeroProps = {
  readonly view: IntroductionView;
  readonly backLink: LinkView;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
  /** Review-only representative status marker; never supplied by production. */
  readonly reviewStatus?: ReviewStatus | null;
};

/**
 * Introduction: the back link is the first interactive element inside `main`, followed by the
 * product H1, textual status, one-sentence description, problem, optional audience, and at most
 * one approved visual. Missing approved fields render nothing.
 */
export const ProductHero = ({
  view,
  backLink,
  onNavigate,
  reviewStatus = null,
}: ProductHeroProps): ReactElement => (
  <SectionShell id="introduction" labelledBy="product-name" surface="light" topBoundary="straight">
    <div className="flex flex-col gap-(--space-6)">
      <a
        href={backLink.href}
        onClick={onNavigate}
        className="inline-flex min-h-(--layout-target-min) w-fit items-center font-nav text-navy-800 underline"
      >
        {backLink.label}
      </a>
      <div className="grid gap-(--layout-grid-gap-lg) md:grid-cols-2">
        <div className="flex flex-col gap-(--space-4)">
          <div className="flex flex-wrap items-center gap-(--space-4)">
            <h1 id="product-name" className="text-h1-mobile font-heading text-navy-800 md:text-h1">
              {view.name}
            </h1>
            {view.status ? <StatusTag>{view.status}</StatusTag> : null}
            {reviewStatus === null ? null : (
              <span
                data-review-status="true"
                className="inline-flex flex-wrap items-center gap-(--space-2) rounded-pill border border-dashed border-magenta-accent px-(--space-3) py-(--space-1) text-sm text-magenta-accent"
              >
                <span>{reviewStatus.label}</span>
                <span className="font-nav">({reviewStatus.marker})</span>
              </span>
            )}
          </div>
          {view.description ? <p className="text-lg text-text-muted">{view.description}</p> : null}
          {view.problem ? <p className="text-md text-navy-700">{view.problem}</p> : null}
          {view.audience ? <p className="text-md text-text-muted">{view.audience}</p> : null}
        </div>
        {view.media ? (
          <figure className="flex flex-col gap-(--space-2)">
            <AssetSlot asset={view.media.asset} />
            {view.media.caption ? (
              <figcaption className="text-sm text-text-muted">{view.media.caption}</figcaption>
            ) : null}
          </figure>
        ) : null}
      </div>
    </div>
  </SectionShell>
);

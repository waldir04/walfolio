import type { MouseEventHandler, ReactElement } from 'react';

import { AssetSlot } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { ArrowLeftIcon } from '@/shared/ui/icons';
import { useMessages } from '@/shared/i18n/locale';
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
 * Introduction editorial hierarchy: a back link with a decorative leading arrow, one H1, the
 * visually dominant main description, The Challenge secondary block, and an optional Who It's For
 * block. Missing approved fields render nothing, including their headings and wrapping.
 */
export const ProductHero = ({
  view,
  backLink,
  onNavigate,
  reviewStatus = null,
}: ProductHeroProps): ReactElement => {
  const messages = useMessages();

  return (
    <SectionShell
      id="introduction"
      labelledBy="product-name"
      surface="light"
      topBoundary="straight"
    >
      <div className="flex flex-col gap-(--space-6)">
        <a
          href={backLink.href}
          onClick={onNavigate}
          className="inline-flex min-h-(--layout-target-min) w-fit items-center gap-(--space-2) font-nav text-navy-800 underline"
        >
          <ArrowLeftIcon />
          <span>{backLink.label}</span>
        </a>
        <div className="grid gap-(--layout-grid-gap-lg) md:grid-cols-2">
          <div className="flex flex-col gap-(--space-4)">
            <div className="flex flex-wrap items-center gap-(--space-4)">
              <h1
                id="product-name"
                className="text-h1-mobile font-heading text-navy-800 md:text-h1"
              >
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
            {view.description ? (
              <p className="max-w-(--layout-faq-measure) text-xl text-navy-800">
                {view.description}
              </p>
            ) : null}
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
        {view.problem ? (
          <div className="flex flex-col gap-(--space-2)">
            <h2 className="text-h4 font-heading text-navy-800">
              {messages.product.challengeHeading}
            </h2>
            <p className="max-w-(--layout-faq-measure) text-md text-navy-700">{view.problem}</p>
          </div>
        ) : null}
        {view.audience ? (
          <div className="flex flex-col gap-(--space-2)">
            <h2 className="text-h4 font-heading text-navy-800">
              {messages.product.audienceHeading}
            </h2>
            <p className="max-w-(--layout-faq-measure) text-md text-text-muted">{view.audience}</p>
          </div>
        ) : null}
      </div>
    </SectionShell>
  );
};

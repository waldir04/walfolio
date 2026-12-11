import type { MouseEventHandler, ReactElement, ReactNode } from 'react';

import { HeroGroup, HeroSequence, productHeroGroupIndices } from '@/features/section-motion';
import { parseAudience } from '@/shared/lib/audience';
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
 *
 * The content is composed in the product's mount-time hero sequence: back link, title, metadata,
 * and portrait. Group indices collapse when a group is absent so no empty stagger step is created.
 */
export const ProductHero = ({
  view,
  backLink,
  onNavigate,
  reviewStatus = null,
}: ProductHeroProps): ReactElement => {
  const messages = useMessages();
  const indices = productHeroGroupIndices({
    hasDescription: view.description !== null && view.description !== '',
    hasSupporting: view.problem !== null || view.audience !== null,
    hasPortrait: view.media !== null,
  });
  const descriptionOwnsMetadata = view.description !== null && view.description !== '';
  const supportingMetadataIndex = descriptionOwnsMetadata ? null : indices.metadata;

  const problem = view.problem ? (
    <div className="flex flex-col gap-(--space-2)">
      <h2 className="text-h4 font-heading text-navy-800">{messages.product.challengeHeading}</h2>
      <p className="max-w-(--layout-faq-measure) text-md text-navy-700">{view.problem}</p>
    </div>
  ) : null;
  const audienceSegments = view.audience === null ? [] : parseAudience(view.audience);
  const audience =
    audienceSegments.length === 0 ? null : (
      <div
        data-audience-block="true"
        className="flex max-w-(--layout-faq-measure) flex-col gap-(--space-2)"
      >
        <h2 className="text-h4 font-heading text-navy-800">{messages.product.audienceHeading}</h2>
        <div className="flex flex-col gap-(--space-3) text-md text-text-muted">
          {audienceSegments.map((segment, index) =>
            segment.kind === 'paragraph' ? (
              <p key={`paragraph-${index}`}>{segment.text}</p>
            ) : (
              <ul
                key={`list-${index}`}
                className="flex list-disc flex-col gap-(--space-2) pl-(--space-5) marker:text-teal-primary"
              >
                {segment.items.map((item, itemIndex) => (
                  <li key={`${itemIndex}-${item.slice(0, 24)}`}>{item}</li>
                ))}
              </ul>
            ),
          )}
        </div>
      </div>
    );

  const wrapSupporting = (content: ReactNode, index: number | null): ReactNode =>
    index === null ? (
      content
    ) : (
      <HeroGroup index={index} name="metadata">
        {content}
      </HeroGroup>
    );

  return (
    <SectionShell
      id="introduction"
      labelledBy="product-name"
      surface="light"
      topBoundary="straight"
    >
      <HeroSequence>
        <div className="flex flex-col gap-(--space-6)">
          <HeroGroup index={indices.actions} name="actions">
            <a
              href={backLink.href}
              onClick={onNavigate}
              className="inline-flex min-h-(--layout-target-min) w-fit items-center gap-(--space-2) font-nav text-navy-800 underline"
            >
              <ArrowLeftIcon />
              <span>{backLink.label}</span>
            </a>
          </HeroGroup>
          <div className="grid gap-(--layout-grid-gap-lg) md:grid-cols-2">
            <div className="flex flex-col gap-(--space-4)">
              <HeroGroup index={indices.title} name="title">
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
              </HeroGroup>
              {view.description && indices.metadata !== null ? (
                <HeroGroup index={indices.metadata} name="metadata">
                  <p className="max-w-(--layout-faq-measure) text-xl text-navy-800">
                    {view.description}
                  </p>
                </HeroGroup>
              ) : null}
            </div>
            {view.media && indices.portrait !== null ? (
              <HeroGroup index={indices.portrait} name="portrait" variant="fade-scale">
                <figure className="flex flex-col gap-(--space-2)">
                  <AssetSlot asset={view.media.asset} />
                  {view.media.caption ? (
                    <figcaption className="text-sm text-text-muted">
                      {view.media.caption}
                    </figcaption>
                  ) : null}
                </figure>
              </HeroGroup>
            ) : null}
          </div>
          {problem === null ? null : wrapSupporting(problem, supportingMetadataIndex)}
          {audience === null
            ? null
            : wrapSupporting(audience, problem === null ? supportingMetadataIndex : null)}
        </div>
      </HeroSequence>
    </SectionShell>
  );
};

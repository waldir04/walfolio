import type { MouseEventHandler, ReactElement } from 'react';

import { HeroReveal } from '@/features/section-motion';
import { AssetSlot, type AssetView } from '@/shared/ui/AssetSlot';
import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { SectionShell } from '@/shared/ui/SectionShell';
import { GitHubIcon } from '@/shared/ui/icons';

export type HeroSectionProps = {
  readonly headline: string;
  readonly paragraphs: readonly string[];
  readonly primary: LinkView;
  readonly secondary: LinkView;
  readonly github: LinkView;
  readonly portrait: AssetView;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Hero: the page's only H1, both approved paragraphs, the two in-page actions, a discreet GitHub
 * social link, and the personal portrait as the only visual. Desktop text-left/portrait-right;
 * narrower widths stack text first. The mount-time Hero sequence is the only approved exception to
 * the scroll-reveal contract.
 */
export const HeroSection = ({
  headline,
  paragraphs,
  primary,
  secondary,
  github,
  portrait,
  onNavigate,
}: HeroSectionProps): ReactElement => {
  const body =
    paragraphs.length === 0 ? null : (
      <div className="mt-(--space-4) flex flex-col gap-(--space-3)">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-lg text-text-muted">
            {paragraph}
          </p>
        ))}
      </div>
    );

  return (
    <SectionShell id="top" labelledBy="top-heading" surface="light" topBoundary="straight">
      <HeroReveal
        heading={
          <h1 id="top-heading" className="text-h1-mobile font-heading text-navy-800 md:text-h1">
            {headline}
          </h1>
        }
        {...(body === null ? {} : { body })}
        actions={
          <>
            <div
              data-hero-actions="true"
              className="mt-(--space-6) grid w-full auto-rows-fr grid-cols-1 gap-(--space-3) sm:w-max sm:max-w-full sm:grid-cols-2"
            >
              <ButtonLink
                {...primary}
                variant="primary-accessible"
                className="w-full justify-center text-center"
                onClick={onNavigate}
              />
              <ButtonLink
                {...secondary}
                variant="secondary"
                className="w-full justify-center text-center"
                onClick={onNavigate}
              />
            </div>
            <a
              href={github.href}
              aria-label={github.label}
              data-hero-github="true"
              className="mt-(--space-4) inline-flex min-h-(--layout-target-min) items-center gap-(--space-2) rounded-pill bg-surface-pale-teal px-(--space-4) font-nav text-teal-primary"
              {...(github.external && github.newContext
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <GitHubIcon className="h-(--space-5) w-(--space-5)" />
              <span>{github.label}</span>
            </a>
          </>
        }
        portrait={
          <div data-hero-visuals="true">
            <AssetSlot asset={portrait} loading="eager" />
          </div>
        }
      />
    </SectionShell>
  );
};

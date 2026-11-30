import type { MouseEventHandler, ReactElement } from 'react';

import { AssetSlot, type AssetView } from '@/shared/ui/AssetSlot';
import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { PendingContent } from '@/shared/ui/PendingContent';
import { SectionShell } from '@/shared/ui/SectionShell';

export type HeroSectionProps = {
  readonly headline: string;
  /** The H1 is a provisional A-010 identity label until approved hero copy (OQ-09) lands. */
  readonly headlineProvisional: boolean;
  readonly eyebrow: string | null;
  readonly paragraph: string | null;
  readonly primary: LinkView;
  readonly secondary: LinkView;
  readonly portrait: AssetView;
  readonly brush: AssetView | null;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/** Hero: the page's only H1, two actions, and a portrait/decoration slot. */
export const HeroSection = ({
  headline,
  headlineProvisional,
  eyebrow,
  paragraph,
  primary,
  secondary,
  portrait,
  brush,
  onNavigate,
}: HeroSectionProps): ReactElement => (
  <SectionShell id="top" labelledBy="top-heading" surface="light" topBoundary="straight">
    <div className="grid items-center gap-(--layout-grid-gap-lg) md:grid-cols-2">
      <div>
        {eyebrow ? (
          <p className="mb-(--space-3) text-sm font-nav tracking-wide text-navy-700 uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1
          id="top-heading"
          data-provisional={headlineProvisional ? 'true' : undefined}
          className="text-h1-mobile font-heading text-navy-800 md:text-h1"
        >
          {headline}
        </h1>
        <div className="mt-(--space-4)">
          {paragraph ? (
            <p className="text-lg text-text-muted">{paragraph}</p>
          ) : (
            <PendingContent id="hero-copy" />
          )}
        </div>
        <div className="mt-(--space-6) flex flex-wrap gap-(--space-3)">
          <ButtonLink {...primary} variant="primary-accessible" onClick={onNavigate} />
          <ButtonLink {...secondary} variant="secondary" onClick={onNavigate} />
        </div>
      </div>
      <div>
        <AssetSlot asset={portrait} loading="eager" />
        {brush ? <AssetSlot asset={brush} className="mt-(--space-3) w-(--space-9)" /> : null}
      </div>
    </div>
  </SectionShell>
);

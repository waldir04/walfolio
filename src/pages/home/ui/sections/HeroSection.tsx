import type { MouseEventHandler, ReactElement } from 'react';

import { AssetSlot, type AssetView } from '@/shared/ui/AssetSlot';
import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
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
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/** Hero: the page's only H1, two actions, and the personal portrait as the only visual. */
export const HeroSection = ({
  headline,
  headlineProvisional,
  eyebrow,
  paragraph,
  primary,
  secondary,
  portrait,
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
        {paragraph === null ? null : (
          <div className="mt-(--space-4)">
            <p className="text-lg text-text-muted">{paragraph}</p>
          </div>
        )}
        <div className="mt-(--space-6) flex flex-col gap-(--space-3) sm:flex-row sm:flex-wrap">
          <ButtonLink
            {...primary}
            variant="primary-accessible"
            className="w-full sm:w-auto"
            onClick={onNavigate}
          />
          <ButtonLink
            {...secondary}
            variant="secondary"
            className="w-full sm:w-auto"
            onClick={onNavigate}
          />
        </div>
      </div>
      <div data-hero-visuals="true">
        <AssetSlot asset={portrait} loading="eager" />
      </div>
    </div>
  </SectionShell>
);

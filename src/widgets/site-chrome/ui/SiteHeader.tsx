import type { MouseEventHandler, ReactElement } from 'react';

import { LanguageSwitcher } from '@/features/language-switcher';
import { MobileNav, type MobileNavLabels } from '@/features/site-navigation';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { Container } from '@/shared/ui/Container';

export type SiteHeaderProps = {
  readonly brand: LinkView;
  readonly links: readonly LinkView[];
  readonly contactCta: LinkView;
  readonly navLabel: string;
  readonly menuLabels: MobileNavLabels;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Header banner: one primary `<nav>` with the brand, the five registry-driven destinations, and
 * the Contact CTA. The language switcher sits outside the nav and the disclosure so it stays
 * visible at every width. No commerce or unrelated link.
 */
export const SiteHeader = ({
  brand,
  links,
  contactCta,
  navLabel,
  menuLabels,
  onNavigate,
}: SiteHeaderProps): ReactElement => (
  <header id="header" className="bg-(--surface-section-white)">
    <Container>
      <div className="flex items-center justify-between gap-(--space-4) py-(--space-4)">
        <nav aria-label={navLabel} className="flex flex-1 items-center gap-(--space-5)">
          <a
            href={brand.href}
            onClick={onNavigate}
            className="inline-flex min-h-(--layout-target-min) items-center font-heading text-h4 text-navy-800"
          >
            {brand.label}
          </a>
          <MobileNav
            navId="primary-navigation"
            links={links}
            contactCta={contactCta}
            labels={menuLabels}
            onNavigate={onNavigate}
          />
        </nav>
        <LanguageSwitcher />
      </div>
    </Container>
  </header>
);

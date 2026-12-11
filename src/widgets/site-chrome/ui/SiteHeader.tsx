import type { MouseEventHandler, ReactElement } from 'react';

import { LanguageSwitcher } from '@/features/language-switcher';
import { HOVER_LIFT_CLASS } from '@/features/section-motion';
import { MobileNav, useMenuDialog, type MobileNavLabels } from '@/features/site-navigation';
import type { LanguageLinks } from '@/shared/config/site';
import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { Container } from '@/shared/ui/Container';

export type SiteHeaderProps = {
  readonly brand: LinkView;
  readonly links: readonly LinkView[];
  readonly contactCta: LinkView;
  readonly navLabel: string;
  readonly menuLabels: MobileNavLabels;
  /** Paired EN/ES URLs; production entries supply them so the selector is a real link. */
  readonly languageLinks?: LanguageLinks;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Header banner: one primary `<nav>` with the brand, the four section destinations, and the single
 * desktop Contact CTA. Below the desktop breakpoint the flag-plus-code language selector sits
 * immediately left of the hamburger/X trigger, and the same destinations and CTA move into the
 * native modal overlay. The header language switcher is hidden while that overlay is open so the
 * overlay top-bar selector is the only language control.
 */
export const SiteHeader = ({
  brand,
  links,
  contactCta,
  navLabel,
  menuLabels,
  languageLinks,
  onNavigate,
}: SiteHeaderProps): ReactElement => {
  const menu = useMenuDialog();

  return (
    <header id="header" className="bg-(--surface-section-white)">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-(--space-4) py-(--space-4)">
          <nav aria-label={navLabel} className="flex min-w-0 flex-1 items-center gap-(--space-5)">
            <a
              href={brand.href}
              onClick={onNavigate}
              data-header-brand="true"
              className="inline-flex min-h-(--layout-target-min) items-center font-heading text-h4 text-navy-800"
            >
              {brand.label}
            </a>
            <ul
              data-desktop-nav="true"
              className="hidden items-center gap-(--space-5) desktop:flex"
            >
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={onNavigate}
                    className={`${HOVER_LIFT_CLASS} inline-flex min-h-(--layout-target-min) items-center px-(--space-2) font-nav text-navy-800`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="hidden desktop:block">
              <ButtonLink {...contactCta} variant="primary-accessible" onClick={onNavigate} />
            </div>
          </nav>
          <div className="flex items-center gap-(--space-2)">
            {menu.isOpen ? null : (
              <LanguageSwitcher
                {...(languageLinks === undefined ? {} : { links: languageLinks })}
              />
            )}
            <MobileNav
              navId="mobile-menu-dialog"
              links={links}
              contactCta={contactCta}
              labels={menuLabels}
              menu={menu}
              {...(languageLinks === undefined ? {} : { languageLinks })}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </Container>
    </header>
  );
};

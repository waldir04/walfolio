import type { MouseEventHandler, ReactElement } from 'react';

import { getMessage, type Locale } from '@/shared/i18n/messages';
import { useLocale, useMessages } from '@/shared/i18n/locale';
import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { Container } from '@/shared/ui/Container';
import {
  productChromeNavigation,
  SkipLink,
  SiteFooter,
  SiteHeader,
  spanishProductChromeNavigation,
} from '@/widgets/site-chrome';

const noopNavigate: MouseEventHandler<HTMLAnchorElement> = () => undefined;

export type NotFoundPageProps = {
  readonly locale?: Locale;
};

/** Static not-found page: shared chrome, one H1, and a real route back to the portfolio. */
export const NotFoundPage = ({ locale = 'en' }: NotFoundPageProps = {}): ReactElement => {
  const messages = useMessages();
  const { languageLinks } = useLocale();
  const chrome = locale === 'es' ? spanishProductChromeNavigation : productChromeNavigation;
  const homeHref = locale === 'es' ? '/es/' : '/';

  const brandLink: LinkView = {
    id: chrome.brand.id,
    label: getMessage(messages, chrome.brand.labelKey),
    href: chrome.brand.href,
    external: false,
    newContext: false,
  };
  const headerLinks = chrome.header.map((target) => ({
    id: target.id,
    label: getMessage(messages, target.labelKey),
    href: target.href,
    external: false,
    newContext: false,
  }));
  const contactCta: LinkView = {
    id: chrome.headerContact.id,
    label: getMessage(messages, chrome.headerContact.labelKey),
    href: chrome.headerContact.href,
    external: false,
    newContext: false,
  };
  const footerExplore = chrome.footerExplore.map((target) => ({
    id: target.id,
    label: getMessage(messages, target.labelKey),
    href: target.href,
    external: false,
    newContext: false,
  }));
  const homeLink: LinkView = {
    id: 'not-found-home',
    label: getMessage(messages, 'notFound.backToPortfolio'),
    href: homeHref,
    external: false,
    newContext: false,
  };

  return (
    <>
      <SkipLink />
      <SiteHeader
        brand={brandLink}
        links={headerLinks}
        contactCta={contactCta}
        navLabel={getMessage(messages, 'header.navLabel')}
        menuLabels={{
          open: getMessage(messages, 'header.menuOpen'),
          close: getMessage(messages, 'header.menuClose'),
          dialogLabel: getMessage(messages, 'header.menuLabel'),
        }}
        {...(languageLinks === undefined ? {} : { languageLinks })}
        onNavigate={noopNavigate}
      />
      <main
        id="main-content"
        className="bg-(--surface-section-light) py-(--layout-section-padding-y)"
      >
        <Container>
          <div className="flex max-w-(--layout-faq-measure) flex-col gap-(--space-4)">
            <h1 className="text-h1-mobile font-heading text-navy-800 md:text-h1">
              {getMessage(messages, 'notFound.heading')}
            </h1>
            <p className="text-md text-text-muted">
              {getMessage(messages, 'notFound.description')}
            </p>
            <div>
              <ButtonLink {...homeLink} variant="primary-accessible" />
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter
        brand={getMessage(messages, 'header.brand')}
        line={null}
        explore={footerExplore}
        connect={[]}
        legal={null}
        labels={{
          explore: getMessage(messages, 'footer.explore'),
          connect: getMessage(messages, 'footer.connect'),
        }}
        onNavigate={noopNavigate}
      />
    </>
  );
};

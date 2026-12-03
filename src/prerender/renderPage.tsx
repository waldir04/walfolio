import { renderToString } from 'react-dom/server';
import type { ReactElement } from 'react';

import { App } from '@/app/App';
import { HomePage } from '@/pages/home';
import { NotFoundPage } from '@/pages/not-found';
import { ProductPage } from '@/pages/product';
import { resolveProductionPageView } from '@/pages/product/model/pageView';
import {
  getUrlPair,
  languageLinksFor,
  pageMetadata,
  pathForLocale,
  type PageKey,
  type UrlPairId,
} from '@/shared/config/site';
import { resolveMessages } from '@/shared/i18n/es';
import type { Locale } from '@/shared/i18n/messages';

export type PrerenderPairId = Extract<UrlPairId, 'home' | 'walday' | 'walplay' | 'notFound'>;

const metadataKey = (pairId: PrerenderPairId, locale: Locale): PageKey => {
  if (pairId === 'home') {
    return locale === 'es' ? 'homeEs' : 'home';
  }

  if (pairId === 'walday') {
    return locale === 'es' ? 'waldayEs' : 'walday';
  }

  if (pairId === 'walplay') {
    return locale === 'es' ? 'walplayEs' : 'walplay';
  }

  return locale === 'es' ? 'notFoundEs' : 'notFound';
};

const pageFor = (
  pairId: PrerenderPairId,
  locale: Locale,
  messages: ReturnType<typeof resolveMessages>,
): ReactElement => {
  if (pairId === 'home') {
    return <HomePage />;
  }

  if (pairId === 'notFound') {
    return <NotFoundPage locale={locale} />;
  }

  return <ProductPage view={resolveProductionPageView({ productId: pairId, locale, messages })} />;
};

/**
 * Renders one published English or Spanish URL to static HTML with the same resolved view models
 * and messages used by the client entry. `LocaleProvider` metadata effects do not run during SSR,
 * so document metadata is applied by the caller from the same record.
 */
export const renderPageForPath = (pairId: PrerenderPairId, locale: Locale): string => {
  const messages = resolveMessages(locale);
  const pair = getUrlPair(pairId);

  return renderToString(
    <App
      page={pageFor(pairId, locale, messages)}
      metadata={pageMetadata[metadataKey(pairId, locale)]}
      initialLocale={locale}
      languageLinks={languageLinksFor(pair)}
    />,
  );
};

export const prerenderDocumentPath = (pairId: PrerenderPairId, locale: Locale): string =>
  pathForLocale(getUrlPair(pairId), locale);

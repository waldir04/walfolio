import type { ReactElement } from 'react';

import { getProduct } from '@/entities/product';
import { ScrollToTopButton } from '@/features/scroll-to-top';
import { HomePage } from '@/pages/home';
import { pageMetadata, type LanguageLinks, type PageMetadata } from '@/shared/config/site';
import { LocaleProvider, type LocaleOverrides } from '@/shared/i18n/locale';
import type { DeepPartialMessages, Locale, Messages } from '@/shared/i18n/messages';
import type { ProductPublication } from '@/shared/seo';

export type AppProps = {
  readonly page?: ReactElement;
  readonly metadata?: PageMetadata;
  readonly initialLocale?: Locale;
  readonly languageLinks?: LanguageLinks;
  readonly baseUrl?: string | null;
  /** Test-only catalogue overrides for approved fixtures. */
  readonly overrides?: DeepPartialMessages<Messages>;
  /** Development-preview-only catalogue overrides, selected by the active locale. */
  readonly overridesByLocale?: LocaleOverrides;
};

const publicationFor = (metadata: PageMetadata): ProductPublication => {
  if (metadata.pairId === 'walday' || metadata.pairId === 'walplay') {
    return getProduct(metadata.pairId).publication;
  }

  return null;
};

/**
 * Single application composition. The locale provider is the only metadata applier; each page
 * entry supplies its own page element and `PageMetadata` record. Product publication is read from
 * the shared catalog so indexability cannot disagree with the published product set.
 */
export const App = ({
  page,
  metadata = pageMetadata.home,
  initialLocale,
  languageLinks,
  baseUrl,
  overrides,
  overridesByLocale,
}: AppProps): ReactElement => (
  <LocaleProvider
    metadata={metadata}
    productPublication={publicationFor(metadata)}
    {...(initialLocale !== undefined ? { initialLocale } : {})}
    {...(languageLinks !== undefined ? { languageLinks } : {})}
    {...(baseUrl !== undefined ? { baseUrl } : {})}
    {...(overrides !== undefined ? { overrides } : {})}
    {...(overridesByLocale !== undefined ? { overridesByLocale } : {})}
  >
    {page ?? <HomePage />}
    <ScrollToTopButton />
  </LocaleProvider>
);

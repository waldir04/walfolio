import type { ReactElement } from 'react';

import { ScrollToTopButton } from '@/features/scroll-to-top';
import { HomePage } from '@/pages/home';
import {
  pageMetadata,
  type LanguageLinks,
  type PageMetadata,
  type SpanishUrlStrategy,
} from '@/shared/config/site';
import { LocaleProvider, type LocaleOverrides } from '@/shared/i18n/locale';
import type { DeepPartialMessages, Locale, Messages } from '@/shared/i18n/messages';

export type AppProps = {
  readonly page?: ReactElement;
  readonly metadata?: PageMetadata;
  readonly initialLocale?: Locale;
  readonly languageLinks?: LanguageLinks;
  readonly baseUrl?: string | null;
  readonly spanishUrlStrategy?: SpanishUrlStrategy;
  /** Test-only catalogue overrides for approved fixtures. */
  readonly overrides?: DeepPartialMessages<Messages>;
  /** Development-preview-only catalogue overrides, selected by the active locale. */
  readonly overridesByLocale?: LocaleOverrides;
};

/**
 * Single application composition. The locale provider is the only metadata applier; each page
 * entry supplies its own page element and `PageMetadata` record.
 */
export const App = ({
  page,
  metadata = pageMetadata.home,
  initialLocale,
  languageLinks,
  baseUrl,
  spanishUrlStrategy,
  overrides,
  overridesByLocale,
}: AppProps): ReactElement => (
  <LocaleProvider
    metadata={metadata}
    {...(initialLocale !== undefined ? { initialLocale } : {})}
    {...(languageLinks !== undefined ? { languageLinks } : {})}
    {...(baseUrl !== undefined ? { baseUrl } : {})}
    {...(spanishUrlStrategy !== undefined ? { spanishUrlStrategy } : {})}
    {...(overrides !== undefined ? { overrides } : {})}
    {...(overridesByLocale !== undefined ? { overridesByLocale } : {})}
  >
    {page ?? <HomePage />}
    <ScrollToTopButton />
  </LocaleProvider>
);

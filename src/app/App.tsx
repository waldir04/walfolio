import type { ReactElement } from 'react';

import { HomePage } from '@/pages/home';
import { pageMetadata, type PageMetadata, type SpanishUrlStrategy } from '@/shared/config/site';
import { LocaleProvider, type LocaleOverrides } from '@/shared/i18n/locale';
import type { DeepPartialMessages, Messages } from '@/shared/i18n/messages';

export type AppProps = {
  readonly page?: ReactElement;
  readonly metadata?: PageMetadata;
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
  baseUrl,
  spanishUrlStrategy,
  overrides,
  overridesByLocale,
}: AppProps): ReactElement => (
  <LocaleProvider
    metadata={metadata}
    {...(baseUrl !== undefined ? { baseUrl } : {})}
    {...(spanishUrlStrategy !== undefined ? { spanishUrlStrategy } : {})}
    {...(overrides !== undefined ? { overrides } : {})}
    {...(overridesByLocale !== undefined ? { overridesByLocale } : {})}
  >
    {page ?? <HomePage />}
  </LocaleProvider>
);

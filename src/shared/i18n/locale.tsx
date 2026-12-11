import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

import {
  siteConfig,
  pageMetadata,
  type LanguageLinks,
  type PageMetadata,
} from '@/shared/config/site';
import { applyDocumentHead, resolvePageSeo, type ProductPublication } from '@/shared/seo';

import { resolveMessages } from './es';
import type { DeepPartialMessages, Locale, Messages } from './messages';

type LocaleContextValue = {
  readonly locale: Locale;
  readonly setLocale: (locale: Locale) => void;
  readonly messages: Messages;
  readonly languageLinks?: LanguageLinks;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

const EMPTY_OVERRIDES: DeepPartialMessages<Messages> = {};

/** Per-locale catalogue overrides used only by the development review entry. */
export type LocaleOverrides = Readonly<Record<Locale, DeepPartialMessages<Messages>>>;

export type LocaleProviderProps = {
  readonly children: ReactNode;
  readonly initialLocale?: Locale;
  /** The active page's metadata; the provider applies it on mount and every locale change. */
  readonly metadata?: PageMetadata;
  readonly baseUrl?: string | null;
  /** Product catalog publication for product pairs; `null` for home and not-found. */
  readonly productPublication?: ProductPublication;
  /** Paired EN/ES URLs so the language selector can be a real link. */
  readonly languageLinks?: LanguageLinks;
  /** Test-only catalogue overrides (approved fixtures). Production never supplies this. */
  readonly overrides?: DeepPartialMessages<Messages>;
  /** Development-preview-only catalogue overrides, selected by the active locale. */
  readonly overridesByLocale?: LocaleOverrides;
};

/**
 * Holds the active locale in memory (default `en`). It changes no URL, persists nothing, and
 * selects no router; switching only re-resolves the catalogue and the active page metadata. The
 * same pure resolver and head applier are used by the prerender script, so initial and hydrated
 * heads stay identical.
 */
export const LocaleProvider = ({
  children,
  initialLocale = 'en',
  metadata = pageMetadata.home,
  baseUrl = siteConfig.baseUrl,
  productPublication = null,
  languageLinks,
  overrides = EMPTY_OVERRIDES,
  overridesByLocale,
}: LocaleProviderProps): ReactElement => {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const messages = useMemo(
    () => resolveMessages(locale, overridesByLocale?.[locale] ?? overrides),
    [locale, overrides, overridesByLocale],
  );
  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);

  useEffect(() => {
    applyDocumentHead(
      resolvePageSeo({ record: metadata, locale, messages, origin: baseUrl, productPublication }),
    );
  }, [locale, messages, metadata, baseUrl, productPublication]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      messages,
      ...(languageLinks === undefined ? {} : { languageLinks }),
    }),
    [locale, setLocale, messages, languageLinks],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
};

/** Reads the active locale and its resolver; throws outside the provider. */
export const useLocale = (): LocaleContextValue => {
  const context = useContext(LocaleContext);

  if (context === null) {
    throw new Error('useLocale must be used within a LocaleProvider.');
  }

  return context;
};

/** The active locale's resolved message catalogue. */
export const useMessages = (): Messages => useLocale().messages;

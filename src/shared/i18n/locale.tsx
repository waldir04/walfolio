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

import { applyDocumentMetadata } from '@/shared/config/site';

import { resolveMessages } from './es';
import type { Locale, Messages } from './messages';

type LocaleContextValue = {
  readonly locale: Locale;
  readonly setLocale: (locale: Locale) => void;
  readonly messages: Messages;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export type LocaleProviderProps = {
  readonly children: ReactNode;
  readonly initialLocale?: Locale;
};

/**
 * Holds the active locale in memory (default `en`). It changes no URL, persists nothing, and
 * selects no router; switching only re-resolves the catalogue and document metadata.
 */
export const LocaleProvider = ({
  children,
  initialLocale = 'en',
}: LocaleProviderProps): ReactElement => {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const messages = useMemo(() => resolveMessages(locale), [locale]);
  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);

  useEffect(() => {
    applyDocumentMetadata(locale, messages);
  }, [locale, messages]);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, messages }),
    [locale, setLocale, messages],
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

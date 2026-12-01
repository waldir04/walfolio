import { useCallback, useState } from 'react';

import type { Locale } from '@/shared/i18n/messages';

export type UseVideoIntroductionsInput = {
  /** The site locale captured once when the section mounts. */
  readonly initialLanguage: Locale;
};

export type UseVideoIntroductionsResult = {
  readonly language: Locale;
  readonly errors: Readonly<Record<Locale, boolean>>;
  readonly attempt: number;
  readonly playerKey: string;
  readonly showError: boolean;
  readonly selectLanguage: (language: Locale) => void;
  readonly reportError: (language: Locale) => void;
  readonly retry: (language: Locale) => void;
};

const normalizeLocale = (value: Locale): Locale => (value === 'es' ? 'es' : 'en');

const NO_ERRORS: Readonly<Record<Locale, boolean>> = { en: false, es: false };

/**
 * In-memory video-section state: the selected language, per-language media errors, and a retry
 * attempt that remounts the active player. Nothing is persisted to storage, a cookie, or the URL,
 * and later site-locale changes do not override a manual choice.
 */
export const useVideoIntroductions = ({
  initialLanguage,
}: UseVideoIntroductionsInput): UseVideoIntroductionsResult => {
  const [language, setLanguage] = useState<Locale>(() => normalizeLocale(initialLanguage));
  const [errors, setErrors] = useState<Readonly<Record<Locale, boolean>>>(NO_ERRORS);
  const [attempt, setAttempt] = useState(0);

  const selectLanguage = useCallback(
    (next: Locale) => {
      if (next !== language) {
        setLanguage(next);
      }
    },
    [language],
  );

  const reportError = useCallback((version: Locale) => {
    setErrors((current) => (current[version] ? current : { ...current, [version]: true }));
  }, []);

  const retry = useCallback((version: Locale) => {
    setErrors((current) => (current[version] ? { ...current, [version]: false } : current));
    setAttempt((current) => current + 1);
  }, []);

  return {
    language,
    errors,
    attempt,
    playerKey: `${language}-${attempt}`,
    showError: errors[language],
    selectLanguage,
    reportError,
    retry,
  };
};

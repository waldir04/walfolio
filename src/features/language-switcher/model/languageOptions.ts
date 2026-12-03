import type { Locale, TranslationKey } from '@/shared/i18n/messages';

export type LanguageCountry = 'us' | 'es';
export type FlagVariant = 'national' | 'civil';

/**
 * A flag is a UI element, not owner-approval-gated content. It records the verified source and
 * license so the artwork can be audited, and its numeric native aspect ratio so it is never
 * distorted inside the selector slot.
 */
export type FlagAsset = {
  readonly country: LanguageCountry;
  readonly variant: FlagVariant;
  readonly sourceRef: string;
  readonly license: string;
  readonly aspectRatio: number;
};

export type LanguageOption = {
  readonly locale: Locale;
  readonly country: LanguageCountry;
  readonly code: 'EN' | 'ES';
  readonly nameKey: TranslationKey;
  readonly flag: FlagAsset;
};

export type ActiveLanguageOption = LanguageOption & { readonly active: boolean };

const US_FLAG: FlagAsset = {
  country: 'us',
  variant: 'national',
  sourceRef: 'https://commons.wikimedia.org/wiki/File:Flag_of_the_United_States.svg',
  license: 'Public domain',
  aspectRatio: 1.9,
};

const SPAIN_FLAG: FlagAsset = {
  country: 'es',
  variant: 'civil',
  sourceRef: 'https://commons.wikimedia.org/wiki/File:Flag_of_Spain_(civil).svg',
  license: 'Public domain',
  aspectRatio: 1.5,
};

export const languageOptions: readonly [LanguageOption, LanguageOption] = [
  {
    locale: 'en',
    country: 'us',
    code: 'EN',
    nameKey: 'common.languages.en',
    flag: US_FLAG,
  },
  {
    locale: 'es',
    country: 'es',
    code: 'ES',
    nameKey: 'common.languages.es',
    flag: SPAIN_FLAG,
  },
];

/** Resolves the options against the active locale, guaranteeing exactly one active option. */
export const resolveLanguageOptions = (activeLocale: Locale): readonly ActiveLanguageOption[] => {
  const resolved = languageOptions.map((option) => ({
    ...option,
    active: option.locale === activeLocale,
  }));

  assertExactlyOneActive(resolved);

  return resolved;
};

/** Guards the invariant that the selector always reports exactly one active language. */
export const assertExactlyOneActive = (options: readonly ActiveLanguageOption[]): void => {
  const activeCount = options.filter((option) => option.active).length;

  if (activeCount !== 1) {
    throw new Error(`Expected exactly one active language option, received ${activeCount}`);
  }
};

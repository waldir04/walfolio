import type { ReactElement } from 'react';

import type { LanguageLinks } from '@/shared/config/site';
import type { Locale } from '@/shared/i18n/messages';
import { getMessage } from '@/shared/i18n/messages';
import { useLocale } from '@/shared/i18n/locale';
import { cx } from '@/shared/lib/cx';

import { resolveLanguageOptions, type ActiveLanguageOption } from '../model/languageOptions';
import { SpainFlag } from './flags/SpainFlag';
import { UnitedStatesFlag } from './flags/UnitedStatesFlag';

const FlagGlyph = ({ option }: { readonly option: ActiveLanguageOption }): ReactElement =>
  option.flag.country === 'us' ? <UnitedStatesFlag /> : <SpainFlag />;

const optionClasses = (active: boolean): string =>
  cx(
    'inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center gap-(--space-1) rounded-button px-(--space-2) py-(--space-2) font-nav no-underline',
    active ? 'bg-navy-800 text-white' : 'bg-transparent text-navy-800',
  );

const OptionContent = ({
  option,
  label,
}: {
  readonly option: ActiveLanguageOption;
  readonly label: string;
}): ReactElement => (
  <>
    <span
      data-flag-slot="true"
      className="flex h-(--space-4) w-(--space-6) shrink-0 items-center justify-center"
    >
      <FlagGlyph option={option} />
    </span>
    <span aria-hidden="true" className="text-xs font-semibold">
      {option.code}
    </span>
    <span className="sr-only">{label}</span>
  </>
);

/** Preserves the in-page fragment when following a language link. */
const withFragment = (href: string): string => {
  if (typeof window === 'undefined') {
    return href;
  }

  return window.location.hash === '' ? href : `${href}${window.location.hash}`;
};

type LanguageOptionProps = {
  readonly option: ActiveLanguageOption;
  readonly label: string;
  readonly activeLabel: string;
  readonly onSelect: (locale: Locale) => void;
};

const InMemoryLanguageOption = ({
  option,
  label,
  activeLabel,
  onSelect,
}: LanguageOptionProps): ReactElement => (
  <button
    type="button"
    aria-pressed={option.active}
    aria-label={option.active ? `${label} — ${activeLabel}` : label}
    onClick={() => onSelect(option.locale)}
    className={optionClasses(option.active)}
  >
    <OptionContent option={option} label={label} />
  </button>
);

export type LanguageSwitcherProps = {
  /**
   * Paired URLs for the current document. Production supplies these so each option is a real
   * link; test and review surfaces without a URL context may omit them.
   */
  readonly links?: LanguageLinks;
};

/**
 * EN/ES header control. Each option shows the official flag plus a visible `EN`/`ES` code, so
 * language is never conveyed by flag imagery or color alone. In production each option is a real
 * link to the paired URL and preserves the fragment; the URL, not storage, determines the locale.
 */
export const LanguageSwitcher = ({ links }: LanguageSwitcherProps): ReactElement => {
  const { locale, setLocale, messages } = useLocale();
  const options = resolveLanguageOptions(locale);

  return (
    <div
      role="group"
      aria-label={messages.common.languageSwitcher}
      className="flex items-center gap-(--space-1)"
    >
      {options.map((option) => {
        const label = getMessage(messages, option.nameKey);

        if (links === undefined) {
          return (
            <InMemoryLanguageOption
              key={option.locale}
              option={option}
              label={label}
              activeLabel={messages.common.activeLanguage}
              onSelect={setLocale}
            />
          );
        }

        return (
          <a
            key={option.locale}
            href={withFragment(option.locale === 'en' ? links.en : links.es)}
            hrefLang={option.locale}
            lang={option.locale}
            aria-current={option.active ? 'page' : undefined}
            data-language-link={option.locale}
            className={optionClasses(option.active)}
          >
            <OptionContent option={option} label={label} />
          </a>
        );
      })}
    </div>
  );
};

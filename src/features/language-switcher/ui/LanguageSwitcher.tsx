import type { ReactElement } from 'react';

import type { Locale } from '@/shared/i18n/messages';
import { getMessage } from '@/shared/i18n/messages';
import { useLocale } from '@/shared/i18n/locale';
import { cx } from '@/shared/lib/cx';

import { resolveLanguageOptions, type ActiveLanguageOption } from '../model/languageOptions';
import { SpainFlag } from './flags/SpainFlag';
import { UnitedStatesFlag } from './flags/UnitedStatesFlag';

const FlagGlyph = ({ option }: { readonly option: ActiveLanguageOption }): ReactElement =>
  option.flag.country === 'us' ? <UnitedStatesFlag /> : <SpainFlag />;

type LanguageOptionProps = {
  readonly option: ActiveLanguageOption;
  readonly label: string;
  readonly activeLabel: string;
  readonly onSelect: (locale: Locale) => void;
};

const LanguageOption = ({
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
    className={cx(
      'inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center gap-(--space-1) rounded-button px-(--space-2) py-(--space-2) font-nav',
      option.active ? 'bg-navy-800 text-white' : 'bg-transparent text-navy-800',
    )}
  >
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
  </button>
);

/**
 * In-memory EN/ES header control. Each option shows the official flag plus a visible `EN`/`ES`
 * code, so language is never conveyed by flag imagery or color alone. It is not a navigation
 * destination, changes no URL, persists nothing, and reports the active language programmatically
 * (`aria-pressed`) and in the accessible name.
 */
export const LanguageSwitcher = (): ReactElement => {
  const { locale, setLocale, messages } = useLocale();
  const options = resolveLanguageOptions(locale);

  return (
    <div
      role="group"
      aria-label={messages.common.languageSwitcher}
      className="flex items-center gap-(--space-1)"
    >
      {options.map((option) => (
        <LanguageOption
          key={option.locale}
          option={option}
          label={getMessage(messages, option.nameKey)}
          activeLabel={messages.common.activeLanguage}
          onSelect={setLocale}
        />
      ))}
    </div>
  );
};

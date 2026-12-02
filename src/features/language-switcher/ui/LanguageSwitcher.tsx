import type { ReactElement } from 'react';

import type { Locale } from '@/shared/i18n/messages';
import { getMessage } from '@/shared/i18n/messages';
import { useLocale } from '@/shared/i18n/locale';
import { cx } from '@/shared/lib/cx';

type LanguageOptionProps = {
  readonly option: Locale;
  readonly active: boolean;
  readonly label: string;
  readonly activeLabel: string;
  readonly onSelect: (locale: Locale) => void;
};

const LanguageOption = ({
  option,
  active,
  label,
  activeLabel,
  onSelect,
}: LanguageOptionProps): ReactElement => (
  <button
    type="button"
    aria-pressed={active}
    aria-label={active ? `${label} — ${activeLabel}` : label}
    onClick={() => onSelect(option)}
    className={cx(
      'inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center rounded-button px-(--space-3) py-(--space-2) font-nav',
      active ? 'bg-navy-800 text-white' : 'bg-transparent text-navy-800',
    )}
  >
    {label}
  </button>
);

/**
 * In-memory EN/ES header control. It is not a navigation destination, changes no URL, persists
 * nothing, and indicates the active language both programmatically (`aria-pressed`) and visually.
 */
export const LanguageSwitcher = (): ReactElement => {
  const { locale, setLocale, messages } = useLocale();

  return (
    <div
      role="group"
      aria-label={messages.common.languageSwitcher}
      className="flex items-center gap-(--space-1)"
    >
      <LanguageOption
        option="en"
        active={locale === 'en'}
        label={getMessage(messages, 'common.languages.en')}
        activeLabel={messages.common.activeLanguage}
        onSelect={setLocale}
      />
      <LanguageOption
        option="es"
        active={locale === 'es'}
        label={getMessage(messages, 'common.languages.es')}
        activeLabel={messages.common.activeLanguage}
        onSelect={setLocale}
      />
    </div>
  );
};

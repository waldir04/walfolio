import type { ReactElement } from 'react';

import type { Locale } from '@/shared/i18n/messages';
import { cx } from '@/shared/lib/cx';

export type VideoLanguageControlProps = {
  readonly groupLabel: string;
  readonly activeLanguage: Locale;
  readonly labels: Readonly<Record<Locale, string>>;
  readonly onSelect: (language: Locale) => void;
};

type LanguageChoiceProps = {
  readonly language: Locale;
  readonly label: string;
  readonly active: boolean;
  readonly onSelect: (language: Locale) => void;
};

const LanguageChoice = ({
  language,
  label,
  active,
  onSelect,
}: LanguageChoiceProps): ReactElement => (
  <button
    type="button"
    aria-pressed={active}
    onClick={() => onSelect(language)}
    className={cx(
      'inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center gap-(--space-2) rounded-button px-(--space-3) py-(--space-2) font-nav',
      active ? 'bg-navy-800 text-white' : 'border border-border-subtle bg-white text-navy-800',
    )}
  >
    {active ? (
      <span aria-hidden="true" className="text-sm">
        ✓
      </span>
    ) : null}
    <span>{label}</span>
  </button>
);

/**
 * Two native language choices in English-then-Español order. It changes only the selected media
 * version: pairing `aria-pressed` with a visible glyph means selection never depends on color, and
 * native buttons retain focus on the activated choice.
 */
export const VideoLanguageControl = ({
  groupLabel,
  activeLanguage,
  labels,
  onSelect,
}: VideoLanguageControlProps): ReactElement => (
  <div role="group" aria-label={groupLabel} className="flex flex-wrap gap-(--space-2)">
    <LanguageChoice
      language="en"
      label={labels.en}
      active={activeLanguage === 'en'}
      onSelect={onSelect}
    />
    <LanguageChoice
      language="es"
      label={labels.es}
      active={activeLanguage === 'es'}
      onSelect={onSelect}
    />
  </div>
);

import { en } from './en';
import type { DeepPartialMessages, Locale, Messages } from './messages';
import { mergeMessages } from './messages';

/** Complete English catalogue, typed against the widened message shape. */
export const englishMessages: Messages = en;

/**
 * Spanish resource. D-007 approves the Life Outside Code heading and body, so those two leaves are
 * authored here and covered by the narrow Spanish-catalogue contract. D-010 resolves OD-01 in
 * favour of full bilingual parity, but approves no copy: every other Spanish leaf still requires
 * owner approval, so it resolves to English through the per-key fallback. That fallback is a
 * runtime defect safeguard, not an approval path.
 */
export const es: DeepPartialMessages<typeof en> = {
  life: {
    heading: 'La vida fuera del código',
    body: 'Ella es Zelda, mi pequeña compañera. La adopté el 19 de septiembre, cuando tenía apenas tres meses. Desde entonces, se ha convertido en parte de mi día a día, llenándolo de curiosidad, momentos divertidos y mucha personalidad.',
  },
};

/**
 * Resolves the active locale, falling back per key to English. Test-only overrides supply
 * approved fixture copy and are never passed by production entries.
 */
export const resolveMessages = (
  locale: Locale,
  overrides: DeepPartialMessages<Messages> = {},
): Messages => mergeMessages(mergeMessages(englishMessages, locale === 'es' ? es : {}), overrides);

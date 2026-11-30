import { en } from './en';
import type { DeepPartialMessages, Locale, Messages } from './messages';
import { mergeMessages } from './messages';

/** Complete English catalogue, typed against the widened message shape. */
export const englishMessages: Messages = en;

/**
 * Spanish resource. It is intentionally empty until the owner approves Spanish copy (OD-01):
 * every key resolves to English through the per-key fallback, and no unapproved Spanish is
 * authored here.
 */
export const es: DeepPartialMessages<typeof en> = {};

/** Resolves the active locale, falling back per key to English. */
export const resolveMessages = (locale: Locale): Messages =>
  mergeMessages(englishMessages, locale === 'es' ? es : {});

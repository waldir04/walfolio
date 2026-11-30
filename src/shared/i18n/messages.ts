import { en } from './en';

export type Locale = 'en' | 'es';

/**
 * A translation key is a dotted path into the message catalogue. It is stored in page models so
 * contract tests can assert which catalogue entry a section or link resolves from.
 */
export type TranslationKey = string;

/** Recursively widens literal string types to `string` so a locale can override them. */
type WidenStrings<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : WidenStrings<T[K]>;
};

/** The catalogue with literal string types widened to `string`. */
export type Messages = WidenStrings<typeof en>;

/** Every leaf of the catalogue made optional, used for the partial Spanish resource. */
export type DeepPartialMessages<T> = {
  readonly [K in keyof T]?: T[K] extends string ? string : DeepPartialMessages<T[K]>;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const mergeNode = (base: unknown, override: unknown, path: string): unknown => {
  if (typeof base === 'string') {
    if (base.trim() === '') {
      throw new Error(`Missing English translation at "${path}"`);
    }

    if (typeof override === 'string' && override.trim() !== '') {
      return override;
    }

    return base;
  }

  if (isRecord(base)) {
    const overrideRecord = isRecord(override) ? override : {};
    const merged: Record<string, unknown> = {};

    for (const key of Object.keys(base)) {
      merged[key] = mergeNode(base[key], overrideRecord[key], path === '' ? key : `${path}.${key}`);
    }

    return merged;
  }

  return base;
};

/**
 * Resolves the active locale by merging its partial catalogue over the complete English one, per
 * key. A missing or blank English leaf is a programming error and throws; a raw key or empty
 * string is never returned.
 */
export const mergeMessages = (
  base: Messages,
  override: DeepPartialMessages<Messages> = {},
): Messages => mergeNode(base, override, '') as Messages;

/** Reads a dotted translation key from a resolved catalogue, throwing on a missing leaf. */
export const getMessage = (messages: Messages, key: TranslationKey): string => {
  const segments = key.split('.');
  let current: unknown = messages;

  for (const segment of segments) {
    if (!isRecord(current) || !Object.hasOwn(current, segment)) {
      throw new Error(`Unknown translation key "${key}"`);
    }

    current = current[segment];
  }

  if (typeof current !== 'string' || current.trim() === '') {
    throw new Error(`Translation key "${key}" does not resolve to text`);
  }

  return current;
};

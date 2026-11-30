import type { Locale } from '@/shared/i18n/messages';

/** A structured year, with an optional 1–12 month; no display strings are ever stored. */
export type DatePoint = {
  readonly year: number;
  readonly month?: number;
};

/** The end of a range is either a structured date or a localized "Present" marker. */
export type DateRangeEnd = DatePoint | { readonly kind: 'present' };

export type DateRange = {
  readonly start: DatePoint;
  readonly end: DateRangeEnd;
};

const isPresent = (end: DateRangeEnd): end is { readonly kind: 'present' } => 'kind' in end;

const toMonthIndex = (point: DatePoint): number => point.year * 12 + ((point.month ?? 1) - 1);

/** Compares two structured dates by month granularity. */
export const compareDatePoints = (a: DatePoint, b: DatePoint): number =>
  toMonthIndex(a) - toMonthIndex(b);

/** Throws when a finite end precedes the start; an unapproved precision is never guessed. */
export const assertValidRange = (range: DateRange): void => {
  if (!isPresent(range.end) && compareDatePoints(range.end, range.start) < 0) {
    throw new Error('The end of a date range must not precede its start.');
  }
};

const formatPoint = (point: DatePoint, locale: Locale): string => {
  const options: Intl.DateTimeFormatOptions =
    point.month === undefined
      ? { year: 'numeric', timeZone: 'UTC' }
      : { year: 'numeric', month: 'short', timeZone: 'UTC' };

  return new Intl.DateTimeFormat(locale, options).format(
    new Date(Date.UTC(point.year, (point.month ?? 1) - 1, 1)),
  );
};

/**
 * Formats a structured date range with `Intl`, using the localized "Present" label for an open
 * range. It rejects an end that precedes the start.
 */
export const formatDateRange = (range: DateRange, locale: Locale, presentLabel: string): string => {
  assertValidRange(range);

  const start = formatPoint(range.start, locale);
  const end = isPresent(range.end) ? presentLabel : formatPoint(range.end, locale);

  return `${start} – ${end}`;
};

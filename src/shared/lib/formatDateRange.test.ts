import { describe, expect, it } from 'vitest';

import {
  assertValidRange,
  compareDatePoints,
  formatDateRange,
  type DateRange,
} from './formatDateRange';

const intl = (
  locale: string,
  options: Intl.DateTimeFormatOptions,
  year: number,
  month: number,
): string =>
  new Intl.DateTimeFormat(locale, options).format(new Date(Date.UTC(year, month - 1, 1)));

describe('formatDateRange', () => {
  it('formats a fixed month/year range in English with Intl', () => {
    const range: DateRange = {
      start: { year: 2020, month: 1 },
      end: { year: 2022, month: 6 },
    };

    const start = intl('en', { year: 'numeric', month: 'short', timeZone: 'UTC' }, 2020, 1);
    const end = intl('en', { year: 'numeric', month: 'short', timeZone: 'UTC' }, 2022, 6);

    expect(formatDateRange(range, 'en', 'Present')).toBe(`${start} – ${end}`);
  });

  it('formats year-only dates without a month', () => {
    const start = intl('en', { year: 'numeric', timeZone: 'UTC' }, 2018, 1);
    const end = intl('en', { year: 'numeric', timeZone: 'UTC' }, 2019, 1);

    expect(formatDateRange({ start: { year: 2018 }, end: { year: 2019 } }, 'en', 'Present')).toBe(
      `${start} – ${end}`,
    );
  });

  it('uses the localized "Present" label for an open range', () => {
    const start = intl('es', { year: 'numeric', month: 'short', timeZone: 'UTC' }, 2021, 3);

    expect(
      formatDateRange(
        { start: { year: 2021, month: 3 }, end: { kind: 'present' } },
        'es',
        'Actualidad',
      ),
    ).toBe(`${start} – Actualidad`);
  });

  it('formats Spanish dates with Intl, not a stored string', () => {
    const start = intl('es', { year: 'numeric', month: 'short', timeZone: 'UTC' }, 2017, 9);
    const end = intl('es', { year: 'numeric', month: 'short', timeZone: 'UTC' }, 2019, 2);

    expect(
      formatDateRange(
        { start: { year: 2017, month: 9 }, end: { year: 2019, month: 2 } },
        'es',
        'Present',
      ),
    ).toBe(`${start} – ${end}`);
  });

  it('rejects an end that precedes the start', () => {
    const range: DateRange = {
      start: { year: 2022, month: 6 },
      end: { year: 2021, month: 1 },
    };

    expect(() => assertValidRange(range)).toThrow(/precede/);
    expect(() => formatDateRange(range, 'en', 'Present')).toThrow(/precede/);
  });

  it('compares structured dates by month granularity', () => {
    expect(compareDatePoints({ year: 2020, month: 2 }, { year: 2020, month: 1 })).toBeGreaterThan(
      0,
    );
    expect(compareDatePoints({ year: 2020 }, { year: 2020, month: 1 })).toBe(0);
  });
});

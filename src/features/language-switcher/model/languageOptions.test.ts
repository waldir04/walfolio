import { describe, expect, it } from 'vitest';

import {
  assertExactlyOneActive,
  languageOptions,
  resolveLanguageOptions,
  type ActiveLanguageOption,
} from './languageOptions';

describe('language options', () => {
  it('publishes exactly two options in a stable EN/ES order', () => {
    expect(languageOptions).toHaveLength(2);
    expect(languageOptions.map((option) => option.locale)).toEqual(['en', 'es']);
    expect(languageOptions.map((option) => option.code)).toEqual(['EN', 'ES']);
  });

  it('uses the national United States flag and the civil Spain flag', () => {
    expect(languageOptions[0].flag.country).toBe('us');
    expect(languageOptions[0].flag.variant).toBe('national');
    expect(languageOptions[1].flag.country).toBe('es');
    expect(languageOptions[1].flag.variant).toBe('civil');
  });

  it('records a verified source and license for each flag', () => {
    for (const option of languageOptions) {
      expect(option.flag.sourceRef).toMatch(/^https:\/\//);
      expect(option.flag.license.trim()).not.toBe('');
      expect(option.flag.aspectRatio).toBeGreaterThan(0);
    }
  });

  it('marks exactly one option active for each locale', () => {
    expect(resolveLanguageOptions('en').filter((option) => option.active)).toHaveLength(1);
    expect(resolveLanguageOptions('en').find((option) => option.active)?.locale).toBe('en');
    expect(resolveLanguageOptions('es').filter((option) => option.active)).toHaveLength(1);
    expect(resolveLanguageOptions('es').find((option) => option.active)?.locale).toBe('es');
  });

  it('rejects a list without exactly one active option', () => {
    const duplicateActive: ActiveLanguageOption[] = languageOptions.map((option) => ({
      ...option,
      active: true,
    }));
    const noneActive: ActiveLanguageOption[] = languageOptions.map((option) => ({
      ...option,
      active: false,
    }));

    expect(resolveLanguageOptions('en')).toHaveLength(2);
    expect(() => assertExactlyOneActive(duplicateActive)).toThrow(/exactly one active/i);
    expect(() => assertExactlyOneActive(noneActive)).toThrow(/exactly one active/i);
  });
});

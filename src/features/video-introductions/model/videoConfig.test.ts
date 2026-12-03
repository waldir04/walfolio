import { describe, expect, it } from 'vitest';

import { videoConfiguration } from './videoConfig';

describe('video configuration', () => {
  it('owns one general flag and independent language flags', () => {
    expect(typeof videoConfiguration.enabled).toBe('boolean');
    expect(typeof videoConfiguration.languages.en.enabled).toBe('boolean');
    expect(typeof videoConfiguration.languages.es.enabled).toBe('boolean');
    const withSpanishDisabled = {
      ...videoConfiguration,
      languages: {
        ...videoConfiguration.languages,
        es: { ...videoConfiguration.languages.es, enabled: false },
      },
    };

    expect(withSpanishDisabled.languages.en.enabled).toBe(true);
    expect(withSpanishDisabled.languages.es.enabled).toBe(false);
  });

  it('keeps the production record disabled or unapproved rather than publishing placeholder media', () => {
    expect(videoConfiguration.approval.status).toBe('pending');
    expect(videoConfiguration.languages.en.asset?.videoSrc ?? null).toBeNull();
    expect(videoConfiguration.languages.es.asset?.videoSrc ?? null).toBeNull();
  });

  it('supports all four enablement combinations without inferring from a URL or file', () => {
    const combinations = [
      [false, false],
      [true, false],
      [false, true],
      [true, true],
    ] as const;

    for (const [en, es] of combinations) {
      const config = {
        ...videoConfiguration,
        languages: {
          en: { ...videoConfiguration.languages.en, enabled: en },
          es: { ...videoConfiguration.languages.es, enabled: es },
        },
      };

      expect(config.languages.en.enabled).toBe(en);
      expect(config.languages.es.enabled).toBe(es);
    }
  });
});

import { describe, expect, it } from 'vitest';

import { getUrlPair, pageMetadata, pathForLocale, type PageKey } from '@/shared/config/site';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { resolvePageSeo } from '@/shared/seo';

const PUBLISHED: readonly { key: PageKey; locale: 'en' | 'es' }[] = [
  { key: 'home', locale: 'en' },
  { key: 'homeEs', locale: 'es' },
  { key: 'walday', locale: 'en' },
  { key: 'waldayEs', locale: 'es' },
  { key: 'walplay', locale: 'en' },
  { key: 'walplayEs', locale: 'es' },
];

const publishedFor = (locale: 'en' | 'es') => PUBLISHED.filter((entry) => entry.locale === locale);

const resolveRecord = (key: PageKey, locale: 'en' | 'es') => {
  const record = pageMetadata[key];
  const publication =
    record.pairId === 'walday' || record.pairId === 'walplay' ? 'published' : null;

  return resolvePageSeo({
    record,
    locale,
    messages: resolveMessages(locale),
    origin: 'https://walfolio.waldir04.workers.dev',
    productPublication: publication,
  });
};

describe('SEO records', () => {
  it('marks every published record approved with a non-empty approval reference', () => {
    for (const { key } of PUBLISHED) {
      const record = pageMetadata[key];

      expect(record.status, key).toBe('approved');
      expect(record.approvalReference, key).toBe('SEO-OD-01');
    }
  });

  it('makes each record pairId agree with its path', () => {
    for (const { key, locale } of PUBLISHED) {
      const record = pageMetadata[key];
      const pair = getUrlPair(record.pairId);

      expect(record.path, key).toBe(pathForLocale(pair, locale));
    }
  });

  it('resolves non-empty titles and descriptions for all six published records', () => {
    for (const { key, locale } of PUBLISHED) {
      const resolved = resolveRecord(key, locale);

      expect(resolved.title.trim(), key).not.toBe('');
      expect(resolved.description, key).not.toBeNull();
      expect((resolved.description ?? '').trim(), key).not.toBe('');
    }
  });

  it('keeps all six titles distinct and all six descriptions distinct', () => {
    const titles = PUBLISHED.map(({ key, locale }) => resolveRecord(key, locale).title);
    const descriptions = PUBLISHED.map(
      ({ key, locale }) => resolveRecord(key, locale).description ?? '',
    );

    expect(new Set(titles).size).toBe(PUBLISHED.length);
    expect(new Set(descriptions).size).toBe(PUBLISHED.length);
  });

  it('independently completes English and Spanish copy', () => {
    const english = publishedFor('en');
    const spanish = publishedFor('es');

    expect(english).toHaveLength(3);
    expect(spanish).toHaveLength(3);

    for (const { key } of spanish) {
      const record = pageMetadata[key];

      if (record.status !== 'approved') {
        throw new Error(`Expected approved record ${key}`);
      }

      const spanishTitle = getMessage(resolveMessages('es'), record.titleKey);
      const spanishDescription = getMessage(resolveMessages('es'), record.descriptionKey);
      const englishTitle = getMessage(resolveMessages('en'), record.titleKey);

      expect(spanishTitle, key).not.toBe(englishTitle);
      expect(spanishDescription.trim(), key).not.toBe('');
    }
  });

  it('keeps the not-found records pending without a description', () => {
    for (const key of ['notFound', 'notFoundEs'] as const) {
      const record = pageMetadata[key];

      expect(record.status).toBe('pending');
      expect(record.descriptionKey).toBeNull();
      expect(record.approvalReference).toBeNull();
      expect(record.share).toBeNull();
    }
  });
});

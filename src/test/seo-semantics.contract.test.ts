import { describe, expect, it } from 'vitest';

import { renderPageForPath, type PrerenderPairId } from '@/prerender/renderPage';
import { pageMetadata, type PageKey } from '@/shared/config/site';
import { resolveMessages } from '@/shared/i18n/es';
import { resolvePageSeo } from '@/shared/seo';

const PUBLISHED: readonly { pairId: PrerenderPairId; locale: 'en' | 'es'; key: PageKey }[] = [
  { pairId: 'home', locale: 'en', key: 'home' },
  { pairId: 'home', locale: 'es', key: 'homeEs' },
  { pairId: 'walday', locale: 'en', key: 'walday' },
  { pairId: 'walday', locale: 'es', key: 'waldayEs' },
  { pairId: 'walplay', locale: 'en', key: 'walplay' },
  { pairId: 'walplay', locale: 'es', key: 'walplayEs' },
];

const renderBody = (pairId: PrerenderPairId, locale: 'en' | 'es'): HTMLElement => {
  const container = document.createElement('div');
  container.innerHTML = renderPageForPath(pairId, locale);
  document.body.append(container);
  return container;
};

const isHidden = (element: Element): boolean =>
  element.closest('[hidden]') !== null ||
  element.getAttribute('aria-hidden') === 'true' ||
  element.closest('[aria-hidden="true"]') !== null;

const accessibleLinkName = (anchor: HTMLAnchorElement): string => {
  const label = anchor.getAttribute('aria-label')?.trim() ?? '';
  const text = (anchor.textContent ?? '').trim();

  return label === '' ? text : label;
};

describe.each(PUBLISHED)('semantic structure: $pairId ($locale)', ({ pairId, locale, key }) => {
  const container = renderBody(pairId, locale);

  it('has exactly one visible level-one heading', () => {
    const headings = Array.from(container.querySelectorAll('h1')).filter(
      (heading) => !isHidden(heading),
    );

    expect(headings).toHaveLength(1);
  });

  it('does not skip heading levels', () => {
    const levels = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6'))
      .filter((heading) => !isHidden(heading))
      .map((heading) => Number.parseInt(heading.tagName.slice(1), 10));

    expect(levels[0]).toBe(1);

    for (let index = 1; index < levels.length; index += 1) {
      const previous = levels[index - 1] ?? 1;
      const current = levels[index] ?? 1;

      expect(current - previous).toBeLessThanOrEqual(1);
    }
  });

  it('has exactly one main landmark', () => {
    expect(container.querySelectorAll('main')).toHaveLength(1);
  });

  it('labels every navigation landmark and exposes one footer landmark', () => {
    const navigations = Array.from(container.querySelectorAll('nav'));

    expect(navigations.length).toBeGreaterThan(0);

    for (const nav of navigations) {
      const ariaLabel = nav.getAttribute('aria-label')?.trim() ?? '';
      const labelledBy = nav.getAttribute('aria-labelledby');
      const referenced =
        labelledBy === null ? null : container.querySelector(`#${CSS.escape(labelledBy)}`);

      expect(ariaLabel !== '' || referenced !== null).toBe(true);
    }

    const footers = Array.from(container.querySelectorAll('footer'));

    expect(footers).toHaveLength(1);
    expect(footers[0]?.querySelector('h2')).not.toBeNull();
  });

  it('gives every link a descriptive accessible name', () => {
    const generic = /^(click here|read more|learn more|here|more|link)$/i;

    for (const anchor of Array.from(container.querySelectorAll<HTMLAnchorElement>('a'))) {
      const name = accessibleLinkName(anchor);

      expect(name, anchor.getAttribute('href') ?? '').not.toBe('');
      expect(generic.test(name), name).toBe(false);
    }
  });

  it('declares a lang that matches the URL locale', () => {
    const record = pageMetadata[key];
    const resolved = resolvePageSeo({
      record,
      locale,
      messages: resolveMessages(locale),
      origin: 'https://walfolio.waldir04.workers.dev',
      productPublication:
        record.pairId === 'walday' || record.pairId === 'walplay' ? 'published' : null,
    });

    expect(resolved.lang).toBe(locale);
  });
});

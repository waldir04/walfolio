import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocale } from '@/shared/i18n/locale';
import {
  installIntersectionObserver,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';
import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';
import { renderWithProviders } from '@/test/render';
import {
  approvedEvidence,
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';

import { ProductPage } from './ProductPage';

const contentSectionOrder = [
  'overview',
  'gallery',
  'features',
  'technical',
  'process',
  'links',
  'sibling',
] as const;

const motionSections = (container: HTMLElement): readonly (string | null)[] =>
  Array.from(container.querySelectorAll('[data-motion="true"]')).map((boundary) =>
    boundary.getAttribute('data-motion-section'),
  );

const boundaryFor = (container: HTMLElement, sectionKey: string): Element | null =>
  container.querySelector(`[data-motion-section="${sectionKey}"]`);

const itemsFor = (container: HTMLElement, sectionKey: string): readonly Element[] =>
  Array.from(container.querySelectorAll(`#${sectionKey} [data-motion-item="true"]`));

const boundaryStates = (container: HTMLElement): readonly (string | null)[] =>
  Array.from(container.querySelectorAll('[data-motion="true"]')).map((boundary) =>
    boundary.getAttribute('data-motion-state'),
  );

const renderWalday = (locale: 'en' | 'es' = 'en'): ReturnType<typeof renderWithProviders> =>
  renderWithProviders(
    <ProductPage
      productId="walday"
      product={waldayProductFixture}
      content={waldayContentFixture}
      evidence={approvedEvidence}
    />,
    { localeProviderProps: { initialLocale: locale } },
  );

const renderWalplay = (locale: 'en' | 'es' = 'en'): ReturnType<typeof renderWithProviders> =>
  renderWithProviders(
    <ProductPage
      productId="walplay"
      product={walplayProductFixture}
      content={walplayContentFixture}
      evidence={approvedEvidence}
    />,
    { localeProviderProps: { initialLocale: locale } },
  );

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia();
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue([]);
});

afterEach(() => {
  vi.restoreAllMocks();
});

installIntersectionObserver();

afterAll(() => {
  restoreIntersectionObserver();
  restoreMatchMedia();
});

describe('ProductPage motion adoption', () => {
  it('renders the hero sequence plus exactly seven content boundaries for Walday', () => {
    const { container } = renderWalday();
    const sections = motionSections(container);

    expect(sections).toEqual(['top', ...contentSectionOrder]);
    expect(sections.filter((key) => key !== 'top')).toHaveLength(7);

    for (const key of contentSectionOrder) {
      expect(container.querySelectorAll(`[data-motion-section="${key}"]`)).toHaveLength(1);
    }
  });

  it('renders the hero sequence plus only the present content boundaries for Walplay', () => {
    const { container } = renderWalplay();

    expect(motionSections(container)).toEqual([
      'top',
      'gallery',
      'features',
      'technical',
      'process',
      'links',
      'sibling',
    ]);
  });

  it('uses the hero recipe for the top sequence and the approved recipes per region', () => {
    const { container } = renderWalday();

    expect(boundaryFor(container, 'top')).toHaveAttribute('data-motion-recipe', 'hero');

    for (const key of ['gallery', 'features', 'technical', 'process']) {
      expect(boundaryFor(container, key)).toHaveAttribute('data-motion-recipe', 'stagger');
    }

    for (const key of ['overview', 'links', 'sibling']) {
      expect(boundaryFor(container, key)).toHaveAttribute('data-motion-recipe', 'section');
      expect(itemsFor(container, key)).toHaveLength(0);
    }
  });

  it('wraps one fade/translate item per gallery figure, feature card, node, and process step', () => {
    const { container } = renderWalday();

    expect(itemsFor(container, 'gallery')).toHaveLength(
      container.querySelectorAll('#gallery [data-gallery-figure]').length,
    );
    expect(itemsFor(container, 'features')).toHaveLength(
      container.querySelectorAll('#features li').length,
    );
    expect(itemsFor(container, 'technical')).toHaveLength(
      container.querySelectorAll('#technical [data-architecture-node]').length,
    );
    expect(itemsFor(container, 'process')).toHaveLength(
      container.querySelectorAll('#process ol > li').length,
    );

    for (const key of ['gallery', 'features', 'technical', 'process']) {
      const items = itemsFor(container, key);

      expect(items.length).toBeGreaterThan(0);

      for (const item of items) {
        expect(item).toHaveAttribute('data-motion-item-variant', 'fade-translate');
      }
    }
  });

  it('applies hover lift to gallery and feature items only', () => {
    const { container } = renderWalday();
    const lifted = Array.from(container.querySelectorAll('[data-hover-lift="true"]'));

    expect(lifted.length).toBeGreaterThan(0);

    for (const item of lifted) {
      expect(item.closest('#gallery, #features')).not.toBeNull();
    }

    expect(container.querySelectorAll('#features [data-hover-lift="true"]')).toHaveLength(
      container.querySelectorAll('#features article').length,
    );
    expect(container.querySelector('#technical [data-hover-lift="true"]')).toBeNull();
    expect(container.querySelector('#process [data-hover-lift="true"]')).toBeNull();
  });

  it('renders the product hero groups in visual order', () => {
    const { container } = renderWalday();
    const groups = Array.from(container.querySelectorAll('#introduction [data-hero-group]')).map(
      (group) => ({
        name: group.getAttribute('data-hero-group'),
        index: group.getAttribute('data-hero-group-index'),
      }),
    );

    expect(groups).toEqual([
      { name: 'actions', index: '0' },
      { name: 'title', index: '1' },
      { name: 'metadata', index: '2' },
      { name: 'portrait', index: '3' },
    ]);
    expect(container.querySelectorAll('#introduction h1')).toHaveLength(1);
  });

  it.each(['walday', 'walplay'] as const)(
    'has identical section eligibility and order in English and Spanish for %s',
    (productId) => {
      const english = productId === 'walday' ? renderWalday('en') : renderWalplay('en');
      const englishSections = motionSections(english.container);
      english.unmount();

      const spanish = productId === 'walday' ? renderWalday('es') : renderWalplay('es');

      expect(motionSections(spanish.container)).toEqual(englishSections);
    },
  );
});

const allVisible = (container: HTMLElement): boolean =>
  boundaryStates(container).every((state) => state === 'visible');

describe('ProductPage once-only behavior', () => {
  it('keeps revealed regions visible after scroll return', async () => {
    const { container } = renderWalday();

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(allVisible(container)).toBe(true);
    });

    const revealed = boundaryStates(container);

    act(() => {
      triggerIntersection(false);
      triggerIntersection(true);
    });

    expect(boundaryStates(container)).toEqual(revealed);
  });

  it('paints a hash destination visible without waiting for an intersection', () => {
    window.history.replaceState(null, '', '/#features');
    const { container } = renderWalday();

    expect(boundaryFor(container, 'features')).toHaveAttribute('data-motion-state', 'visible');
    expect(boundaryFor(container, 'top')).toHaveAttribute('data-motion-state', 'visible');
    expect(boundaryFor(container, 'overview')).toHaveAttribute('data-motion-state', 'armed');
  });

  it('never re-arms or replays when the locale changes in place', async () => {
    const SwitchLocale = (): ReactElement => {
      const { setLocale } = useLocale();

      return (
        <button type="button" onClick={() => setLocale('es')}>
          Switch locale
        </button>
      );
    };
    const { container } = renderWithProviders(
      <>
        <SwitchLocale />
        <ProductPage
          productId="walday"
          product={waldayProductFixture}
          content={waldayContentFixture}
          evidence={approvedEvidence}
        />
      </>,
    );

    act(() => {
      triggerIntersection(true);
    });

    await waitFor(() => {
      expect(allVisible(container)).toBe(true);
    });

    const main = container.querySelector('main');
    const revealed = boundaryStates(container);

    fireEvent.click(screen.getByRole('button', { name: 'Switch locale' }));

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('es');
    });

    expect(container.querySelector('main')).toBe(main);
    expect(boundaryStates(container)).toEqual(revealed);
  });
});

describe('ProductPage motion focus and reading order', () => {
  it('does not move focus and keeps landmarks, reading order, and target sizes', () => {
    const { container } = renderWalday();
    const sectionIds = Array.from(container.querySelectorAll('main > section')).map(
      (section) => section.id,
    );
    const opener = container.querySelector<HTMLElement>('button[aria-label^="Enlarge screenshot"]');

    expect(document.activeElement).toBe(document.body);
    expect(container.querySelectorAll('main')).toHaveLength(1);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(sectionIds.indexOf('introduction')).toBeLessThan(sectionIds.indexOf('gallery'));
    expect(sectionIds.indexOf('gallery')).toBeLessThan(sectionIds.indexOf('features'));
    expect(opener?.className).toContain('min-h-(--layout-target-min)');
    expect(opener?.className).toContain('focus-visible:outline');
  });

  it('returns focus to the exact gallery opener after closing the lightbox', () => {
    const { container } = renderWalday();
    const opener = container.querySelector<HTMLElement>('button[aria-label^="Enlarge screenshot"]');

    if (opener === null) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });

    fireEvent.keyDown(dialog, { key: 'Escape' });

    expect(dialog).not.toHaveAttribute('open');
    expect(opener).toHaveFocus();
  });
});

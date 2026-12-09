import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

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

const sectionOrder = ['overview', 'features', 'technical', 'process', 'links', 'sibling'] as const;

const motionSections = (container: HTMLElement): readonly (string | null)[] =>
  Array.from(container.querySelectorAll('[data-motion="true"]')).map((boundary) =>
    boundary.getAttribute('data-motion-section'),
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

afterAll(() => {
  restoreMatchMedia();
});

describe('ProductPage motion adoption', () => {
  it('wraps exactly the six eligible Walday sections in section-level boundaries', () => {
    const { container } = renderWalday();

    expect(motionSections(container)).toEqual([...sectionOrder]);

    for (const boundary of container.querySelectorAll('[data-motion="true"]')) {
      expect(boundary).toHaveAttribute('data-motion-recipe', 'section');
    }

    expect(container.querySelectorAll('[data-motion-item="true"]')).toHaveLength(0);
  });

  it('renders only the eligible content sections present on Walplay', () => {
    const { container } = renderWalplay();

    expect(motionSections(container)).toEqual([
      'features',
      'technical',
      'process',
      'links',
      'sibling',
    ]);
  });

  it('keeps ProductHero and ProductGallerySection motion-free', () => {
    const { container } = renderWalday();
    const introduction = container.querySelector('#introduction');
    const gallery = container.querySelector('#gallery');

    expect(introduction).not.toBeNull();
    expect(gallery).not.toBeNull();
    expect(introduction?.querySelector('[data-motion]')).toBeNull();
    expect(gallery?.querySelector('[data-motion]')).toBeNull();
    expect(introduction).not.toHaveAttribute('data-motion');
    expect(gallery).not.toHaveAttribute('data-motion');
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

  it('does not add item choreography or hover lift to product content', () => {
    const { container } = renderWalday();

    expect(container.querySelectorAll('[data-motion-item="true"]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-hover-lift="true"]')).toHaveLength(0);
  });
});

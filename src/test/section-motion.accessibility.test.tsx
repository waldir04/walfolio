import { fireEvent, screen } from '@testing-library/react';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { HomePage } from '@/pages/home/ui/HomePage';
import { ProductPage } from '@/pages/product/ui/ProductPage';
import { runAxe } from '@/test/axe';
import {
  approvedEvidence,
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';
import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';
import { renderWithProviders } from '@/test/render';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const fixtures = {
  walday: { product: waldayProductFixture, content: waldayContentFixture },
  walplay: { product: walplayProductFixture, content: walplayContentFixture },
} as const;

const renderProduct = (
  productId: 'walday' | 'walplay' = 'walday',
  locale: 'en' | 'es' = 'en',
): ReturnType<typeof renderWithProviders> => {
  const fixture = fixtures[productId];

  return renderWithProviders(
    <ProductPage
      productId={productId}
      product={fixture.product}
      content={fixture.content}
      evidence={approvedEvidence}
    />,
    { localeProviderProps: { initialLocale: locale } },
  );
};

const criticalOrSerious = async (container: HTMLElement): Promise<readonly string[]> => {
  const results = await runAxe(container);

  return results.violations
    .filter((violation) => violation.impact === 'critical' || violation.impact === 'serious')
    .map((violation) => violation.id);
};

const expectSequentialHeadings = (container: HTMLElement): void => {
  const levels = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((heading) =>
    Number(heading.tagName[1]),
  );

  expect(levels[0]).toBe(1);
  levels.forEach((level, index) => {
    if (index > 0) {
      expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1);
    }
  });
};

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

describe('shared motion accessibility', () => {
  it('adds no critical or serious axe violations on Home', async () => {
    const { container } = renderWithProviders(<HomePage />);

    expect(await criticalOrSerious(container)).toEqual([]);
    expectSequentialHeadings(container);
    expect(screen.getAllByRole('main')).toHaveLength(1);
  });

  it('adds no critical or serious axe violations on a product page', async () => {
    const { container } = renderProduct();

    expect(await criticalOrSerious(container)).toEqual([]);
    expectSequentialHeadings(container);
    expect(screen.getAllByRole('main')).toHaveLength(1);
  });

  it('keeps content accessible with reduced motion enabled', async () => {
    installMatchMedia({ [reducedMotionQuery]: true });

    const { container } = renderWithProviders(<HomePage />);

    expect(await criticalOrSerious(container)).toEqual([]);

    for (const boundary of container.querySelectorAll('[data-motion="true"]')) {
      expect(boundary).not.toHaveAttribute('aria-hidden');
      expect(boundary).not.toHaveAttribute('inert');
      expect(boundary).toHaveAttribute('data-motion-state');
    }
  });
});

describe('product detail motion accessibility', () => {
  it.each([
    ['walday', 'en'],
    ['walday', 'es'],
    ['walplay', 'en'],
    ['walplay', 'es'],
  ] as const)(
    'adds no critical or serious axe violations on %s in %s',
    async (productId, locale) => {
      const { container } = renderProduct(productId, locale);

      expect(await criticalOrSerious(container)).toEqual([]);
      expectSequentialHeadings(container);
      expect(screen.getAllByRole('main')).toHaveLength(1);
      expect(container.querySelectorAll('h1')).toHaveLength(1);
    },
  );

  it.each(['walday', 'walplay'] as const)(
    'keeps %s content accessible with reduced motion enabled',
    async (productId) => {
      installMatchMedia({ [reducedMotionQuery]: true });

      const { container } = renderProduct(productId);

      expect(await criticalOrSerious(container)).toEqual([]);

      for (const boundary of container.querySelectorAll('[data-motion="true"]')) {
        expect(boundary).not.toHaveAttribute('aria-hidden');
        expect(boundary).not.toHaveAttribute('inert');
        expect(boundary).toHaveAttribute('data-motion-state', 'visible');
      }
    },
  );

  it('adds no critical or serious axe violations in the open lightbox', async () => {
    const { container } = renderProduct('walday');

    fireEvent.click(
      screen.getAllByRole('button', { name: /Enlarge screenshot/i })[0] as HTMLElement,
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(await criticalOrSerious(container)).toEqual([]);
  });
});

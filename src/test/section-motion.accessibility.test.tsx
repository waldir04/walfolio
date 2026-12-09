import { screen } from '@testing-library/react';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { HomePage } from '@/pages/home/ui/HomePage';
import { ProductPage } from '@/pages/product/ui/ProductPage';
import { runAxe } from '@/test/axe';
import {
  approvedEvidence,
  waldayContentFixture,
  waldayProductFixture,
} from '@/test/fixtures/products';
import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';
import { renderWithProviders } from '@/test/render';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const renderProduct = (): ReturnType<typeof renderWithProviders> =>
  renderWithProviders(
    <ProductPage
      productId="walday"
      product={waldayProductFixture}
      content={waldayContentFixture}
      evidence={approvedEvidence}
    />,
  );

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

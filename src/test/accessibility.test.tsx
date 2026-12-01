import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { NotFoundPage } from '@/pages/not-found';
import { ProductPage } from '@/pages/product';
import { VideoIntroductionsSection } from '@/pages/home/ui/sections/VideoIntroductionsSection';
import { fixtureVideoSectionView } from '@/test/fixtures/videoIntroductions';
import { renderWithProviders } from '@/test/render';
import { runAxe } from '@/test/axe';

import {
  approvedEvidence,
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';

describe('page accessibility', () => {
  it('has no axe violations over the complete page', async () => {
    const { container } = renderWithProviders(<App />);

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();

    const life = document.getElementById('life');

    expect(life).not.toBeNull();
    expect(life?.querySelectorAll('h2')).toHaveLength(1);
    expect(life?.querySelector('h2')).toHaveAttribute('id', 'life-heading');
  });

  it('exposes the primary navigation destinations without duplicates', () => {
    renderWithProviders(<App />);

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const labels = Array.from(nav.querySelectorAll('a[href^="#"]')).map((anchor) =>
      anchor.textContent?.trim(),
    );

    expect(labels).toEqual([
      'Walfolio',
      'About',
      'Skills',
      'Experience',
      'Ecosystem',
      'Contact',
      'Contact',
    ]);
  });

  it('keeps the language switcher outside the primary navigation', () => {
    renderWithProviders(<App />);

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const switcher = screen.getByRole('group', { name: 'Language' });

    expect(nav.contains(switcher)).toBe(false);
  });
});

describe('video introductions accessibility', () => {
  it('has no critical or serious axe violations in the published section', async () => {
    const { container } = renderWithProviders(
      <VideoIntroductionsSection view={fixtureVideoSectionView} />,
    );

    const results = await runAxe(container);
    const criticalOrSerious = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );

    expect(criticalOrSerious).toEqual([]);
    expect(screen.getByRole('group', { name: 'Fixture language group' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(screen.getByLabelText('Fixture introduction video — English')).toBeInTheDocument();
  });
});

describe('product and not-found accessibility', () => {
  it.each([
    ['walday', waldayProductFixture, waldayContentFixture],
    ['walplay', walplayProductFixture, walplayContentFixture],
  ] as const)('has no axe violations on the %s product page', async (_id, product, content) => {
    const { container } = renderWithProviders(
      <ProductPage
        productId={product.id}
        product={product}
        content={content}
        evidence={approvedEvidence}
      />,
    );

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
  });

  it('has no axe violations on the not-found page', async () => {
    const { container } = renderWithProviders(<NotFoundPage />);

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
  });
});

import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/render';

import { ProductCard, type ProductDetailAction } from './ProductCard';

const base = {
  name: 'Walday',
  description: null,
  availability: null,
  reviewAvailabilityMarker: null,
  visual: null,
} as const;

const pendingAction: ProductDetailAction = {
  status: 'pending',
  label: 'Explore project',
  comingSoonLabel: 'Coming soon',
};

describe('ProductCard', () => {
  it('renders a published internal link when the detail page exists', () => {
    renderWithProviders(
      <ProductCard
        {...base}
        detailAction={{ status: 'published', href: '/products/walday', label: 'Explore project' }}
      />,
    );

    expect(screen.getByRole('link', { name: 'Explore project' })).toHaveAttribute(
      'href',
      '/products/walday',
    );
  });

  it('renders the published action as a footer link with a decorative arrow', () => {
    const { container } = renderWithProviders(
      <ProductCard
        {...base}
        description="Approved summary."
        detailAction={{ status: 'published', href: '/products/walday', label: 'Explore project' }}
      />,
    );
    const links = container.querySelectorAll('a');

    expect(links).toHaveLength(1);

    const link = links[0];

    expect(link?.className).toContain('mt-auto');
    expect(link?.className).toContain('pt-(--space-4)');
    expect(link?.className).toContain('underline');
    expect(link?.className).toContain('ecosystem-explore-link');
    expect(link).toHaveAttribute('data-ecosystem-explore-link', 'true');

    const arrow = link?.querySelector('svg');

    expect(arrow).toHaveAttribute('aria-hidden', 'true');
    expect(arrow).toHaveAttribute('data-ecosystem-explore-arrow', 'true');
    expect(arrow?.parentElement).toBe(link);
  });

  it('adds no link, arrow, or link styling to a pending card', () => {
    const { container } = renderWithProviders(
      <ProductCard {...base} detailAction={pendingAction} />,
    );

    expect(container.querySelector('a')).toBeNull();
    expect(container.querySelector('svg')).toBeNull();
    expect(container.querySelector('[data-ecosystem-explore-link]')).toBeNull();
    expect(container.querySelector('[data-ecosystem-explore-arrow]')).toBeNull();

    const action = container.querySelector('[data-detail-action="pending"]');

    expect(action).not.toBeNull();
    expect(action?.className).not.toContain('underline');
    expect(action?.className).not.toContain('cursor-pointer');
  });

  it('renders a visible disabled non-link with no href while unpublished', () => {
    const { container } = renderWithProviders(
      <ProductCard {...base} detailAction={pendingAction} />,
    );

    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();

    const action = container.querySelector('[data-detail-action="pending"]');

    expect(action).toHaveAttribute('aria-disabled', 'true');
    expect(action).not.toHaveAttribute('href');
    expect(action).toHaveTextContent('Explore project');
    expect(action).toHaveTextContent('Coming soon');
  });

  it('omits unapproved description and state but keeps the name and action', () => {
    renderWithProviders(<ProductCard {...base} detailAction={pendingAction} />);

    expect(screen.getByRole('heading', { level: 3, name: 'Walday' })).toBeInTheDocument();
    expect(screen.getByText(/Coming soon/)).toBeInTheDocument();
  });

  it('renders the neutral review marker only when supplied', () => {
    const { container, rerender } = renderWithProviders(
      <ProductCard {...base} detailAction={pendingAction} />,
    );

    expect(container.querySelector('[data-review-availability]')).toBeNull();

    rerender(
      <ProductCard
        {...base}
        reviewAvailabilityMarker="Status pending owner approval"
        detailAction={pendingAction}
      />,
    );

    expect(container.querySelector('[data-review-availability]')).toHaveTextContent(
      'Status pending owner approval',
    );
  });
});

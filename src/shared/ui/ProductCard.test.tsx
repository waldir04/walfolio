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

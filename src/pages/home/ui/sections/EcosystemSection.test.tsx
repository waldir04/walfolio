import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import { renderWithProviders } from '@/test/render';

import type { ProductView } from '../../model/presenters';
import { EcosystemSection } from './EcosystemSection';

const pendingVisual: AssetView = {
  id: 'asset-walday-visual',
  role: 'decorative',
  source: 'pending',
  src: null,
  alt: null,
  aspectRatio: '4 / 3',
  context: 'product-visual',
};

const pendingAction: ProductView['detailAction'] = {
  status: 'pending',
  label: 'Explore project',
  comingSoonLabel: 'Coming soon',
};

const walday: ProductView = {
  id: 'walday',
  name: 'Walday',
  description: 'A planner for focused days.',
  availability: 'In development',
  reviewAvailabilityMarker: null,
  detailAction: pendingAction,
  visual: pendingVisual,
};

const walplay: ProductView = {
  id: 'walplay',
  name: 'Walplay',
  description: null,
  availability: null,
  reviewAvailabilityMarker: null,
  detailAction: pendingAction,
  visual: null,
};

const renderEcosystem = (products: readonly ProductView[]) =>
  renderWithProviders(
    <EcosystemSection heading="Wal Ecosystem" supporting={null} products={products} />,
  );

describe('EcosystemSection', () => {
  it('renders exactly two cards with a stacked mobile, two-column desktop grid', () => {
    const { container } = renderEcosystem([walday, walplay]);

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Walday' })).toBeInTheDocument();
    expect(screen.getByText('In development')).toBeInTheDocument();
    expect(container.querySelector('.grid-cols-1')).not.toBeNull();
    expect(container.querySelector('.md\\:grid-cols-2')).not.toBeNull();
  });

  it('omits description and state when unapproved while keeping the required action', () => {
    renderEcosystem([walplay]);

    expect(screen.getByRole('heading', { level: 3, name: 'Walplay' })).toBeInTheDocument();
    expect(screen.queryByText('A planner for focused days.')).toBeNull();
    expect(screen.getByText(/Coming soon/)).toBeInTheDocument();
  });

  it('renders a visible disabled non-link action while detail pages are unpublished', () => {
    const { container } = renderEcosystem([walday, walplay]);

    const actions = container.querySelectorAll('[data-detail-action="pending"]');

    expect(actions).toHaveLength(2);
    for (const action of actions) {
      expect(action).toHaveAttribute('aria-disabled', 'true');
      expect(action).not.toHaveAttribute('href');
    }
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('carries no roadmap, traction, testimonial, price, or external application claim', () => {
    const { container } = renderEcosystem([walday, walplay]);

    expect(container.textContent ?? '').not.toMatch(
      /roadmap|\bQ[1-4]\b|\d+\s+users|testimonial|\$|price/i,
    );
  });

  it('shows the neutral review marker only when the view supplies one', () => {
    const { rerender } = renderEcosystem([walday]);

    expect(document.querySelector('[data-review-availability]')).toBeNull();

    rerender(
      <EcosystemSection
        heading="Wal Ecosystem"
        supporting={null}
        products={[{ ...walday, reviewAvailabilityMarker: 'Status pending owner approval' }]}
      />,
    );

    expect(document.querySelector('[data-review-availability]')).toHaveTextContent(
      'Status pending owner approval',
    );
  });
});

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

const walday: ProductView = {
  id: 'walday',
  name: 'Walday',
  description: 'A planner for focused days.',
  status: 'In development',
  detailLink: null,
  visual: pendingVisual,
};

const walplay: ProductView = {
  id: 'walplay',
  name: 'Walplay',
  description: 'A playground for experiments.',
  status: 'Early prototype',
  detailLink: null,
  visual: null,
};

const renderEcosystem = (products: readonly ProductView[], pendingIds: readonly string[] = []) =>
  renderWithProviders(
    <EcosystemSection
      heading="Wal Ecosystem"
      supporting={null}
      products={products}
      pendingIds={pendingIds}
    />,
  );

describe('EcosystemSection', () => {
  it('renders exactly the two products with textual status and a two-column grid', () => {
    const { container } = renderEcosystem([walday, walplay]);

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Walday' })).toBeInTheDocument();
    expect(screen.getByText('In development')).toBeInTheDocument();
    expect(screen.getByText('Early prototype')).toBeInTheDocument();
    expect(container.querySelector('.md\\:grid-cols-2')).not.toBeNull();
  });

  it('renders no product detail link while no destination exists', () => {
    renderEcosystem([walday, walplay]);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('carries no availability, roadmap, traction, testimonial, or price claim', () => {
    const { container } = renderEcosystem([walday, walplay]);

    expect(container.textContent ?? '').not.toMatch(
      /coming soon|\bQ[1-4]\b|roadmap|\d+\s+users|testimonial|\$|price/i,
    );
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('accepts a third entry without changing the type or grid contract', () => {
    const { container } = renderEcosystem([
      walday,
      walplay,
      { ...walday, id: 'walnotes', name: 'Walnotes' },
    ]);

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3);
    expect(container.querySelector('.md\\:grid-cols-2')).not.toBeNull();
  });

  it('marks pending product slots', () => {
    renderEcosystem([], ['walday', 'walplay']);

    expect(document.querySelector('[data-pending-content="walday"]')).not.toBeNull();
  });
});

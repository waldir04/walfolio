import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import { renderWithProviders } from '@/test/render';

import type { ProductView } from '../../model/presenters';
import { EcosystemSection } from './EcosystemSection';

const walplayVisual: AssetView = {
  id: 'asset-walplay-visual',
  role: 'meaningful',
  source: 'approved',
  src: '/projects/walplay/en/home.png',
  alt: 'Walplay home screen showing entertainment discovery.',
  aspectRatio: '1425 / 1892',
  context: 'product-visual',
};

const waldayVisual: AssetView = {
  id: 'asset-walday-visual',
  role: 'meaningful',
  source: 'approved',
  src: '/projects/walday/en/home.png',
  alt: 'Walday home screen showing the daily dashboard.',
  aspectRatio: '1425 / 1495',
  context: 'product-visual',
};

const walplay: ProductView = {
  id: 'walplay',
  name: 'Walplay',
  description: 'Walplay summary.',
  availability: 'Functional prototype',
  reviewAvailabilityMarker: null,
  detailAction: {
    status: 'published',
    href: '/products/walplay',
    label: 'Explore project',
  },
  visual: walplayVisual,
};

const walday: ProductView = {
  id: 'walday',
  name: 'Walday',
  description: 'Walday summary.',
  availability: 'Functional prototype',
  reviewAvailabilityMarker: null,
  detailAction: {
    status: 'published',
    href: '/products/walday',
    label: 'Explore project',
  },
  visual: waldayVisual,
};

const renderEcosystem = (products: readonly ProductView[]) =>
  renderWithProviders(
    <EcosystemSection heading="Wal Ecosystem" supporting={null} products={products} />,
  );

describe('EcosystemSection', () => {
  it('renders exactly two cards in the order Walplay, Walday', () => {
    const { container } = renderEcosystem([walplay, walday]);

    expect(container.querySelectorAll('article')).toHaveLength(2);
    expect(container.querySelectorAll('h3')).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Walplay' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Walday' })).toBeInTheDocument();
    expect(container.querySelector('.grid-cols-1')).not.toBeNull();
    expect(container.querySelector('.md\\:grid-cols-2')).not.toBeNull();
  });

  it('renders the approved summary, one screenshot, the shared status, and a detail link per card', () => {
    const { container } = renderEcosystem([walplay, walday]);

    expect(screen.getByText('Walplay summary.')).toBeInTheDocument();
    expect(screen.getByText('Walday summary.')).toBeInTheDocument();
    expect(screen.getAllByText('Functional prototype')).toHaveLength(2);
    expect(container.querySelectorAll('article img')).toHaveLength(2);
    expect(screen.getAllByRole('link', { name: 'Explore project' })).toHaveLength(2);
  });

  it('links each card to a working internal detail page', () => {
    renderEcosystem([walplay, walday]);

    const links = screen.getAllByRole('link', { name: 'Explore project' });

    expect(links[0]).toHaveAttribute('href', '/products/walplay');
    expect(links[1]).toHaveAttribute('href', '/products/walday');
    expect(links[0]).not.toHaveAttribute('target');
  });

  it('renders no third card, collage, gallery, or generic availability claim', () => {
    const { container } = renderEcosystem([walplay, walday]);

    expect(container.querySelectorAll('article')).toHaveLength(2);
    expect(container.textContent ?? '').not.toMatch(/Available|In development|Walfolio/i);
    expect(container.querySelector('[data-detail-action="pending"]')).toBeNull();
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

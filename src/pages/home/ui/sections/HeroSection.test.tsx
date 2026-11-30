import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { HeroSection } from './HeroSection';

const primary: LinkView = {
  id: 'hero-primary',
  label: 'Contact',
  href: '#contact',
  external: false,
  newContext: false,
};
const secondary: LinkView = {
  id: 'hero-secondary',
  label: 'Ecosystem',
  href: '#ecosystem',
  external: false,
  newContext: false,
};
const portrait: AssetView = {
  id: 'asset-hero-portrait',
  role: 'meaningful',
  source: 'pending',
  src: null,
  alt: null,
  aspectRatio: '3 / 4',
  context: 'hero-portrait',
};
const brush: AssetView = {
  id: 'asset-hero-brush',
  role: 'decorative',
  source: 'pending',
  src: null,
  alt: null,
  aspectRatio: '1 / 1',
  context: 'hero-brush',
};

const renderHero = (paragraph: string | null) =>
  renderWithProviders(
    <HeroSection
      headline="Waldir"
      headlineProvisional
      eyebrow="Eyebrow"
      paragraph={paragraph}
      primary={primary}
      secondary={secondary}
      portrait={portrait}
      brush={brush}
      onNavigate={vi.fn()}
    />,
  );

describe('HeroSection', () => {
  it('renders the only H1 and both registry actions', () => {
    renderHero('Supporting paragraph');

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'Waldir' })).toHaveAttribute(
      'data-provisional',
      'true',
    );
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: 'Ecosystem' })).toHaveAttribute('href', '#ecosystem');
    expect(screen.getByText('Supporting paragraph')).toBeInTheDocument();
    expect(screen.getByText('Eyebrow')).toBeInTheDocument();
  });

  it('renders pending copy through the marked development marker', () => {
    renderHero(null);

    expect(document.querySelector('[data-pending-content="hero-copy"]')).not.toBeNull();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('uses asset slots for the portrait and hides the decoration', () => {
    const { container } = renderHero(null);

    expect(container.querySelector('[data-pending-asset="asset-hero-portrait"]')).not.toBeNull();
    const brushSlot = container.querySelector('[data-pending-asset="asset-hero-brush"]');
    expect(brushSlot).toHaveAttribute('aria-hidden', 'true');
  });

  it('makes no invented metric, client, or availability claim', () => {
    const { container } = renderHero(null);

    expect(container.textContent ?? '').not.toMatch(/%|\d+\+ clients|available for hire/i);
  });
});

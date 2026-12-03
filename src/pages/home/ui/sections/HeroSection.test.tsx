import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { HeroSection } from './HeroSection';

const primary: LinkView = {
  id: 'hero-primary',
  label: 'Explorar el ecosistema Wal',
  href: '#ecosystem',
  external: false,
  newContext: false,
};
const secondary: LinkView = {
  id: 'hero-secondary',
  label: 'Experiencia profesional',
  href: '#experience',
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
      onNavigate={vi.fn()}
    />,
  );

describe('HeroSection', () => {
  it('renders the only H1 and both registry actions as anchors', () => {
    renderHero('Supporting paragraph');

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'Waldir' })).toHaveAttribute(
      'data-provisional',
      'true',
    );
    expect(screen.getByRole('link', { name: 'Explorar el ecosistema Wal' })).toHaveAttribute(
      'href',
      '#ecosystem',
    );
    expect(screen.getByRole('link', { name: 'Experiencia profesional' })).toHaveAttribute(
      'href',
      '#experience',
    );
    expect(screen.getByText('Supporting paragraph')).toBeInTheDocument();
    expect(screen.getByText('Eyebrow')).toBeInTheDocument();
  });

  it('omits pending copy instead of rendering a review marker', () => {
    renderHero(null);

    expect(document.querySelector('[data-pending-content="hero-copy"]')).toBeNull();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('renders exactly one Hero visual: the personal portrait', () => {
    const { container } = renderHero(null);

    expect(container.querySelector('[data-pending-asset="asset-hero-portrait"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-pending-asset]')).toHaveLength(1);
    expect(container.querySelector('[data-pending-asset="asset-hero-brush"]')).toBeNull();
    expect(container.querySelector('[data-hero-visuals="true"]')?.children).toHaveLength(1);
  });

  it('does not render a Contact action', () => {
    renderHero(null);

    expect(screen.queryByRole('link', { name: 'Contact' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Contacto' })).toBeNull();
  });

  it('keeps the primary and secondary actions visually distinguishable', () => {
    renderHero(null);

    const primaryAction = screen.getByRole('link', { name: /Explorar el ecosistema Wal/ });
    const secondaryAction = screen.getByRole('link', { name: /Experiencia profesional/ });

    expect(primaryAction.className).toContain('bg-teal-primary-accessible');
    expect(secondaryAction.className).toContain('border-teal-primary');
    expect(primaryAction.className).not.toBe(secondaryAction.className);
  });

  it('stacks the actions at equal width on mobile and lets Spanish labels wrap', () => {
    renderHero(null);

    const actions = screen.getByRole('link', { name: /Explorar el ecosistema Wal/ }).parentElement;

    expect(actions?.className).toContain('flex-col');
    expect(actions?.className).toContain('sm:flex-row');

    for (const name of [/Explorar el ecosistema Wal/, /Experiencia profesional/]) {
      const action = screen.getByRole('link', { name });
      expect(action).toHaveClass('w-full');
      expect(action).toHaveClass('sm:w-auto');
    }
  });

  it('makes no invented metric, client, or availability claim', () => {
    const { container } = renderHero(null);

    expect(container.textContent ?? '').not.toMatch(/%|\d+\+ clients|available for hire/i);
  });
});

import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { HeroSection } from './HeroSection';

const primary: LinkView = {
  id: 'hero-primary',
  label: 'Explore the Wal Ecosystem',
  href: '#ecosystem',
  external: false,
  newContext: false,
};
const secondary: LinkView = {
  id: 'hero-secondary',
  label: 'Professional Experience',
  href: '#experience',
  external: false,
  newContext: false,
};
const github: LinkView = {
  id: 'hero-github',
  label: 'Waldir on GitHub',
  href: 'https://github.com/waldir04',
  external: true,
  newContext: true,
};
const portrait: AssetView = {
  id: 'asset-hero-portrait',
  role: 'meaningful',
  source: 'approved',
  src: '/images/home/hero-portrait.jpeg',
  alt: 'Portrait photograph of Waldir.',
  aspectRatio: '1 / 1',
  context: 'hero-portrait',
};

const renderHero = (paragraphs: readonly string[] = ['First paragraph.', 'Second paragraph.']) =>
  renderWithProviders(
    <HeroSection
      headline="Frontend Developer"
      paragraphs={paragraphs}
      primary={primary}
      secondary={secondary}
      github={github}
      portrait={portrait}
      onNavigate={vi.fn()}
    />,
  );

describe('HeroSection', () => {
  it('renders the role title as the single H1 with both approved paragraphs', () => {
    renderHero();

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Frontend Developer' }),
    ).not.toHaveAttribute('data-provisional');
    expect(screen.getByText('First paragraph.').tagName).toBe('P');
    expect(screen.getByText('Second paragraph.').tagName).toBe('P');
  });

  it('keeps the two in-page actions and destinations', () => {
    renderHero();

    expect(screen.getByRole('link', { name: 'Explore the Wal Ecosystem' })).toHaveAttribute(
      'href',
      '#ecosystem',
    );
    expect(screen.getByRole('link', { name: 'Professional Experience' })).toHaveAttribute(
      'href',
      '#experience',
    );
  });

  it('renders a discreet GitHub link with an accessible name and safe new context', () => {
    renderHero();

    const link = screen.getByRole('link', { name: 'Waldir on GitHub' });

    expect(link).toHaveAttribute('href', 'https://github.com/waldir04');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('data-hero-github', 'true');
    expect(link).toHaveTextContent('Waldir on GitHub');
    expect(link.className).toContain('bg-surface-pale-teal');
    expect(link.className).toContain('rounded-pill');
    expect(link.className).not.toContain('bg-teal-primary-accessible');
    expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders the portrait on the right as the only Hero visual', () => {
    const { container } = renderHero();

    const visuals = container.querySelector('[data-hero-visuals="true"]');
    const image = visuals?.querySelector('img');

    expect(image).toHaveAttribute('src', '/images/home/hero-portrait.jpeg');
    expect(image).toHaveAttribute('alt', 'Portrait photograph of Waldir.');
    expect(image).toHaveAttribute('loading', 'eager');
    expect(visuals?.children).toHaveLength(1);
  });

  it('does not render a Contact action', () => {
    renderHero();

    expect(screen.queryByRole('link', { name: 'Contact' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Contacto' })).toBeNull();
  });

  it('makes no invented metric, client, or availability claim', () => {
    const { container } = renderHero();

    expect(container.textContent ?? '').not.toMatch(/%|\d+\+ clients|available for hire/i);
  });
});

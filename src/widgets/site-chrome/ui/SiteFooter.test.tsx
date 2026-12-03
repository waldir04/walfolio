import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { SiteFooter } from './SiteFooter';

const explore: readonly LinkView[] = [
  { id: 'top', label: 'Walfolio', href: '#top', external: false, newContext: false },
  { id: 'about', label: 'About', href: '#about', external: false, newContext: false },
  { id: 'skills', label: 'Skills', href: '#skills', external: false, newContext: false },
  {
    id: 'experience',
    label: 'Experience',
    href: '#experience',
    external: false,
    newContext: false,
  },
  { id: 'ecosystem', label: 'Ecosystem', href: '#ecosystem', external: false, newContext: false },
];

const connect: readonly LinkView[] = [
  {
    id: 'email',
    label: 'Email Waldir',
    href: 'mailto:hello@example.test',
    external: true,
    newContext: false,
  },
];

const labels = { explore: 'Explore', connect: 'Connect' };

describe('SiteFooter', () => {
  it('renders the brand, approved line, Explore, and Connect groups', () => {
    renderWithProviders(
      <SiteFooter
        brand="Walfolio"
        line="Professional portfolio."
        explore={explore}
        connect={connect}
        legal={null}
        labels={labels}
        onNavigate={vi.fn()}
      />,
    );

    expect(screen.getAllByText('Walfolio').length).toBeGreaterThan(0);
    expect(screen.getByText('Professional portfolio.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Explore' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Connect' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Email Waldir' })).toHaveAttribute(
      'href',
      'mailto:hello@example.test',
    );
  });

  it('omits a pending line instead of rendering a review marker', () => {
    renderWithProviders(
      <SiteFooter
        brand="Walfolio"
        line={null}
        explore={explore}
        connect={[]}
        legal={null}
        labels={labels}
        onNavigate={vi.fn()}
      />,
    );

    expect(document.querySelector('[data-pending-content]')).toBeNull();
    expect(screen.getAllByText('Walfolio').length).toBeGreaterThan(0);
  });

  it('omits the legal line unless approved', () => {
    const { rerender } = renderWithProviders(
      <SiteFooter
        brand="Walfolio"
        line={null}
        explore={explore}
        connect={[]}
        legal={null}
        labels={labels}
        onNavigate={vi.fn()}
      />,
    );
    expect(screen.queryByText('Registered example entity')).toBeNull();

    rerender(
      <SiteFooter
        brand="Walfolio"
        line={null}
        explore={explore}
        connect={[]}
        legal="Registered example entity"
        labels={labels}
        onNavigate={vi.fn()}
      />,
    );
    expect(screen.getByText('Registered example entity')).toBeInTheDocument();
  });

  it('reuses the approved Connect destinations and omits Contact from Explore', () => {
    renderWithProviders(
      <SiteFooter
        brand="Walfolio"
        line={null}
        explore={explore}
        connect={connect}
        legal={null}
        labels={labels}
        onNavigate={vi.fn()}
      />,
    );

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('link', { name: 'Email Waldir' })).toHaveAttribute(
      'href',
      'mailto:hello@example.test',
    );
    expect(screen.queryByRole('link', { name: 'Contact' })).toBeNull();
  });
});

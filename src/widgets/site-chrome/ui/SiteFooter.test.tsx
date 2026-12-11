import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { formatCopyright } from '@/shared/lib/copyright';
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

  it('renders the personal brand, three Connect links, and the computed copyright year', () => {
    const connectLinks: readonly LinkView[] = [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/waldir04',
        external: true,
        newContext: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/waldirmartinez',
        external: true,
        newContext: true,
      },
      {
        id: 'email',
        label: 'Email',
        href: 'mailto:waldir04@gmail.com',
        external: false,
        newContext: false,
      },
    ];
    const year = new Date().getFullYear();

    renderWithProviders(
      <SiteFooter
        brand="Waldir"
        line={null}
        explore={[
          { id: 'top', label: 'Home', href: '#top', external: false, newContext: false },
          { id: 'about', label: 'About Me', href: '#about', external: false, newContext: false },
        ]}
        connect={connectLinks}
        legal={formatCopyright('© {year} Waldir', year)}
        labels={labels}
        onNavigate={vi.fn()}
      />,
    );

    expect(screen.getByText('Waldir')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#top');
    expect(screen.getByRole('link', { name: 'About Me' })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/waldir04',
    );
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/waldirmartinez',
    );
    expect(screen.getByText(`© ${new Date().getFullYear()} Waldir`)).toBeInTheDocument();
    expect(screen.getByText(`© ${new Date().getFullYear()} Waldir`).textContent).toContain(
      String(year),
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

import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { ContactSection } from './ContactSection';

const email: LinkView = {
  id: 'email',
  label: 'Email Waldir',
  href: 'mailto:hello@example.test',
  external: true,
  newContext: false,
};
const profile: LinkView = {
  id: 'profile',
  label: 'Professional profile',
  href: 'https://example.test/profile',
  external: true,
  newContext: true,
};

describe('ContactSection', () => {
  it('renders an approved invitation and destinations without a form', () => {
    const { container } = renderWithProviders(
      <ContactSection
        heading="Contact"
        invitation="Reach out to talk about work."
        actions={[email, profile]}
        onNavigate={vi.fn()}
      />,
    );

    expect(container.querySelector('section#contact')).toHaveClass('bg-(--surface-dark)');
    expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toHaveClass('text-white');
    expect(screen.getByText('Reach out to talk about work.')).toHaveClass('text-white');
    expect(screen.getByRole('link', { name: 'Email Waldir' })).toHaveAttribute(
      'href',
      'mailto:hello@example.test',
    );
    expect(container.querySelector('form, input, textarea, select')).toBeNull();
  });

  it('announces a new-context destination', () => {
    renderWithProviders(
      <ContactSection
        heading="Contact"
        invitation="Reach out."
        actions={[profile]}
        onNavigate={vi.fn()}
      />,
    );

    const link = screen.getByRole('link', { name: /Professional profile/ });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAccessibleName('Professional profile (opens in a new tab)');
  });

  it('renders the heading alone when the invitation is pending and no destination is approved', () => {
    renderWithProviders(
      <ContactSection heading="Contact" invitation={null} actions={[]} onNavigate={vi.fn()} />,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toBeInTheDocument();
    expect(screen.queryByRole('link')).toBeNull();
    expect(document.querySelector('[data-pending-content]')).toBeNull();
  });
});

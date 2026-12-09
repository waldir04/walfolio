import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { ContactSection } from './ContactSection';

const email: LinkView = {
  id: 'contact-email',
  label: 'Email',
  href: 'mailto:waldir04@gmail.com',
  external: false,
  newContext: false,
};
const linkedin: LinkView = {
  id: 'contact-linkedin',
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/waldirmartinez',
  external: true,
  newContext: true,
};
const github: LinkView = {
  id: 'contact-github',
  label: 'GitHub',
  href: 'https://github.com/waldir04',
  external: true,
  newContext: true,
};

describe('ContactSection', () => {
  it('renders the approved invitation and primary actions without a form', () => {
    const { container } = renderWithProviders(
      <ContactSection
        heading="Contact"
        invitation="Have a project in mind? Feel free to reach out."
        primaryActions={[email, linkedin]}
        complementaryActions={[github]}
        onNavigate={vi.fn()}
      />,
    );

    expect(container.querySelector('section#contact')).toHaveClass('bg-(--surface-dark)');
    expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toHaveClass('text-white');
    expect(screen.getByText('Have a project in mind? Feel free to reach out.')).toHaveClass(
      'text-white',
    );
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:waldir04@gmail.com',
    );
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/waldirmartinez',
    );
    expect(container.querySelector('form, input, textarea, select')).toBeNull();
  });

  it('renders GitHub as a visually subordinate complementary link', () => {
    const { container } = renderWithProviders(
      <ContactSection
        heading="Contact"
        invitation="Reach out."
        primaryActions={[email, linkedin]}
        complementaryActions={[github]}
        onNavigate={vi.fn()}
      />,
    );

    const link = screen.getByRole('link', { name: /GitHub/ });

    expect(link).toHaveAttribute('href', 'https://github.com/waldir04');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('data-contact-complementary', 'true');
    expect(link.className).toContain('min-h-(--layout-target-min)');
    expect(container.querySelector('ul > li > a[data-contact-complementary]')).not.toBeNull();
  });

  it('announces new-context primary destinations', () => {
    renderWithProviders(
      <ContactSection
        heading="Contact"
        invitation="Reach out."
        primaryActions={[linkedin]}
        complementaryActions={[]}
        onNavigate={vi.fn()}
      />,
    );

    const link = screen.getByRole('link', { name: /LinkedIn/ });

    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAccessibleName('LinkedIn (opens in a new tab)');
  });

  it('renders the heading alone when the invitation and actions are empty', () => {
    renderWithProviders(
      <ContactSection
        heading="Contact"
        invitation={null}
        primaryActions={[]}
        complementaryActions={[]}
        onNavigate={vi.fn()}
      />,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'Contact' })).toBeInTheDocument();
    expect(screen.queryByRole('link')).toBeNull();
    expect(document.querySelector('[data-pending-content]')).toBeNull();
  });
});

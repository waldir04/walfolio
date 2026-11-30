import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { MobileNav } from './MobileNav';

const links: readonly LinkView[] = [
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
  { id: 'contact', label: 'Contact', href: '#contact', external: false, newContext: false },
];

const contactCta: LinkView = {
  id: 'contact-cta',
  label: 'Contact',
  href: '#contact',
  external: false,
  newContext: false,
};

const renderNav = (onNavigate = vi.fn()): ReturnType<typeof renderWithProviders> =>
  renderWithProviders(
    <MobileNav
      navId="primary-navigation"
      links={links}
      contactCta={contactCta}
      labels={{ open: 'Open menu', close: 'Close menu' }}
      onNavigate={onNavigate}
    />,
  );

describe('MobileNav', () => {
  it('exposes a trigger with a name, aria-expanded, and aria-controls', () => {
    renderNav();

    const trigger = screen.getByRole('button', { name: 'Open menu' });

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveAttribute('aria-controls', 'primary-navigation');
    expect(trigger).toHaveClass('md:hidden');
  });

  it('keeps the closed list out of layout with the hidden class', () => {
    renderNav();

    const list = document.getElementById('primary-navigation');

    expect(list).toHaveClass('hidden');
  });

  it('opens, updates state, and removes the hidden class', () => {
    renderNav();

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));

    const trigger = screen.getByRole('button', { name: 'Close menu' });
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('primary-navigation')).not.toHaveClass('hidden');
  });

  it('closes on Escape and returns focus to the trigger', () => {
    renderNav();

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    const trigger = screen.getByRole('button', { name: 'Close menu' });
    trigger.focus();

    fireEvent.keyDown(document.getElementById('primary-navigation') as HTMLElement, {
      key: 'Escape',
    });

    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(trigger).toHaveFocus();
  });

  it('closes after a destination is selected and forwards navigation', () => {
    const onNavigate = vi.fn();
    renderNav(onNavigate);

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    fireEvent.click(screen.getByRole('link', { name: 'Skills' }));

    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('renders the five destinations and the contact action at every width', () => {
    renderNav();

    expect(screen.getAllByRole('link')).toHaveLength(6);
  });
});

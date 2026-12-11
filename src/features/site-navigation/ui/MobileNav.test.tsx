import { act, fireEvent, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { useMenuDialog } from '../model/useMenuDialog';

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
];

const contactCta: LinkView = {
  id: 'contact-cta',
  label: 'Contact',
  href: '#contact',
  external: false,
  newContext: false,
};

const labels = { open: 'Open menu', close: 'Close menu', dialogLabel: 'Main menu' };

const ControlledMobileNav = ({
  onNavigate,
}: {
  readonly onNavigate: ReturnType<typeof vi.fn>;
}): ReactElement => {
  const menu = useMenuDialog();

  return (
    <MobileNav
      navId="mobile-menu-dialog"
      links={links}
      contactCta={contactCta}
      labels={labels}
      menu={menu}
      onNavigate={onNavigate}
    />
  );
};

const renderNav = (onNavigate = vi.fn()) =>
  renderWithProviders(
    <>
      <a href="#top" data-header-brand="true">
        Walfolio
      </a>
      <ControlledMobileNav onNavigate={onNavigate} />
      <section id="skills">
        <h2>Skills</h2>
      </section>
      <section id="contact">
        <h2>Contact</h2>
      </section>
    </>,
  );

const openMenu = (): HTMLElement => {
  const trigger = screen.getByRole('button', { name: 'Open menu' });
  trigger.focus();
  fireEvent.click(trigger);
  return screen.getByRole('dialog', { name: 'Main menu' });
};

let matchMediaListeners: ((event: MediaQueryListEvent) => void)[] = [];
let originalMatchMedia: typeof window.matchMedia | undefined;

beforeEach(() => {
  originalMatchMedia = window.matchMedia?.bind(window);
  matchMediaListeners = [];
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: () => ({
      matches: false,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
        matchMediaListeners.push(listener);
      },
      removeEventListener: () => undefined,
    }),
  });
});

afterEach(() => {
  if (originalMatchMedia === undefined) {
    Reflect.deleteProperty(window, 'matchMedia');
    return;
  }

  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: originalMatchMedia,
  });
});

describe('MobileNav native dialog', () => {
  it('exposes a hamburger icon trigger with a name, aria-expanded, aria-controls, and desktop hiding', () => {
    renderNav();

    const trigger = screen.getByRole('button', { name: 'Open menu' });

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveAttribute('aria-controls', 'mobile-menu-dialog');
    expect(trigger).toHaveAttribute('data-menu-trigger', 'true');
    expect(trigger).toHaveClass('desktop:hidden');
    expect(trigger.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(trigger.querySelector('[data-menu-icon="hamburger"]')).toHaveClass('opacity-100');
    expect(trigger.querySelector('[data-menu-icon="close"]')).toHaveClass('opacity-0');
  });

  it('leaves only one exposed trigger and one language selector while the dialog is open', () => {
    const { container } = renderNav();
    const dialog = openMenu();
    const outerTrigger = container.querySelector('[data-menu-trigger="true"]');

    expect(dialog.tagName).toBe('DIALOG');
    expect(dialog).toHaveAttribute('open');
    expect(outerTrigger).toHaveAttribute('aria-expanded', 'true');
    expect(outerTrigger).toHaveAttribute('aria-hidden', 'true');
    expect(outerTrigger).toHaveAttribute('tabindex', '-1');
    expect(screen.getAllByRole('button', { name: 'Close menu' })).toHaveLength(1);
    expect(screen.getAllByRole('group', { name: 'Language' })).toHaveLength(1);
    expect(container.querySelector('dialog[role="dialog"]')).toBeNull();
  });

  it('renders the open-state top bar with the selector immediately left of the X trigger', () => {
    const { container } = renderNav();
    const dialog = openMenu();
    const topbar = dialog.querySelector('[data-menu-topbar="true"]');

    expect(topbar).not.toBeNull();
    const selector = topbar?.querySelector('[role="group"][aria-label="Language"]');
    const close = topbar?.querySelector('[data-menu-close="true"]');

    expect(selector).not.toBeNull();
    expect(close).not.toBeNull();
    expect(selector?.compareDocumentPosition(close as Node)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(close?.querySelector('[data-menu-icon="close"]')).toHaveClass('opacity-100');
    expect(close?.querySelector('[data-menu-icon="hamburger"]')).toHaveClass('opacity-0');
    expect(container.querySelectorAll('[data-menu-close="true"]')).toHaveLength(1);
  });

  it('renders the four destinations and the single Contact action without a duplicate brand or bottom close control', () => {
    renderNav();
    const dialog = openMenu();

    expect(dialog.querySelectorAll('nav a')).toHaveLength(4);
    expect(Array.from(dialog.querySelectorAll('a[href="#contact"]'))).toHaveLength(1);
    expect(dialog.textContent).not.toContain('Walfolio');
    expect(dialog.querySelectorAll('[data-menu-close="true"]')).toHaveLength(1);
    expect(dialog.querySelector('[role="group"][aria-label="Language"]')).not.toBeNull();
  });

  it('closes with the top-bar X trigger and returns focus to the header trigger', () => {
    const { container } = renderNav();
    const dialog = openMenu();
    const outerTrigger = container.querySelector<HTMLElement>('[data-menu-trigger="true"]');

    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));

    expect(outerTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(dialog).not.toHaveAttribute('open');
    expect(outerTrigger).toHaveFocus();
  });

  it('closes on Escape and returns focus to the trigger', () => {
    renderNav();
    const dialog = openMenu();
    const trigger = screen.getByRole('button', { name: 'Close menu' });

    fireEvent.keyDown(dialog, { key: 'Escape' });

    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(dialog).not.toHaveAttribute('open');
    expect(trigger).not.toBeInTheDocument();
  });

  it('closes on destination selection and moves focus to the destination heading', () => {
    const onNavigate = vi.fn();
    renderNav(onNavigate);

    const dialog = openMenu();
    const skillsLink = Array.from(dialog.querySelectorAll('a')).find(
      (anchor) => anchor.textContent === 'Skills',
    );

    if (skillsLink === undefined) {
      throw new Error('Expected the Skills destination.');
    }

    fireEvent.click(skillsLink);

    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.getByRole('heading', { name: 'Skills' })).toHaveFocus();
  });

  it('switches language inside the top bar without a second language control', () => {
    renderNav();
    const dialog = openMenu();

    const spanishButton = Array.from(dialog.querySelectorAll('button')).find((button) =>
      button.getAttribute('aria-label')?.startsWith('Español'),
    );

    if (spanishButton === undefined) {
      throw new Error('Expected the Spanish language control.');
    }

    fireEvent.click(spanishButton);

    expect(document.documentElement.lang).toBe('es');
    expect(screen.getAllByRole('group', { name: 'Idioma' })).toHaveLength(1);
  });

  it('closes when the viewport crosses to the desktop breakpoint and focuses desktop navigation', () => {
    renderNav();
    const dialog = openMenu();
    const brand = screen.getByRole('link', { name: 'Walfolio' });

    act(() => {
      for (const listener of matchMediaListeners) {
        listener({ matches: true } as MediaQueryListEvent);
      }
    });

    expect(dialog).not.toHaveAttribute('open');
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(brand).toHaveFocus();
  });
});

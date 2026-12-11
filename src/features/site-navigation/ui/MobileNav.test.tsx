import { act, fireEvent, screen, within } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { LinkView } from '@/shared/ui/ButtonLink';
import { installMatchMedia, restoreMatchMedia, setMediaQueryMatches } from '@/test/matchMedia';
import { renderWithProviders } from '@/test/render';

import { MENU_COMPLETION_BUDGET_MS } from '../model/menuMotion';
import { useMenuDialog } from '../model/useMenuDialog';

import { MobileNav } from './MobileNav';

const DESKTOP_QUERY = '(min-width: 80rem)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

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
      <section id="about">
        <h2>About</h2>
      </section>
      <section id="skills">
        <h2>Skills</h2>
      </section>
      <section id="contact">
        <h2>Contact</h2>
      </section>
    </>,
  );

const advance = (ms: number): void => {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
};

const openMenu = (): HTMLDialogElement => {
  const trigger = screen.getByRole('button', { name: 'Open menu' });
  trigger.focus();
  fireEvent.click(trigger);

  const dialog = screen.getByRole('dialog', { name: 'Main menu' });

  if (!(dialog instanceof HTMLDialogElement)) {
    throw new Error('Expected the native dialog element.');
  }

  return dialog;
};

beforeEach(() => {
  vi.useFakeTimers();
  installMatchMedia({ [DESKTOP_QUERY]: false, [REDUCED_MOTION_QUERY]: false });
});

afterEach(() => {
  restoreMatchMedia();
  vi.useRealTimers();
});

describe('MobileNav entrance choreography', () => {
  it('mounts the backdrop, panel, every destination, and the contact action while opening', () => {
    renderNav();
    const dialog = openMenu();

    expect(dialog).toHaveAttribute('data-menu-phase', 'opening');
    expect(dialog.querySelector('[data-menu-layer="backdrop"]')).not.toBeNull();
    expect(dialog.querySelector('[data-menu-layer="panel"]')).not.toBeNull();
    expect(dialog.querySelectorAll('[data-menu-item="true"]')).toHaveLength(5);
    expect(within(dialog).getAllByRole('link')).toHaveLength(5);
    expect(within(dialog).getByRole('link', { name: 'Contact' })).toBeInTheDocument();
  });

  it('advances from opening to open only after the derived budget', () => {
    renderNav();
    const dialog = openMenu();

    advance(MENU_COMPLETION_BUDGET_MS - 1);
    expect(dialog).toHaveAttribute('data-menu-phase', 'opening');

    advance(1);
    expect(dialog).toHaveAttribute('data-menu-phase', 'open');
  });

  it('activates a destination during the entrance without waiting for completion', () => {
    const onNavigate = vi.fn();
    renderNav(onNavigate);
    const dialog = openMenu();

    fireEvent.click(within(dialog).getByRole('link', { name: 'Skills' }));

    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(dialog).toHaveAttribute('data-menu-phase', 'closing');

    advance(MENU_COMPLETION_BUDGET_MS);

    expect(screen.getByRole('heading', { name: 'Skills' })).toHaveFocus();
  });
});

describe('MobileNav close paths', () => {
  const openAtRest = (): HTMLDialogElement => {
    const dialog = openMenu();
    advance(MENU_COMPLETION_BUDGET_MS);
    return dialog;
  };

  it('closes with the top-bar control after the exit budget and returns focus to the trigger', () => {
    const { container } = renderNav();
    const trigger = screen.getByRole('button', { name: 'Open menu' });
    const dialog = openAtRest();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close menu' }));

    expect(dialog).toHaveAttribute('data-menu-phase', 'closing');
    expect(dialog).toHaveAttribute('open');
    expect(within(dialog).getByRole('navigation', { name: 'Main menu' })).toBeInTheDocument();

    advance(MENU_COMPLETION_BUDGET_MS);

    expect(dialog).not.toHaveAttribute('open');
    expect(dialog).toHaveAttribute('data-menu-phase', 'closed');
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(container.querySelectorAll('[data-menu-close="true"]')).toHaveLength(0);
    expect(container.querySelectorAll('dialog nav a')).toHaveLength(0);
  });

  it('routes Escape through the same lifecycle and returns focus to the trigger', () => {
    renderNav();
    const trigger = screen.getByRole('button', { name: 'Open menu' });
    const dialog = openAtRest();

    fireEvent.keyDown(dialog, { key: 'Escape' });

    expect(dialog).toHaveAttribute('data-menu-phase', 'closing');
    expect(dialog).toHaveAttribute('open');

    advance(MENU_COMPLETION_BUDGET_MS);

    expect(dialog).not.toHaveAttribute('open');
    expect(trigger).toHaveFocus();
  });

  it('closes on destination selection and focuses the destination heading', () => {
    renderNav();
    const dialog = openAtRest();

    fireEvent.click(within(dialog).getByRole('link', { name: 'About' }));

    expect(dialog).toHaveAttribute('data-menu-phase', 'closing');

    advance(MENU_COMPLETION_BUDGET_MS);

    expect(screen.getByRole('heading', { name: 'About' })).toHaveFocus();
  });

  it('closes when the viewport crosses the desktop breakpoint and focuses desktop navigation', () => {
    renderNav();
    const brand = screen.getByRole('link', { name: 'Walfolio' });
    const dialog = openAtRest();

    act(() => {
      setMediaQueryMatches(DESKTOP_QUERY, true);
    });

    expect(dialog).toHaveAttribute('data-menu-phase', 'closing');

    advance(MENU_COMPLETION_BUDGET_MS);

    expect(dialog).not.toHaveAttribute('open');
    expect(brand).toHaveFocus();
  });

  it('opens again after closing without duplicating content', () => {
    renderNav();
    const dialog = openAtRest();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close menu' }));
    advance(MENU_COMPLETION_BUDGET_MS);

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));

    expect(dialog).toHaveAttribute('data-menu-phase', 'opening');
    expect(within(dialog).getAllByRole('link')).toHaveLength(5);
    expect(dialog.querySelectorAll('[data-menu-close="true"]')).toHaveLength(1);
  });
});

describe('MobileNav interruption and robustness', () => {
  it('interrupts the entrance when closed during opening', () => {
    renderNav();
    const trigger = screen.getByRole('button', { name: 'Open menu' });
    const dialog = openMenu();

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close menu' }));

    expect(dialog).toHaveAttribute('data-menu-phase', 'closing');

    advance(MENU_COMPLETION_BUDGET_MS);

    expect(dialog).toHaveAttribute('data-menu-phase', 'closed');
    expect(dialog).not.toHaveAttribute('open');
    expect(trigger).toHaveFocus();
  });

  it('runs exactly one close lifecycle for repeated close requests', () => {
    renderNav();
    const dialog = openMenu();
    advance(MENU_COMPLETION_BUDGET_MS);

    const closeSpy = vi.spyOn(dialog, 'close');
    const closeButton = within(dialog).getByRole('button', { name: 'Close menu' });

    fireEvent.click(closeButton);
    fireEvent.click(closeButton);

    expect(dialog).toHaveAttribute('data-menu-phase', 'closing');

    advance(MENU_COMPLETION_BUDGET_MS);

    expect(closeSpy).toHaveBeenCalledTimes(1);
    expect(dialog).toHaveAttribute('data-menu-phase', 'closed');
    closeSpy.mockRestore();
  });

  it('finalizes at the derived budget when no animation completion is reported', () => {
    renderNav();
    const trigger = screen.getByRole('button', { name: 'Open menu' });
    const dialog = openMenu();
    advance(MENU_COMPLETION_BUDGET_MS);

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close menu' }));

    advance(MENU_COMPLETION_BUDGET_MS - 1);
    expect(dialog).toHaveAttribute('open');
    expect(dialog).toHaveAttribute('data-menu-phase', 'closing');

    advance(1);
    expect(dialog).not.toHaveAttribute('open');
    expect(trigger).toHaveFocus();
  });

  it('applies open and close synchronously under reduced motion with no timer delay', () => {
    installMatchMedia({ [DESKTOP_QUERY]: false, [REDUCED_MOTION_QUERY]: true });
    renderNav();
    const trigger = screen.getByRole('button', { name: 'Open menu' });

    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Main menu' });
    expect(dialog).toHaveAttribute('data-menu-phase', 'open');

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close menu' }));

    expect(dialog).not.toHaveAttribute('open');
    expect(dialog).toHaveAttribute('data-menu-phase', 'closed');
    expect(trigger).toHaveFocus();
  });

  it('exposes exactly one close control and no duplicate links while closed', () => {
    const { container } = renderNav();

    expect(container.querySelectorAll('[data-menu-close="true"]')).toHaveLength(0);
    expect(container.querySelectorAll('dialog nav a')).toHaveLength(0);
    expect(container.querySelectorAll('a[href="#about"]')).toHaveLength(0);
    expect(screen.queryByRole('dialog')).toBeNull();

    const dialog = openMenu();

    expect(within(dialog).getAllByRole('button', { name: 'Close menu' })).toHaveLength(1);
    expect(dialog.querySelectorAll('nav a')).toHaveLength(4);
    expect(container.querySelectorAll('[data-menu-close="true"]')).toHaveLength(1);
  });
});

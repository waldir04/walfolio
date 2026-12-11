import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { contentSectionIds, pageSections } from '@/pages/home/model/sections';
import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';

const focusableSelector = 'a[href], button, input, select, textarea, [tabindex]';

describe('HomePage', () => {
  it('renders the six content sections once each in the approved order', () => {
    const { container } = renderWithProviders(<HomePage />);

    const landmarks: readonly [string, string][] = [
      ['header', 'banner'],
      ['main-content', 'main'],
      ['footer', 'contentinfo'],
    ];

    for (const [id, role] of landmarks) {
      expect(document.getElementById(id), `missing #${id}`).not.toBeNull();
      expect(container.querySelectorAll(`[role="${role}"]`).length).toBeLessThanOrEqual(1);
    }

    const orderedIds = [
      'header',
      'top',
      'skills',
      'about',
      'experience',
      'ecosystem',
      'life',
      'contact',
      'footer',
    ];

    const positions = orderedIds.map((id) => {
      const element = document.getElementById(id === 'main-content' ? 'main-content' : id);
      expect(element, `missing #${id}`).not.toBeNull();
      return Array.from(document.querySelectorAll('*')).indexOf(element as Element);
    });

    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(pageSections).toHaveLength(10);
  });

  it('exposes one main, one H1, one banner, and one contentinfo', () => {
    renderWithProviders(<HomePage />);

    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('keeps heading levels sequential without a skip', () => {
    renderWithProviders(<HomePage />);

    const levels = screen.getAllByRole('heading').map((heading) => Number(heading.tagName[1]));

    expect(levels[0]).toBe(1);
    levels.forEach((level, index) => {
      if (index > 0) {
        expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1);
      }
    });
  });

  it('makes the skip link the first focusable element, targeting #main-content', () => {
    renderWithProviders(<HomePage />);

    const focusable = Array.from(document.querySelectorAll<HTMLElement>(focusableSelector));
    const skip = screen.getByRole('link', { name: 'Skip to content' });

    expect(focusable[0]).toBe(skip);
    expect(skip.getAttribute('href')).toBe('#main-content');
  });

  it('moves focus into the main content when the skip link is activated', () => {
    renderWithProviders(<HomePage />);

    fireEvent.click(screen.getByRole('link', { name: 'Skip to content' }));

    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus();
  });

  it('omits the video section entirely while its assets and copy are pending', () => {
    const { container } = renderWithProviders(<HomePage />);

    const ecosystem = document.getElementById('ecosystem');
    const life = document.getElementById('life');
    const contact = document.getElementById('contact');

    expect(document.getElementById('video')).toBeNull();
    expect(document.getElementById('video-heading')).toBeNull();
    expect(document.getElementById('video-caption-notice')).toBeNull();
    expect(container.querySelector('video')).toBeNull();
    expect(container.querySelector('#video [role="group"]')).toBeNull();
    expect(document.querySelectorAll('a[href="#video"]')).toHaveLength(0);
    expect(ecosystem?.nextElementSibling).toBe(life);
    expect(life?.nextElementSibling).toBe(contact);
    expect(container.querySelectorAll('main > section')).toHaveLength(7);
  });

  it('renders every fragment target and no commerce, form, or extra section', () => {
    const { container } = renderWithProviders(<HomePage />);

    for (const id of contentSectionIds) {
      expect(document.getElementById(id), `missing fragment #${id}`).not.toBeNull();
    }

    expect(container.querySelectorAll('main > section')).toHaveLength(7);
    expect(document.getElementById('life')).not.toBeNull();
    expect(container.querySelector('form')).toBeNull();
    expect(container.querySelector('input, select, textarea')).toBeNull();
    expect(screen.queryByText(/shop|cart|pricing/i)).toBeNull();
  });

  it('keeps one Contact entry, one language selector, and no duplicate menu trigger', () => {
    const { container } = renderWithProviders(<HomePage />);
    const header = screen.getByRole('banner');

    expect(header.querySelectorAll('a[href="#contact"]')).toHaveLength(1);
    expect(screen.getAllByRole('group', { name: 'Language' })).toHaveLength(1);
    expect(container.querySelectorAll('[data-menu-trigger="true"]')).toHaveLength(1);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('places the language selector immediately left of the trigger at non-desktop widths', () => {
    const { container } = renderWithProviders(<HomePage />);
    const header = screen.getByRole('banner');
    const selector = header.querySelector('[role="group"][aria-label="Language"]');
    const trigger = container.querySelector('[data-menu-trigger="true"]');

    expect(selector).not.toBeNull();
    expect(trigger).not.toBeNull();
    expect(selector?.compareDocumentPosition(trigger as Node)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(selector?.parentElement).toBe(trigger?.parentElement);
  });

  it('keeps the desktop header distribution with inline navigation and no visible trigger', () => {
    const { container } = renderWithProviders(<HomePage />);
    const header = screen.getByRole('banner');
    const trigger = container.querySelector('[data-menu-trigger="true"]');
    const desktopNav = header.querySelector('[data-desktop-nav="true"]');
    const contactCta = header.querySelector('a[href="#contact"]');

    expect(desktopNav).toHaveClass('desktop:flex');
    expect(desktopNav).toHaveClass('hidden');
    expect(trigger).toHaveClass('desktop:hidden');
    expect(contactCta).not.toBeNull();
    expect(header.querySelectorAll('a[href="#contact"]')).toHaveLength(1);
  });

  it('renders exactly one motion boundary for the Hero and each seeded eligible section in order', () => {
    const { container } = renderWithProviders(<HomePage />);

    const sections = Array.from(
      container.querySelectorAll<HTMLElement>('[data-motion="true"]'),
    ).map((boundary) => boundary.getAttribute('data-motion-section'));

    expect(sections).toEqual([
      'top',
      'skills',
      'about',
      'experience',
      'ecosystem',
      'life',
      'contact',
    ]);
    expect(container.querySelectorAll('[data-motion="true"]')).toHaveLength(7);
    expect(container.querySelectorAll('[data-motion-section]')).toHaveLength(7);
  });

  it('uses only the mount recipe in the Hero and no boundary in the Footer', () => {
    const { container } = renderWithProviders(<HomePage />);
    const hero = document.getElementById('top');

    expect(hero?.querySelector('[data-motion-section="top"]')).toHaveAttribute(
      'data-motion-recipe',
      'hero',
    );
    expect(screen.getByRole('contentinfo').querySelector('[data-motion]')).toBeNull();
    expect(
      container.querySelector('main > [data-motion], header [data-motion], footer [data-motion]'),
    ).toBeNull();
  });

  it('keeps each reveal boundary inside its section landmark', () => {
    const { container } = renderWithProviders(<HomePage />);

    for (const id of ['skills', 'about', 'experience', 'ecosystem', 'life', 'contact']) {
      const section = document.getElementById(id);
      const boundary = container.querySelector(`[data-motion-section="${id}"]`);

      expect(section).not.toBeNull();
      expect(boundary).not.toBeNull();
      expect(section?.contains(boundary as Node)).toBe(true);
      expect(boundary?.parentElement?.tagName).not.toBe('SECTION');
    }
  });
});

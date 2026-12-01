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
});

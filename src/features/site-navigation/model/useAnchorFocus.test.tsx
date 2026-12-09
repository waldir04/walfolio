import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { focusAnchorTarget, isPlainLeftClick, useAnchorFocus } from './useAnchorFocus';

const Harness = (): ReactElement => {
  const { handleClick, focusByHash } = useAnchorFocus();

  return (
    <div>
      <a href="#target" onClick={handleClick}>
        Go
      </a>
      <a href="#repeated" onClick={handleClick}>
        Repeat
      </a>
      <a href="#" onClick={handleClick}>
        Placeholder
      </a>
      <a href="https://example.test" onClick={handleClick}>
        External
      </a>
      <button type="button" onClick={() => focusByHash('#repeated')}>
        Focus by hash
      </button>
      <section id="target">
        <h2 id="target-heading">Target heading</h2>
      </section>
      <section id="repeated">
        <h2 id="repeated-heading">Repeated heading</h2>
      </section>
    </div>
  );
};

describe('useAnchorFocus', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('moves focus to the destination heading on activation', () => {
    render(<Harness />);

    fireEvent.click(screen.getByRole('link', { name: 'Go' }));

    const heading = screen.getByRole('heading', { name: 'Target heading' });
    expect(heading).toHaveFocus();
    expect(heading).toHaveAttribute('tabindex', '-1');
  });

  it('still focuses the destination when the same hash is activated again', () => {
    render(<Harness />);

    const link = screen.getByRole('link', { name: 'Repeat' });
    fireEvent.click(link);
    const heading = screen.getByRole('heading', { name: 'Repeated heading' });
    expect(heading).toHaveFocus();

    heading.blur();
    fireEvent.click(link);
    expect(heading).toHaveFocus();
  });

  it('does not steal focus on initial load', () => {
    render(<Harness />);

    expect(document.activeElement).toBe(document.body);
  });

  it('scrolls to the destination when the page loads with a fragment', () => {
    const scrollIntoView = vi.fn();
    const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollIntoView');

    Object.defineProperty(Element.prototype, 'scrollIntoView', {
      configurable: true,
      writable: true,
      value: scrollIntoView,
    });
    window.history.replaceState(null, '', '/#target');

    try {
      render(<Harness />);

      expect(scrollIntoView).toHaveBeenCalledTimes(1);
      expect(scrollIntoView).toHaveBeenCalledWith({ block: 'start' });
      expect(scrollIntoView.mock.instances[0]).toBe(document.getElementById('target'));
      expect(document.activeElement).toBe(document.body);
    } finally {
      if (descriptor === undefined) {
        Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
      } else {
        Object.defineProperty(Element.prototype, 'scrollIntoView', descriptor);
      }
    }
  });

  it('does not scroll on initial load without a fragment', () => {
    const scrollIntoView = vi.fn();
    const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollIntoView');

    Object.defineProperty(Element.prototype, 'scrollIntoView', {
      configurable: true,
      writable: true,
      value: scrollIntoView,
    });

    try {
      render(<Harness />);

      expect(scrollIntoView).not.toHaveBeenCalled();
    } finally {
      if (descriptor === undefined) {
        Reflect.deleteProperty(Element.prototype, 'scrollIntoView');
      } else {
        Object.defineProperty(Element.prototype, 'scrollIntoView', descriptor);
      }
    }
  });

  it('ignores placeholder and external links', () => {
    render(<Harness />);

    const placeholder = screen.getByRole('link', { name: 'Placeholder' });
    const external = screen.getByRole('link', { name: 'External' });

    placeholder.focus();
    fireEvent.click(placeholder);
    expect(placeholder).toHaveFocus();
    expect(external).toHaveAttribute('href', 'https://example.test');
  });

  it('focuses the destination on a hash change', () => {
    render(<Harness />);

    window.location.hash = '#target';
    window.dispatchEvent(new HashChangeEvent('hashchange'));

    expect(screen.getByRole('heading', { name: 'Target heading' })).toHaveFocus();
  });

  it('focuses a target passed by hash', () => {
    render(<Harness />);

    fireEvent.click(screen.getByRole('button', { name: 'Focus by hash' }));

    expect(screen.getByRole('heading', { name: 'Repeated heading' })).toHaveFocus();
  });

  it('reports a missing target without throwing', () => {
    expect(focusAnchorTarget('does-not-exist')).toBe(false);
  });

  it('treats only plain left clicks as native navigation', () => {
    const base = {
      button: 0,
      metaKey: false,
      ctrlKey: false,
      shiftKey: false,
      altKey: false,
      defaultPrevented: false,
    };

    expect(isPlainLeftClick(base)).toBe(true);
    expect(isPlainLeftClick({ ...base, metaKey: true })).toBe(false);
    expect(isPlainLeftClick({ ...base, ctrlKey: true })).toBe(false);
    expect(isPlainLeftClick({ ...base, shiftKey: true })).toBe(false);
    expect(isPlainLeftClick({ ...base, altKey: true })).toBe(false);
    expect(isPlainLeftClick({ ...base, button: 1 })).toBe(false);
    expect(isPlainLeftClick({ ...base, defaultPrevented: true })).toBe(false);
  });
});

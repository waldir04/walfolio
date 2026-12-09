import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactElement } from 'react';

import { RevealSystem, useRevealSystem } from './RevealSystem';

const Probe = (): ReactElement => {
  const { activeHash, prefersReducedMotion } = useRevealSystem();

  return (
    <output data-testid="reveal-context">
      {activeHash}|{String(prefersReducedMotion)}
    </output>
  );
};

const contextValue = (): string => screen.getByTestId('reveal-context').textContent ?? '';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

afterEach(() => {
  window.history.replaceState(null, '', '/');
});

describe('RevealSystem', () => {
  it('initializes the active hash from the current location', () => {
    window.history.replaceState(null, '', '/#about');

    render(
      <RevealSystem>
        <Probe />
      </RevealSystem>,
    );

    expect(contextValue()).toBe('#about|false');
  });

  it('initializes with an empty hash on a clean location', () => {
    render(
      <RevealSystem>
        <Probe />
      </RevealSystem>,
    );

    expect(contextValue()).toBe('|false');
  });

  it('updates the active hash on hashchange', () => {
    render(
      <RevealSystem>
        <Probe />
      </RevealSystem>,
    );

    act(() => {
      window.history.replaceState(null, '', '/#skills');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(contextValue()).toBe('#skills|false');
  });

  it('updates the active hash on popstate', () => {
    render(
      <RevealSystem>
        <Probe />
      </RevealSystem>,
    );

    act(() => {
      window.history.replaceState(null, '', '/#experience');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    expect(contextValue()).toBe('#experience|false');
  });

  it('removes its hashchange and popstate listeners on unmount', () => {
    const addListener = vi.spyOn(window, 'addEventListener');
    const removeListener = vi.spyOn(window, 'removeEventListener');

    const { unmount } = render(
      <RevealSystem>
        <Probe />
      </RevealSystem>,
    );

    unmount();

    for (const type of ['hashchange', 'popstate'] as const) {
      const added = addListener.mock.calls.filter(([eventType]) => eventType === type);
      const removed = removeListener.mock.calls.filter(([eventType]) => eventType === type);

      expect(added.length).toBeGreaterThanOrEqual(1);
      expect(removed.length).toBe(added.length);
    }

    addListener.mockRestore();
    removeListener.mockRestore();
  });
});

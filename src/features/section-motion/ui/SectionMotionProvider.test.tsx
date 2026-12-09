import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactElement } from 'react';

import { installMatchMedia, mediaQueryListenerCount, restoreMatchMedia } from '@/test/matchMedia';

import { SectionMotionProvider, useSectionMotion } from './SectionMotionProvider';

const Probe = (): ReactElement => {
  const { activeHash, prefersReducedMotion } = useSectionMotion();

  return (
    <output data-testid="motion-context">
      {activeHash}|{String(prefersReducedMotion)}
    </output>
  );
};

const contextValue = (): string => screen.getByTestId('motion-context').textContent ?? '';

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

afterEach(() => {
  window.history.replaceState(null, '', '/');
});

describe('SectionMotionProvider', () => {
  it('initializes the active hash from the current location', () => {
    window.history.replaceState(null, '', '/#about');

    render(
      <SectionMotionProvider>
        <Probe />
      </SectionMotionProvider>,
    );

    expect(contextValue()).toBe('#about|false');
  });

  it('initializes with an empty hash on a clean location', () => {
    render(
      <SectionMotionProvider>
        <Probe />
      </SectionMotionProvider>,
    );

    expect(contextValue()).toBe('|false');
  });

  it('updates the active hash on hashchange', () => {
    render(
      <SectionMotionProvider>
        <Probe />
      </SectionMotionProvider>,
    );

    act(() => {
      window.history.replaceState(null, '', '/#skills');
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(contextValue()).toBe('#skills|false');
  });

  it('updates the active hash on popstate', () => {
    render(
      <SectionMotionProvider>
        <Probe />
      </SectionMotionProvider>,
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
      <SectionMotionProvider>
        <Probe />
      </SectionMotionProvider>,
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

const HistoryProbe = (): ReactElement => {
  const { enabled, historyRestore } = useSectionMotion();

  return (
    <output data-testid="history-context">
      {String(enabled)}|{String(historyRestore)}
    </output>
  );
};

describe('SectionMotionProvider history and subscription', () => {
  it('exposes a back/forward restore to its boundaries', () => {
    installMatchMedia();
    const spy = vi
      .spyOn(performance, 'getEntriesByType')
      .mockReturnValue([{ type: 'back_forward' } as unknown as PerformanceEntry]);

    render(
      <SectionMotionProvider>
        <HistoryProbe />
      </SectionMotionProvider>,
    );

    expect(screen.getByTestId('history-context')).toHaveTextContent('true|true');

    spy.mockRestore();
    restoreMatchMedia();
  });

  it('returns an inert context outside a provider', () => {
    render(<HistoryProbe />);

    expect(screen.getByTestId('history-context')).toHaveTextContent('false|false');
  });

  it('subscribes to the reduced-motion preference exactly once', () => {
    installMatchMedia();

    render(
      <SectionMotionProvider>
        <Probe />
      </SectionMotionProvider>,
    );

    expect(mediaQueryListenerCount('(prefers-reduced-motion: reduce)')).toBe(1);

    restoreMatchMedia();
  });
});

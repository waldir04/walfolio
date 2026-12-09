import { render, waitFor } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { installMatchMedia, restoreMatchMedia, setMediaQueryMatches } from '@/test/matchMedia';

import { useHeroPlayback } from './heroPlayback';
import { SectionMotionProvider } from '../ui/SectionMotionProvider';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const states: string[] = [];

const Probe = (): ReactElement => {
  const { state } = useHeroPlayback();

  states.push(state);

  return <span data-testid="probe" data-state={state} />;
};

const renderProbe = (): ReturnType<typeof render> =>
  render(
    <SectionMotionProvider>
      <Probe />
    </SectionMotionProvider>,
  );

const mockHistoryType = (type: string): void => {
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue([
    { type },
  ] as unknown as PerformanceEntry[]);
};

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia();
  states.length = 0;
  vi.spyOn(performance, 'getEntriesByType').mockReturnValue([]);
});

afterEach(() => {
  vi.restoreAllMocks();
});

afterAll(() => {
  restoreMatchMedia();
});

describe('useHeroPlayback', () => {
  it('arms once on a fresh load then completes to visible', async () => {
    const { getByTestId } = renderProbe();

    await waitFor(() => {
      expect(getByTestId('probe')).toHaveAttribute('data-state', 'visible');
    });

    expect(states).toContain('revealing');
    expect(states.at(-1)).toBe('visible');
  });

  it('stays inert when no provider enables playback', () => {
    const { getByTestId } = render(<Probe />);

    expect(getByTestId('probe')).toHaveAttribute('data-state', 'idle');
    expect(states).not.toContain('revealing');
  });

  it('suppresses playback when reduced motion is active', () => {
    installMatchMedia({ [reducedMotionQuery]: true });

    const { getByTestId } = renderProbe();

    expect(getByTestId('probe')).toHaveAttribute('data-state', 'visible');
    expect(states).not.toContain('revealing');
  });

  it('suppresses playback on a history restore', () => {
    mockHistoryType('back_forward');

    const { getByTestId } = renderProbe();

    expect(getByTestId('probe')).toHaveAttribute('data-state', 'visible');
    expect(states).not.toContain('revealing');
  });

  it('suppresses playback for any non-empty hash', () => {
    window.history.replaceState(null, '', '/#features');

    const { getByTestId } = renderProbe();

    expect(getByTestId('probe')).toHaveAttribute('data-state', 'visible');
    expect(states).not.toContain('revealing');
  });

  it('never re-arms on rerender', async () => {
    const { getByTestId, rerender } = renderProbe();

    await waitFor(() => {
      expect(getByTestId('probe')).toHaveAttribute('data-state', 'visible');
    });

    const revealingBefore = states.filter((state) => state === 'revealing').length;

    rerender(
      <SectionMotionProvider>
        <Probe />
      </SectionMotionProvider>,
    );

    expect(getByTestId('probe')).toHaveAttribute('data-state', 'visible');
    expect(states.filter((state) => state === 'revealing').length).toBe(revealingBefore);
  });

  it('completes to visible when reduced motion turns on after load', async () => {
    const { getByTestId } = renderProbe();

    await waitFor(() => {
      expect(getByTestId('probe')).toHaveAttribute('data-state', 'visible');
    });

    setMediaQueryMatches(reducedMotionQuery, true);

    await waitFor(() => {
      expect(getByTestId('probe')).toHaveAttribute('data-state', 'visible');
    });
  });
});

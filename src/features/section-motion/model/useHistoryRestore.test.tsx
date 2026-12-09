import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useHistoryRestore } from './useHistoryRestore';

const mockNavigationType = (type: string | null): void => {
  vi.spyOn(performance, 'getEntriesByType').mockImplementation((entryType: string) =>
    entryType === 'navigation' && type !== null ? [{ type } as unknown as PerformanceEntry] : [],
  );
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useHistoryRestore', () => {
  it('reports a back/forward navigation as a restore', () => {
    mockNavigationType('back_forward');

    const { result } = renderHook(() => useHistoryRestore());

    expect(result.current).toBe(true);
  });

  it('does not report a normal navigation as a restore', () => {
    mockNavigationType('navigate');

    const { result } = renderHook(() => useHistoryRestore());

    expect(result.current).toBe(false);
  });

  it('falls back to false when no navigation entry exists', () => {
    mockNavigationType(null);

    const { result } = renderHook(() => useHistoryRestore());

    expect(result.current).toBe(false);
  });
});

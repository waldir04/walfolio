import { useState } from 'react';

/**
 * Detects a back/forward history restore through the read-only Navigation Timing API.
 * The check is SSR-safe, adds no listener or timer, and stores no state (FR-044).
 */
const isHistoryRestore = (): boolean => {
  if (typeof performance === 'undefined' || typeof performance.getEntriesByType !== 'function') {
    return false;
  }

  const navigationEntry = performance.getEntriesByType('navigation').at(0) as
    PerformanceNavigationTiming | undefined;

  return navigationEntry?.type === 'back_forward';
};

/** Stable per-visit back/forward restore flag. */
export const useHistoryRestore = (): boolean => {
  const [historyRestore] = useState<boolean>(isHistoryRestore);

  return historyRestore;
};

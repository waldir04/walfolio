import { useCallback, useEffect, useLayoutEffect, type MouseEvent as ReactMouseEvent } from 'react';

type ClickModifiers = Pick<
  MouseEvent,
  'button' | 'metaKey' | 'ctrlKey' | 'shiftKey' | 'altKey' | 'defaultPrevented'
>;

/** A plain, unmodified primary click that the browser should handle natively. */
export const isPlainLeftClick = (event: ClickModifiers): boolean =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey &&
  !event.defaultPrevented;

const focusElementById = (id: string): boolean => {
  const target = document.getElementById(id);

  if (target === null) {
    return false;
  }

  const focusTarget =
    target.querySelector<HTMLElement>('h1, h2, h3, [data-focus-target]') ?? target;

  if (!focusTarget.hasAttribute('tabindex')) {
    focusTarget.setAttribute('tabindex', '-1');
  }

  focusTarget.focus({ preventScroll: true });
  return true;
};

/**
 * Aligns the viewport with a fragment target. Needed on first render because a cross-page
 * `/#section` link loads a fresh document and the browser attempts its native fragment scroll
 * before React has mounted the target section, leaving the page at the top.
 */
const scrollElementById = (id: string): boolean => {
  const target = document.getElementById(id);

  if (target === null) {
    return false;
  }

  target.scrollIntoView?.({ block: 'start' });
  return true;
};

export type AnchorFocus = {
  readonly handleClick: (event: ReactMouseEvent<HTMLAnchorElement>) => void;
  readonly focusByHash: (hash: string) => void;
};

/**
 * Native fragment navigation with managed focus transfer. `href="#…"` links stay real links; a
 * plain left click or a hash change moves focus to the destination heading with `preventScroll`.
 * Modified/middle clicks are left to the browser, and no focus is stolen on initial load.
 */
export const useAnchorFocus = (): AnchorFocus => {
  const handleClick = useCallback((event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) {
      return;
    }

    const href = event.currentTarget.getAttribute('href');

    if (href === null || !href.startsWith('#') || href === '#') {
      return;
    }

    focusElementById(href.slice(1));
  }, []);

  const focusByHash = useCallback((hash: string) => {
    if (hash.startsWith('#') && hash.length > 1) {
      focusElementById(hash.slice(1));
    }
  }, []);

  // A fresh document does not emit `hashchange`, so honour the incoming fragment after commit.
  // This runs before paint so the first rendered frame is already at the target section.
  useLayoutEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (window.location.hash.length > 1) {
      scrollElementById(window.location.hash.slice(1));
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const onHashChange = (): void => {
      if (window.location.hash.length > 1) {
        focusElementById(window.location.hash.slice(1));
      }
    };

    window.addEventListener('hashchange', onHashChange);

    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return { handleClick, focusByHash };
};

/** Exposed for tests that assert focus transfer without relying on jsdom navigation. */
export const focusAnchorTarget = (id: string): boolean => focusElementById(id);

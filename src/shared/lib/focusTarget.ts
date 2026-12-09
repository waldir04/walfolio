/**
 * Moves focus to the first heading or explicit focus target inside the given element. The target is
 * made programmatically focusable when needed, and `preventScroll` keeps the browser's scrolling
 * behaviour (native fragment navigation or this feature's own scroll) in control.
 */
export const focusElementById = (id: string): boolean => {
  if (typeof document === 'undefined') {
    return false;
  }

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

/** Exposed for tests that assert focus transfer without relying on jsdom navigation. */
export const focusAnchorTarget = (id: string): boolean => focusElementById(id);

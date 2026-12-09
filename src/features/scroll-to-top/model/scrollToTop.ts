/** True when the visitor asked the platform to reduce non-essential motion. */
const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Returns the current document to its beginning with the platform's own scrolling. Smooth motion
 * is the default and becomes an immediate jump when reduced motion is requested. Engines that do
 * not accept the option object fall back to the two-argument form.
 */
export const scrollToTop = (): void => {
  if (typeof window === 'undefined') {
    return;
  }

  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

  try {
    window.scrollTo({ top: 0, behavior });
  } catch {
    window.scrollTo(0, 0);
  }
};

import { MotionConfig } from 'motion/react';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

import { usePrefersReducedMotion } from '../model/usePrefersReducedMotion';

type RevealSystemContextValue = {
  readonly activeHash: string;
  readonly prefersReducedMotion: boolean;
  /** False for a boundary rendered outside the Home provider; such boundaries stay inert. */
  readonly enabled: boolean;
};

const RevealSystemContext = createContext<RevealSystemContextValue | null>(null);

const INERT_CONTEXT: RevealSystemContextValue = {
  activeHash: '',
  prefersReducedMotion: false,
  enabled: false,
};

const currentHash = (): string => (typeof window === 'undefined' ? '' : window.location.hash);

export type RevealSystemProps = {
  readonly children: ReactNode;
};

/**
 * Home-scoped provider for the reveal system. It owns only the shared hash and reduced-motion
 * preferences and applies the global Motion reduced-motion policy; section content, locale, and
 * navigation remain with their existing owners.
 */
export const RevealSystem = ({ children }: RevealSystemProps): ReactElement => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeHash, setActiveHash] = useState<string>(currentHash);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const syncHash = (): void => setActiveHash(window.location.hash);

    // Keep the context value correct if the fragment changed between render and subscription.
    syncHash();
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);

    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  const value = useMemo<RevealSystemContextValue>(
    () => ({ activeHash, prefersReducedMotion, enabled: true }),
    [activeHash, prefersReducedMotion],
  );

  return (
    <RevealSystemContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </RevealSystemContext.Provider>
  );
};

/** Reads the shared reveal context; returns an inert context outside `RevealSystem`. */
export const useRevealSystem = (): RevealSystemContextValue =>
  useContext(RevealSystemContext) ?? INERT_CONTEXT;

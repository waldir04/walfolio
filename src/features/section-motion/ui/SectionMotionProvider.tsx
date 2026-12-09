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

import { useHistoryRestore } from '../model/useHistoryRestore';
import { usePrefersReducedMotion } from '../model/usePrefersReducedMotion';

type SectionMotionContextValue = {
  readonly activeHash: string;
  readonly prefersReducedMotion: boolean;
  readonly historyRestore: boolean;
  /** False for a boundary rendered outside a provider; such boundaries stay inert. */
  readonly enabled: boolean;
};

const SectionMotionContext = createContext<SectionMotionContextValue | null>(null);

const INERT_CONTEXT: SectionMotionContextValue = {
  activeHash: '',
  prefersReducedMotion: false,
  historyRestore: false,
  enabled: false,
};

const currentHash = (): string => (typeof window === 'undefined' ? '' : window.location.hash);

export type SectionMotionProviderProps = {
  readonly children: ReactNode;
};

/**
 * Page-scoped provider for the shared section-motion system. It owns only the shared hash,
 * reduced-motion, and history-restore state and applies the global Motion reduced-motion policy;
 * section content, locale, and navigation remain with their existing owners.
 */
export const SectionMotionProvider = ({ children }: SectionMotionProviderProps): ReactElement => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const historyRestore = useHistoryRestore();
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

  const value = useMemo<SectionMotionContextValue>(
    () => ({ activeHash, prefersReducedMotion, historyRestore, enabled: true }),
    [activeHash, prefersReducedMotion, historyRestore],
  );

  return (
    <SectionMotionContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SectionMotionContext.Provider>
  );
};

/** Reads the shared motion context; returns an inert context outside a provider. */
export const useSectionMotion = (): SectionMotionContextValue =>
  useContext(SectionMotionContext) ?? INERT_CONTEXT;

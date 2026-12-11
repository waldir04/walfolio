import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

import { usePrefersReducedMotion } from '@/features/section-motion';

import { MENU_COMPLETION_BUDGET_MS, type CloseIntent, type MenuPhase } from './menuMotion';
import { focusAnchorTarget } from './useAnchorFocus';

const DESKTOP_MEDIA_QUERY = '(min-width: 80rem)';
const DESKTOP_FOCUS_SELECTOR = '[data-desktop-nav] a, [data-header-brand]';

export type MenuDialog = {
  readonly phase: MenuPhase;
  readonly isOpen: boolean;
  readonly dialogOpen: boolean;
  readonly closeIntent: CloseIntent;
  readonly contentMounted: boolean;
  readonly dialogRef: RefObject<HTMLDialogElement | null>;
  readonly triggerRef: RefObject<HTMLButtonElement | null>;
  readonly open: () => void;
  readonly close: (intent?: CloseIntent) => void;
  readonly closeAndFocusDestination: (href: string) => void;
};

/**
 * Native `<dialog>` menu lifecycle as an explicit phase machine.
 *
 * `showModal()` still supplies the top layer, inert background, focus containment, Escape
 * dismissal, and focus return. The machine only adds deterministic choreography: entrance runs
 * once per open cycle, every close path converges on `closing`, and finalization is bounded by the
 * derived completion budget so a missing animation report can never leave the menu stuck. Reduced
 * motion collapses both transitions to synchronous state changes with no timer.
 */
export const useMenuDialog = (): MenuDialog => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const reducedMotionRef = useRef(prefersReducedMotion);

  const [phase, setPhaseState] = useState<MenuPhase>('closed');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [closeIntent, setCloseIntent] = useState<CloseIntent>({ kind: 'none' });

  const phaseRef = useRef<MenuPhase>('closed');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const entranceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setPhase = useCallback((next: MenuPhase): void => {
    phaseRef.current = next;
    setPhaseState(next);
  }, []);

  const clearTimers = useCallback((): void => {
    if (entranceTimerRef.current !== null) {
      clearTimeout(entranceTimerRef.current);
      entranceTimerRef.current = null;
    }

    if (exitTimerRef.current !== null) {
      clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  }, []);

  const applyFocus = useCallback((intent: CloseIntent): void => {
    switch (intent.kind) {
      case 'trigger':
        triggerRef.current?.focus();
        break;
      case 'destination':
        if (intent.href.startsWith('#') && intent.href.length > 1) {
          focusAnchorTarget(intent.href.slice(1));
        }
        break;
      case 'desktop':
        document.querySelector<HTMLElement>(DESKTOP_FOCUS_SELECTOR)?.focus();
        break;
      case 'none':
        break;
    }
  }, []);

  const finalize = useCallback(
    (intent: CloseIntent): void => {
      if (phaseRef.current === 'closed') {
        return;
      }

      clearTimers();
      setPhase('closed');
      setDialogOpen(false);

      const dialog = dialogRef.current;

      if (dialog?.open === true) {
        dialog.close();
      } else {
        dialog?.removeAttribute('open');
      }

      // Applied after `close()` so destination/desktop focus wins over native focus return.
      applyFocus(intent);
    },
    [applyFocus, clearTimers, setPhase],
  );

  const requestClose = useCallback(
    (intent: CloseIntent): void => {
      const current = phaseRef.current;

      if (current === 'closed' || current === 'closing') {
        return;
      }

      setCloseIntent(intent);

      if (reducedMotionRef.current) {
        finalize(intent);
        return;
      }

      clearTimers();
      setPhase('closing');
      exitTimerRef.current = setTimeout(() => {
        exitTimerRef.current = null;
        finalize(intent);
      }, MENU_COMPLETION_BUDGET_MS);
    },
    [clearTimers, finalize, setPhase],
  );

  const open = useCallback((): void => {
    if (phaseRef.current !== 'closed') {
      return;
    }

    clearTimers();
    setCloseIntent({ kind: 'none' });

    const dialog = dialogRef.current;

    if (dialog !== null && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        dialog.setAttribute('open', '');
      }
    }

    setDialogOpen(dialog?.open === true || dialog?.hasAttribute('open') === true);

    if (reducedMotionRef.current) {
      setPhase('open');
      return;
    }

    setPhase('opening');
    entranceTimerRef.current = setTimeout(() => {
      entranceTimerRef.current = null;

      if (phaseRef.current === 'opening') {
        setPhase('open');
      }
    }, MENU_COMPLETION_BUDGET_MS);
  }, [clearTimers, setPhase]);

  const close = useCallback(
    (intent: CloseIntent = { kind: 'trigger' }): void => requestClose(intent),
    [requestClose],
  );

  const closeAndFocusDestination = useCallback(
    (href: string): void => requestClose({ kind: 'destination', href }),
    [requestClose],
  );

  // Keeps the stable native listeners on the latest close implementation.
  const requestCloseRef = useRef(requestClose);
  requestCloseRef.current = requestClose;

  reducedMotionRef.current = prefersReducedMotion;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog === null) {
      return;
    }

    const handleCancel = (event: Event): void => {
      event.preventDefault();
      requestCloseRef.current({ kind: 'trigger' });
    };

    const handleClose = (): void => {
      if (phaseRef.current === 'closed') {
        return;
      }

      clearTimers();
      setPhase('closed');
      setDialogOpen(false);
      setCloseIntent({ kind: 'none' });
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
    };
  }, [clearTimers, setPhase]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const query = window.matchMedia(DESKTOP_MEDIA_QUERY);

    const handleChange = (event: MediaQueryListEvent): void => {
      if (!event.matches) {
        return;
      }

      const current = phaseRef.current;

      if (current === 'closed' || current === 'closing') {
        return;
      }

      requestCloseRef.current({ kind: 'desktop' });
    };

    query.addEventListener('change', handleChange);

    return () => query.removeEventListener('change', handleChange);
  }, []);

  return {
    phase,
    isOpen: phase !== 'closed',
    dialogOpen,
    closeIntent,
    contentMounted: phase !== 'closed',
    dialogRef,
    triggerRef,
    open,
    close,
    closeAndFocusDestination,
  };
};

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

import { focusAnchorTarget } from './useAnchorFocus';

const DESKTOP_MEDIA_QUERY = '(min-width: 80rem)';

export type MenuDialog = {
  readonly isOpen: boolean;
  readonly dialogRef: RefObject<HTMLDialogElement | null>;
  readonly triggerRef: RefObject<HTMLButtonElement | null>;
  readonly open: () => void;
  readonly close: (returnFocus?: boolean) => void;
  readonly closeAndFocusDestination: (href: string) => void;
  readonly onDialogClose: () => void;
};

/**
 * Native `<dialog>` menu state. `showModal()` supplies top-layer rendering, background inertness,
 * focus containment, Escape dismissal, and focus return; no manual trap, `inert` toggle, or
 * `role="dialog"` is added. A destination click closes first and then moves focus to the target
 * section heading. Crossing to the desktop breakpoint closes the dialog and focuses the desktop
 * navigation.
 */
export const useMenuDialog = (): MenuDialog => {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const open = useCallback(() => setIsOpen(true), []);

  const close = useCallback((returnFocus = true) => {
    setIsOpen(false);
    const dialog = dialogRef.current;

    if (dialog?.open === true) {
      dialog.close();
    }

    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  const onDialogClose = useCallback(() => setIsOpen(false), []);

  const closeAndFocusDestination = useCallback((href: string) => {
    setIsOpen(false);
    const dialog = dialogRef.current;

    if (dialog?.open === true) {
      dialog.close();
    }

    if (href.startsWith('#') && href.length > 1) {
      focusAnchorTarget(href.slice(1));
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog === null) {
      return;
    }

    if (isOpen && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        dialog.setAttribute('open', '');
      }
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog === null) {
      return;
    }

    const handleClose = (): void => setIsOpen(false);
    dialog.addEventListener('close', handleClose);

    return () => dialog.removeEventListener('close', handleClose);
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const query = window.matchMedia(DESKTOP_MEDIA_QUERY);

    const handleChange = (event: MediaQueryListEvent): void => {
      if (!event.matches || !isOpenRef.current) {
        return;
      }

      setIsOpen(false);

      if (dialogRef.current?.open === true) {
        dialogRef.current.close();
      }

      const firstDesktopTarget = document.querySelector<HTMLElement>(
        '[data-desktop-nav] a, [data-header-brand]',
      );

      firstDesktopTarget?.focus();
    };

    query.addEventListener('change', handleChange);

    return () => query.removeEventListener('change', handleChange);
  }, []);

  return { isOpen, dialogRef, triggerRef, open, close, closeAndFocusDestination, onDialogClose };
};

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

import { nextIndex, previousIndex } from './gallery';

export type ImageDialog = {
  readonly isOpen: boolean;
  readonly index: number;
  readonly total: number;
  readonly dialogRef: RefObject<HTMLDialogElement | null>;
  readonly open: (index: number, opener?: HTMLElement | null) => void;
  readonly close: (returnFocus?: boolean) => void;
  readonly showNext: () => void;
  readonly showPrevious: () => void;
  readonly onDialogClose: () => void;
};

/**
 * Native `<dialog>` image viewer state. `showModal()` supplies top-layer rendering, focus
 * containment, and Escape dismissal. The opener is remembered so focus returns to the exact
 * control that opened the viewer.
 */
export const useImageDialog = (total: number): ImageDialog => {
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const scrollYRef = useRef(0);
  const previousOverflowRef = useRef<string | null>(null);
  const maxIndex = Math.max(0, total - 1);
  const safeIndex = Math.min(index, maxIndex);

  const open = useCallback((next: number, opener?: HTMLElement | null) => {
    openerRef.current = opener ?? null;
    setIndex(next);
    setIsOpen(true);
  }, []);

  const close = useCallback((returnFocus = true) => {
    setIsOpen(false);

    if (dialogRef.current?.open === true) {
      dialogRef.current.close();
    }

    if (returnFocus) {
      openerRef.current?.focus();
    }
  }, []);

  const showNext = useCallback(() => {
    setIndex((current) => nextIndex(current, total));
  }, [total]);

  const showPrevious = useCallback(() => {
    setIndex((current) => previousIndex(current, total));
  }, [total]);

  const onDialogClose = useCallback(() => {
    setIsOpen(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (index > maxIndex) {
      setIndex(maxIndex);
    }
  }, [index, maxIndex]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return undefined;
    }

    if (!isOpen) {
      return undefined;
    }

    scrollYRef.current = window.scrollY;
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflowRef.current ?? '';

      if (typeof window.scrollTo === 'function' && window.scrollY !== scrollYRef.current) {
        window.scrollTo(0, scrollYRef.current);
      }
    };
  }, [isOpen]);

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

  return {
    isOpen,
    index: safeIndex,
    total,
    dialogRef,
    open,
    close,
    showNext,
    showPrevious,
    onDialogClose,
  };
};

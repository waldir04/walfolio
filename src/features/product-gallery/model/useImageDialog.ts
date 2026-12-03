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

  return { isOpen, index, total, dialogRef, open, close, showNext, showPrevious, onDialogClose };
};

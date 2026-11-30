import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from 'react';

export type Disclosure = {
  readonly isOpen: boolean;
  readonly triggerRef: RefObject<HTMLButtonElement | null>;
  readonly toggle: () => void;
  readonly close: (returnFocus?: boolean) => void;
  readonly handleKeyDown: (event: ReactKeyboardEvent<HTMLElement>) => void;
};

/**
 * Accessible disclosure state for the mobile navigation: `aria-expanded` state, Escape close with
 * focus return to the trigger, and close after a destination is chosen. No focus trap.
 */
export const useDisclosure = (initialOpen = false): Disclosure => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const toggle = useCallback(() => {
    setIsOpen((open) => !open);
  }, []);

  const close = useCallback((returnFocus = false) => {
    setIsOpen(false);

    if (returnFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLElement>) => {
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        close(true);
      }
    },
    [close, isOpen],
  );

  return { isOpen, triggerRef, toggle, close, handleKeyDown };
};

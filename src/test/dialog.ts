/**
 * Test-only jsdom shim for the native `<dialog>` element.
 *
 * jsdom does not implement `showModal()`/`close()`. This shim models the observable behavior the
 * application relies on: the open attribute, `close`/`cancel` events, Escape handling, and focus
 * restoration to the opener. It is imported only by the test setup and must never reach production.
 */

type DialogElementPrototype = HTMLDialogElement & {
  showModal?: () => void;
  show?: () => void;
  close?: (returnValue?: string) => void;
};

const previousFocus = new WeakMap<HTMLDialogElement, HTMLElement | null>();
const keydownInstalled = new WeakSet<HTMLDialogElement>();

const define = (
  prototype: DialogElementPrototype,
  name: 'show' | 'showModal' | 'close',
  value: (...args: [string?]) => void,
): void => {
  Object.defineProperty(prototype, name, {
    configurable: true,
    writable: true,
    value,
  });
};

const isOpen = (dialog: HTMLDialogElement): boolean => dialog.hasAttribute('open');

const openDialog = (dialog: HTMLDialogElement): void => {
  if (isOpen(dialog)) {
    return;
  }

  previousFocus.set(
    dialog,
    document.activeElement instanceof HTMLElement ? document.activeElement : null,
  );

  if (!dialog.hasAttribute('open')) {
    dialog.setAttribute('open', '');
  }

  if (!keydownInstalled.has(dialog)) {
    keydownInstalled.add(dialog);
    dialog.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }

      const cancelEvent = new Event('cancel', { cancelable: true, bubbles: false });

      if (dialog.dispatchEvent(cancelEvent)) {
        closeDialog(dialog);
      }
    });
  }
};

const closeDialog = (dialog: HTMLDialogElement, returnValue?: string): void => {
  if (!isOpen(dialog)) {
    return;
  }

  dialog.removeAttribute('open');

  if (returnValue !== undefined) {
    dialog.returnValue = returnValue;
  }

  const opener = previousFocus.get(dialog);
  previousFocus.delete(dialog);

  dialog.dispatchEvent(new Event('close'));

  if (opener !== null && opener !== undefined && opener.isConnected) {
    opener.focus();
  }
};

export const installDialogShim = (): void => {
  if (typeof HTMLDialogElement === 'undefined') {
    return;
  }

  const prototype = HTMLDialogElement.prototype as DialogElementPrototype;

  if (typeof prototype.showModal !== 'function') {
    define(prototype, 'showModal', function showModal(this: HTMLDialogElement) {
      openDialog(this);
    });
  }

  if (typeof prototype.show !== 'function') {
    define(prototype, 'show', function show(this: HTMLDialogElement) {
      openDialog(this);
    });
  }

  if (typeof prototype.close !== 'function') {
    define(prototype, 'close', function close(this: HTMLDialogElement, returnValue?: string) {
      closeDialog(this, returnValue);
    });
  }
};

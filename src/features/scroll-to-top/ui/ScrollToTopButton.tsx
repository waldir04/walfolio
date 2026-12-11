import { useEffect, useRef, type ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { cx } from '@/shared/lib/cx';
import { focusElementById } from '@/shared/lib/focusTarget';
import { ArrowUpIcon } from '@/shared/ui/icons';

import { scrollToTop } from '../model/scrollToTop';
import { useScrollVisibility } from '../model/scrollVisibility';

/**
 * Shared floating control that returns the current document to its beginning. It stays mounted so
 * the token-based opacity transition is symmetrical, but the hidden state is inert, hidden from
 * assistive technology, and removed from the tab order.
 */
export const ScrollToTopButton = (): ReactElement => {
  const messages = useMessages();
  const isVisible = useScrollVisibility() === 'visible';
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;

    if (!isVisible && button !== null && button.ownerDocument.activeElement === button) {
      focusElementById('main-content');
    }
  }, [isVisible]);

  const handleActivate = (): void => {
    scrollToTop();
    focusElementById('main-content');
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      data-scroll-to-top="true"
      aria-label={messages.common.scrollToTop}
      aria-hidden={isVisible ? undefined : 'true'}
      tabIndex={isVisible ? 0 : -1}
      {...(isVisible ? {} : { inert: true })}
      onClick={handleActivate}
      className={cx(
        'scroll-to-top inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center rounded-circle border border-solid border-navy-800 bg-white text-navy-800 shadow-medium transition-opacity duration-(--motion-duration-fast) ease-(--motion-easing-standard) hover:bg-surface-subtle active:bg-surface-tag motion-reduce:transition-none',
        isVisible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <ArrowUpIcon />
    </button>
  );
};

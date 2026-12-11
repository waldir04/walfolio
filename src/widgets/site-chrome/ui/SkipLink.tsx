import type { MouseEventHandler, ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';

export type SkipLinkProps = {
  readonly onNavigate?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * First focusable element on every page. It targets the single `#main-content` landmark and keeps
 * the shared visible-on-focus treatment.
 */
export const SkipLink = ({ onNavigate }: SkipLinkProps): ReactElement => {
  const messages = useMessages();

  return (
    <a
      href="#main-content"
      onClick={onNavigate}
      className="sr-only focus:not-sr-only focus:fixed focus:left-(--space-2) focus:top-(--space-2) focus:z-50 focus:rounded-button focus:bg-white focus:px-(--space-4) focus:py-(--space-2) focus:font-nav focus:text-navy-800"
    >
      {messages.common.skipToContent}
    </a>
  );
};

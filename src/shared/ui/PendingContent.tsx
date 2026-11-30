import type { ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { cx } from '@/shared/lib/cx';

export type PendingContentProps = {
  /** Approval-manifest id the marker is tied to. */
  readonly id: string;
  readonly className?: string;
};

/**
 * Clearly marked development marker for content the owner has not approved. It is visually
 * identifiable as non-release content and never carries invented copy.
 */
export const PendingContent = ({ id, className }: PendingContentProps): ReactElement => {
  const messages = useMessages();

  return (
    <span
      data-pending-content={id}
      className={cx(
        'inline-flex items-center rounded-pill border border-dashed border-magenta-accent bg-surface-card-alt px-(--space-3) py-(--space-1) text-sm text-magenta-accent',
        className,
      )}
    >
      {messages.common.pendingContent}
    </span>
  );
};

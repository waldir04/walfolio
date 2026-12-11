import type { MouseEventHandler, ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { cx } from '@/shared/lib/cx';

export type ButtonVariant = 'primary-accessible' | 'secondary' | 'inverted';

/** A resolved in-page or external destination, passed from the page composition. */
export type LinkView = {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
  readonly newContext: boolean;
};

export type ButtonLinkProps = LinkView & {
  readonly variant: ButtonVariant;
  readonly className?: string;
  readonly onClick?: MouseEventHandler<HTMLAnchorElement>;
};

const variantClasses: Record<ButtonVariant, string> = {
  'primary-accessible': 'bg-teal-primary-accessible text-white',
  secondary: 'border border-solid border-teal-primary bg-transparent text-navy-800',
  inverted: 'bg-white text-navy-800',
};

/**
 * Token-driven link button. It consumes `--layout-target-min` for the 44 px effective block size
 * plus spacing padding, and announces a new context to assistive technology.
 */
export const ButtonLink = ({
  label,
  href,
  external,
  newContext,
  variant,
  className,
  onClick,
}: ButtonLinkProps): ReactElement => {
  const messages = useMessages();
  const opensNewContext = external && newContext;

  return (
    <a
      href={href}
      onClick={onClick}
      className={cx(
        'inline-flex min-h-(--layout-target-min) items-center justify-center gap-(--space-2) rounded-button px-(--space-5) py-(--space-3) text-md font-nav no-underline',
        variantClasses[variant],
        className,
      )}
      {...(opensNewContext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(external ? { 'data-external': 'true' } : {})}
    >
      <span>{label}</span>
      {opensNewContext ? (
        <span className="sr-only"> ({messages.common.externalNewContext})</span>
      ) : null}
    </a>
  );
};

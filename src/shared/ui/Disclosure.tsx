import { useState, type ReactElement, type ReactNode } from 'react';

import { cx } from '@/shared/lib/cx';

export type DisclosureProps = {
  /** Panel id referenced by `aria-controls`. */
  readonly id: string;
  /** Stable name identifying the content this control expands. */
  readonly label: string;
  readonly expandLabel: string;
  readonly collapseLabel: string;
  /** Always-visible summary content (for example employer name, role, and dates). */
  readonly summary?: ReactNode;
  readonly defaultExpanded?: boolean;
  readonly className?: string;
  /** Extra classes applied to the root only while the disclosure is expanded. */
  readonly activeClassName?: string;
  readonly children: ReactNode;
};

/**
 * Accessible disclosure primitive: a native button with `aria-expanded` and `aria-controls`, a
 * chevron-plus-text control, and a panel that stays out of the tab order and accessibility tree
 * while collapsed. Expansion state is local, so sibling disclosures never close one another.
 *
 * Motion animates the panel's height/layout and opacity together with the chevron rotation using
 * the Proposed `motion.duration-fast` and `motion.easing-standard` tokens. The control itself sits
 * outside the clipping box so its focus ring is never cut off, and all motion is removed under
 * `prefers-reduced-motion: reduce`.
 */
export const Disclosure = ({
  id,
  label,
  expandLabel,
  collapseLabel,
  summary,
  defaultExpanded = false,
  className,
  activeClassName,
  children,
}: DisclosureProps): ReactElement => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div
      data-disclosure-root="true"
      data-expanded={expanded ? 'true' : 'false'}
      className={cx('flex flex-col', className, expanded ? activeClassName : null)}
    >
      {summary}
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        aria-label={`${expanded ? collapseLabel : expandLabel}: ${label}`}
        onClick={() => setExpanded((current) => !current)}
        className={cx(
          'inline-flex min-h-(--layout-target-min) cursor-pointer items-center gap-(--space-2) self-start rounded-button py-(--space-2) font-nav text-navy-800',
          summary ? 'mt-(--space-3)' : null,
        )}
      >
        <span>{expanded ? collapseLabel : expandLabel}</span>
        <span
          aria-hidden="true"
          className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-pale-teal text-teal-primary"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            data-disclosure-chevron={expanded ? 'up' : 'down'}
            className={cx(
              'h-4 w-4 origin-center transition-transform duration-(--motion-duration-fast) ease-(--motion-easing-standard) motion-reduce:transition-none',
              expanded && 'rotate-180',
            )}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
      <div
        aria-hidden={expanded ? undefined : 'true'}
        {...(expanded ? {} : { inert: true })}
        style={{ gridTemplateRows: expanded ? '1fr' : '0fr' }}
        className={cx(
          'grid transition-[grid-template-rows,opacity] duration-(--motion-duration-fast) ease-(--motion-easing-standard) motion-reduce:transition-none',
          expanded ? 'opacity-100' : 'opacity-0',
        )}
      >
        <div className="min-h-0 overflow-clip">
          <div id={id} data-disclosure-panel={id} className="pt-(--space-3)">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

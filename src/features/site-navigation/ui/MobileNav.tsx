import type { MouseEventHandler, ReactElement } from 'react';

import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { cx } from '@/shared/lib/cx';

import { useDisclosure } from '../model/useDisclosure';

export type MobileNavLabels = {
  readonly open: string;
  readonly close: string;
};

export type MobileNavProps = {
  readonly navId: string;
  readonly links: readonly LinkView[];
  readonly contactCta: LinkView;
  readonly labels: MobileNavLabels;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Single navigation list with an accessible disclosure trigger. The list is always in the DOM;
 * below the tablet breakpoint it is collapsed with the `hidden` class (removed from layout and tab
 * order) and toggled by the trigger. At desktop the trigger is hidden (`md:hidden`) and the list
 * is always visible.
 */
export const MobileNav = ({
  navId,
  links,
  contactCta,
  labels,
  onNavigate,
}: MobileNavProps): ReactElement => {
  const { isOpen, triggerRef, toggle, close, handleKeyDown } = useDisclosure();

  const handleLinkClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    onNavigate(event);
    close(false);
  };

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        aria-expanded={isOpen}
        aria-controls={navId}
        onClick={toggle}
        className="inline-flex min-h-(--layout-target-min) items-center gap-(--space-2) rounded-button border border-solid border-teal-primary px-(--space-4) py-(--space-2) font-nav text-navy-800 md:hidden"
      >
        {isOpen ? labels.close : labels.open}
      </button>
      <ul
        id={navId}
        onKeyDown={handleKeyDown}
        className={cx(
          'items-center gap-(--space-2) md:flex md:flex-wrap md:gap-(--space-5)',
          isOpen ? 'flex flex-col' : 'hidden md:flex',
        )}
      >
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              onClick={handleLinkClick}
              className="inline-flex min-h-(--layout-target-min) items-center px-(--space-2) font-nav text-navy-800"
            >
              {link.label}
            </a>
          </li>
        ))}
        <li>
          <ButtonLink {...contactCta} variant="primary-accessible" onClick={handleLinkClick} />
        </li>
      </ul>
    </>
  );
};

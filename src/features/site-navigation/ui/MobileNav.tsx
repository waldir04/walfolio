import type { MouseEventHandler, ReactElement } from 'react';

import type { LanguageLinks } from '@/shared/config/site';
import type { LinkView } from '@/shared/ui/ButtonLink';

import type { MenuDialog } from '../model/useMenuDialog';

import { MenuTriggerIcon } from './MenuTriggerIcon';
import { MobileMenuDialog } from './MobileMenuDialog';

export type MobileNavLabels = {
  readonly open: string;
  readonly close: string;
  readonly dialogLabel: string;
};

export type MobileNavProps = {
  readonly navId: string;
  readonly links: readonly LinkView[];
  readonly contactCta: LinkView;
  readonly labels: MobileNavLabels;
  readonly menu: MenuDialog;
  readonly languageLinks?: LanguageLinks;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Mobile/tablet menu composition. The trigger is a native icon button visible below the desktop
 * breakpoint and controls the native modal dialog. While the dialog is open the header is inert, so
 * the outer trigger is removed from the accessibility tree and tab order; the dialog's top bar
 * reproduces the same control cluster with the only exposed X trigger.
 */
export const MobileNav = ({
  navId,
  links,
  contactCta,
  labels,
  menu,
  languageLinks,
  onNavigate,
}: MobileNavProps): ReactElement => (
  <>
    <button
      type="button"
      ref={menu.triggerRef}
      aria-expanded={menu.isOpen}
      aria-controls={navId}
      aria-label={menu.isOpen ? labels.close : labels.open}
      aria-hidden={menu.isOpen ? 'true' : undefined}
      tabIndex={menu.isOpen ? -1 : undefined}
      onClick={menu.isOpen ? () => menu.close(true) : menu.open}
      data-menu-trigger="true"
      className="inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center rounded-button border border-solid border-teal-primary px-(--space-2) text-navy-800 desktop:hidden"
    >
      <MenuTriggerIcon open={menu.isOpen} />
    </button>
    <MobileMenuDialog
      id={navId}
      open={menu.isOpen}
      dialogRef={menu.dialogRef}
      links={links}
      contactCta={contactCta}
      labels={{ dialogLabel: labels.dialogLabel, close: labels.close, open: labels.open }}
      {...(languageLinks === undefined ? {} : { languageLinks })}
      onNavigate={onNavigate}
      onDestinationSelect={menu.closeAndFocusDestination}
      onClose={() => menu.close(true)}
      onDialogClose={menu.onDialogClose}
    />
  </>
);

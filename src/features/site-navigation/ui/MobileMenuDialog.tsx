import type { MouseEventHandler, ReactElement, RefObject } from 'react';

import { LanguageSwitcher } from '@/features/language-switcher';
import type { LanguageLinks } from '@/shared/config/site';
import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';

import { MenuTriggerIcon } from './MenuTriggerIcon';

export type MobileMenuDialogLabels = {
  readonly dialogLabel: string;
  readonly close: string;
  readonly open: string;
};

export type MobileMenuDialogProps = {
  readonly id: string;
  readonly open: boolean;
  readonly dialogRef: RefObject<HTMLDialogElement | null>;
  readonly links: readonly LinkView[];
  readonly contactCta: LinkView;
  readonly labels: MobileMenuDialogLabels;
  readonly languageLinks?: LanguageLinks;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
  readonly onDestinationSelect: (href: string) => void;
  readonly onClose: () => void;
  readonly onDialogClose: () => void;
};

/**
 * Full-screen native `<dialog>`. The open-state top bar reproduces the header control cluster: the
 * flag-plus-code language selector immediately left of the X trigger, with no duplicated brand and
 * no bottom close control. The body scrolls vertically above a fixed top bar on short viewports.
 * Content renders only while open, so a closed dialog keeps no duplicate links in the document.
 */
export const MobileMenuDialog = ({
  id,
  open,
  dialogRef,
  links,
  contactCta,
  labels,
  languageLinks,
  onNavigate,
  onDestinationSelect,
  onClose,
  onDialogClose,
}: MobileMenuDialogProps): ReactElement => {
  const handleDestinationClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    onNavigate(event);
    onDestinationSelect(event.currentTarget.getAttribute('href') ?? '');
  };

  return (
    <dialog
      id={id}
      ref={dialogRef}
      aria-label={labels.dialogLabel}
      onClose={onDialogClose}
      className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-(--surface-section-white) p-0 backdrop:bg-navy-800/60"
    >
      {open ? (
        <div className="flex h-dvh flex-col">
          <div
            data-menu-topbar="true"
            className="flex shrink-0 items-center justify-end gap-(--space-2) border-b border-solid border-border-subtle p-(--space-4)"
          >
            <LanguageSwitcher {...(languageLinks === undefined ? {} : { links: languageLinks })} />
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              data-menu-close="true"
              className="inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center rounded-button border border-solid border-teal-primary px-(--space-2) text-navy-800"
            >
              <MenuTriggerIcon open />
            </button>
          </div>
          <div className="flex flex-1 flex-col gap-(--space-6) overflow-y-auto overscroll-contain p-(--space-6)">
            <nav aria-label={labels.dialogLabel} className="flex-1">
              <ul className="flex flex-col gap-(--space-2)">
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={handleDestinationClick}
                      className="inline-flex min-h-(--layout-target-min) items-center px-(--space-2) text-lg font-nav text-navy-800"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <ButtonLink
              {...contactCta}
              variant="primary-accessible"
              className="w-full"
              onClick={handleDestinationClick}
            />
          </div>
        </div>
      ) : null}
    </dialog>
  );
};

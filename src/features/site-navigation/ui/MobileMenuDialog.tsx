import type { MouseEventHandler, ReactElement, RefObject } from 'react';

import { motion, usePrefersReducedMotion } from '@/features/section-motion';
import { LanguageSwitcher } from '@/features/language-switcher';
import type { LanguageLinks } from '@/shared/config/site';
import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';

import { buildMenuLayerVariants, type MenuPhase } from '../model/menuMotion';

import { MenuTriggerIcon } from './MenuTriggerIcon';

export type MobileMenuDialogLabels = {
  readonly dialogLabel: string;
  readonly close: string;
  readonly open: string;
};

export type MobileMenuDialogProps = {
  readonly id: string;
  readonly phase: MenuPhase;
  readonly contentMounted: boolean;
  readonly dialogRef: RefObject<HTMLDialogElement | null>;
  readonly links: readonly LinkView[];
  readonly contactCta: LinkView;
  readonly labels: MobileMenuDialogLabels;
  readonly languageLinks?: LanguageLinks;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
  readonly onDestinationSelect: (href: string) => void;
  readonly onClose: () => void;
};

/**
 * Full-screen native `<dialog>`. The dialog and its `::backdrop` stay transparent; an internal
 * `aria-hidden` backdrop layer and an opaque panel carry the animated surface, so the native modal
 * semantics and the layered choreography can coexist.
 *
 * Content renders only while the menu is not `closed`, which keeps no duplicate links in the
 * document. Motion wrappers animate opacity and transform only; they add no semantics, focusable
 * element, heading, or layout property.
 */
export const MobileMenuDialog = ({
  id,
  phase,
  contentMounted,
  dialogRef,
  links,
  contactCta,
  labels,
  languageLinks,
  onNavigate,
  onDestinationSelect,
  onClose,
}: MobileMenuDialogProps): ReactElement => {
  const reducedMotion = usePrefersReducedMotion();
  const animate = phase === 'closing' ? 'exit' : 'visible';
  const initial = reducedMotion ? false : 'hidden';

  const handleDestinationClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    onNavigate(event);
    onDestinationSelect(event.currentTarget.getAttribute('href') ?? '');
  };

  return (
    <dialog
      id={id}
      ref={dialogRef}
      aria-label={labels.dialogLabel}
      data-menu-phase={phase}
      className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 backdrop:bg-transparent"
    >
      {contentMounted ? (
        <>
          <motion.div
            aria-hidden="true"
            data-menu-backdrop="true"
            data-menu-layer="backdrop"
            variants={buildMenuLayerVariants('backdrop', { reducedMotion })}
            initial={initial}
            animate={animate}
            className="pointer-events-none absolute inset-0 bg-navy-800/60"
          />
          <motion.div
            data-menu-panel="true"
            data-menu-layer="panel"
            variants={buildMenuLayerVariants('panel', { reducedMotion })}
            initial={initial}
            animate={animate}
            className="relative flex h-dvh flex-col bg-(--surface-section-white)"
          >
            <div
              data-menu-topbar="true"
              className="flex shrink-0 items-center justify-end gap-(--space-2) border-b border-solid border-border-subtle p-(--space-4)"
            >
              <LanguageSwitcher
                {...(languageLinks === undefined ? {} : { links: languageLinks })}
              />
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
                  {links.map((link, index) => (
                    <motion.li
                      key={link.id}
                      data-menu-item="true"
                      variants={buildMenuLayerVariants('destination', { reducedMotion, index })}
                      initial={initial}
                      animate={animate}
                    >
                      <a
                        href={link.href}
                        onClick={handleDestinationClick}
                        className="inline-flex min-h-(--layout-target-min) items-center px-(--space-2) text-lg font-nav text-navy-800"
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <motion.div
                data-menu-item="true"
                variants={buildMenuLayerVariants('contact', { reducedMotion })}
                initial={initial}
                animate={animate}
              >
                <ButtonLink
                  {...contactCta}
                  variant="primary-accessible"
                  className="w-full"
                  onClick={handleDestinationClick}
                />
              </motion.div>
            </div>
          </motion.div>
        </>
      ) : null}
    </dialog>
  );
};

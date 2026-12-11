import type { MouseEventHandler, ReactElement } from 'react';

import { RevealGroup, RevealItem } from '@/features/section-motion';
import { useMessages } from '@/shared/i18n/locale';
import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { SectionShell } from '@/shared/ui/SectionShell';
import { GitHubIcon } from '@/shared/ui/icons';

export type ContactSectionProps = {
  readonly heading: string;
  readonly invitation: string | null;
  readonly primaryActions: readonly LinkView[];
  readonly complementaryActions: readonly LinkView[];
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Contact: navy band, the approved invitation, Email and LinkedIn as primary actions, and the
 * subordinate GitHub link. Action items share a short capped stagger with no per-item observation.
 * No form, field, backend, or third-party contact service exists.
 */
export const ContactSection = ({
  heading,
  invitation,
  primaryActions,
  complementaryActions,
  onNavigate,
}: ContactSectionProps): ReactElement => {
  const messages = useMessages();

  return (
    <SectionShell id="contact" labelledBy="contact-heading" surface="navy" topBoundary="diagonal">
      <RevealGroup sectionKey="contact" recipe="stagger">
        <div className="mx-auto max-w-(--layout-faq-measure) text-center">
          <h2 id="contact-heading" className="text-h2-mobile font-heading text-white md:text-h2">
            {heading}
          </h2>
          {invitation === null ? null : (
            <div className="mt-(--space-4)">
              <p className="text-lg text-white">{invitation}</p>
            </div>
          )}
          {primaryActions.length > 0 ? (
            <ul className="mt-(--space-6) flex flex-col items-stretch justify-center gap-(--space-3) sm:flex-row sm:items-center">
              {primaryActions.map((action, index) => (
                <li key={action.id}>
                  <RevealItem index={index}>
                    <ButtonLink {...action} variant="inverted" onClick={onNavigate} />
                  </RevealItem>
                </li>
              ))}
            </ul>
          ) : null}
          {complementaryActions.length > 0 ? (
            <ul className="mt-(--space-4) flex flex-wrap items-center justify-center gap-(--space-3)">
              {complementaryActions.map((action, index) => (
                <li key={action.id}>
                  <RevealItem index={primaryActions.length + index}>
                    <a
                      href={action.href}
                      onClick={onNavigate}
                      data-contact-complementary="true"
                      className="inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center gap-(--space-2) px-(--space-2) text-sm text-white underline"
                      {...(action.external && action.newContext
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      <GitHubIcon className="h-(--space-4) w-(--space-4)" />
                      <span>{action.label}</span>
                      {action.external && action.newContext ? (
                        <span className="sr-only"> ({messages.common.externalNewContext})</span>
                      ) : null}
                    </a>
                  </RevealItem>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </RevealGroup>
    </SectionShell>
  );
};

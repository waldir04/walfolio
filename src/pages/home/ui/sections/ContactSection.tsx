import type { MouseEventHandler, ReactElement } from 'react';

import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { SectionShell } from '@/shared/ui/SectionShell';

export type ContactSectionProps = {
  readonly heading: string;
  readonly invitation: string | null;
  readonly actions: readonly LinkView[];
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Contact: navy band, heading, approved invitation, and direct approved actions. When the invitation
 * is pending the heading renders alone; when no destination is approved all actions are omitted.
 * No form and no pending marker reach production.
 */
export const ContactSection = ({
  heading,
  invitation,
  actions,
  onNavigate,
}: ContactSectionProps): ReactElement => (
  <SectionShell id="contact" labelledBy="contact-heading" surface="navy" topBoundary="diagonal">
    <div className="mx-auto max-w-(--layout-faq-measure) text-center">
      <h2 id="contact-heading" className="text-h2-mobile font-heading text-white md:text-h2">
        {heading}
      </h2>
      {invitation === null ? null : (
        <div className="mt-(--space-4)">
          <p className="text-lg text-white">{invitation}</p>
        </div>
      )}
      {actions.length > 0 ? (
        <ul className="mt-(--space-6) flex flex-col items-stretch justify-center gap-(--space-3) sm:flex-row sm:items-center">
          {actions.map((action) => (
            <li key={action.id}>
              <ButtonLink {...action} variant="inverted" onClick={onNavigate} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  </SectionShell>
);

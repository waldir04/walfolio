import type { MouseEventHandler, ReactElement } from 'react';

import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { PendingContent } from '@/shared/ui/PendingContent';
import { SectionShell } from '@/shared/ui/SectionShell';

export type ContactSectionProps = {
  readonly heading: string;
  readonly invitation: string | null;
  readonly actions: readonly LinkView[];
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

/** Contact: navy band, approved invitation, and registry-driven inverted link actions. No form. */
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
      <div className="mt-(--space-4)">
        {invitation ? (
          <p className="text-lg text-white">{invitation}</p>
        ) : (
          <PendingContent id="contact-invitation" />
        )}
      </div>
      {actions.length > 0 ? (
        <ul className="mt-(--space-6) flex flex-col items-stretch justify-center gap-(--space-3) sm:flex-row sm:items-center">
          {actions.map((action) => (
            <li key={action.id}>
              <ButtonLink {...action} variant="inverted" onClick={onNavigate} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-(--space-6)">
          <PendingContent id="contact-destinations" />
        </div>
      )}
    </div>
  </SectionShell>
);

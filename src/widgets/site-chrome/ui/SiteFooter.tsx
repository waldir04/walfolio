import type { MouseEventHandler, ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { Container } from '@/shared/ui/Container';

export type SiteFooterLabels = {
  readonly explore: string;
  readonly connect: string;
};

export type SiteFooterProps = {
  readonly brand: string;
  readonly line: string | null;
  readonly explore: readonly LinkView[];
  readonly connect: readonly LinkView[];
  readonly legal: string | null;
  readonly labels: SiteFooterLabels;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

const FooterLinkGroup = ({
  id,
  heading,
  links,
  onNavigate,
}: {
  readonly id: string;
  readonly heading: string;
  readonly links: readonly LinkView[];
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
}): ReactElement => {
  const messages = useMessages();

  return (
    <nav aria-labelledby={id} className="flex flex-col gap-(--space-2)">
      <h2 id={id} className="font-heading text-h4 text-white">
        {heading}
      </h2>
      <ul className="flex flex-col">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={link.href}
              onClick={onNavigate}
              className="inline-flex min-h-(--layout-target-min) items-center text-white"
              {...(link.external && link.newContext
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              {link.label}
              {link.external && link.newContext ? (
                <span className="sr-only"> ({messages.common.externalNewContext})</span>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

/** Footer contentinfo: text brand, Explore/Connect groups, and an optional approved legal line. */
export const SiteFooter = ({
  brand,
  line,
  explore,
  connect,
  legal,
  labels,
  onNavigate,
}: SiteFooterProps): ReactElement => (
  <footer id="footer" className="bg-(--surface-dark) py-(--layout-section-padding-y) text-white">
    <Container>
      <div className="grid gap-(--layout-grid-gap-lg) md:grid-cols-3">
        <div className="flex flex-col gap-(--space-3)">
          <p className="font-heading text-h4 text-white">{brand}</p>
          {line === null ? null : <p className="text-md text-white">{line}</p>}
        </div>
        <FooterLinkGroup
          id="footer-explore-heading"
          heading={labels.explore}
          links={explore}
          onNavigate={onNavigate}
        />
        <FooterLinkGroup
          id="footer-connect-heading"
          heading={labels.connect}
          links={connect}
          onNavigate={onNavigate}
        />
      </div>
      {legal ? <p className="mt-(--space-7) text-sm text-text-muted">{legal}</p> : null}
    </Container>
  </footer>
);

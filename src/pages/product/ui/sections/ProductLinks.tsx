import type { ReactElement } from 'react';

import { ButtonLink } from '@/shared/ui/ButtonLink';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';
import { StatusTag } from '@/shared/ui/StatusTag';

import type { ProjectLinkView } from '../../model/presenters';

export type ProductLinksProps = {
  readonly heading: string;
  readonly links: readonly ProjectLinkView[];
};

/**
 * Project links region. Every action carries a visible kind label and routes through `ButtonLink`
 * for safe external behavior. No demo control or disabled substitute is rendered for a missing
 * destination.
 */
export const ProductLinks = ({ heading, links }: ProductLinksProps): ReactElement => (
  <SectionShell id="links" labelledBy="links-heading" surface="white" topBoundary="diagonal">
    <SectionHeader headingId="links-heading" heading={heading} variant="split" />
    <ul className="mt-(--space-6) flex flex-col gap-(--space-4)">
      {links.map((item) => (
        <li key={item.id} className="flex flex-wrap items-center gap-(--space-4)">
          <StatusTag>{item.kindLabel}</StatusTag>
          <ButtonLink
            id={item.id}
            label={item.label}
            href={item.href}
            external={item.external}
            newContext={item.newContext}
            variant="secondary"
          />
        </li>
      ))}
    </ul>
  </SectionShell>
);

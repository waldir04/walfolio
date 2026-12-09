import type { ReactElement } from 'react';

import { ButtonLink, type LinkView } from '@/shared/ui/ButtonLink';
import { RevealBoundary } from '@/features/section-motion';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import { splitParagraphs } from '@/shared/lib/paragraphs';

export type ProductSiblingNavProps = {
  readonly heading: string;
  /** Approved Explore Wal Ecosystem copy; rendered even without a sibling detail link. */
  readonly ecosystem: string | null;
  readonly link: LinkView | null;
};

/** Ecosystem region: approved paragraphs plus an optional sibling link only when it is published. */
export const ProductSiblingNav = ({
  heading,
  ecosystem,
  link,
}: ProductSiblingNavProps): ReactElement => {
  const paragraphs = ecosystem === null ? [] : splitParagraphs(ecosystem);

  return (
    <SectionShell id="sibling" labelledBy="sibling-heading" surface="light" topBoundary="straight">
      <RevealBoundary sectionKey="sibling" recipe="section">
        <SectionHeader headingId="sibling-heading" heading={heading} variant="split" />
        {paragraphs.length === 0 ? null : (
          <div className="mt-(--space-5) flex max-w-(--layout-faq-measure) flex-col gap-(--space-4)">
            {paragraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 24)}`} className="text-md text-text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        )}
        {link === null ? null : (
          <div className="mt-(--space-5)">
            <ButtonLink {...link} variant="secondary" />
          </div>
        )}
      </RevealBoundary>
    </SectionShell>
  );
};

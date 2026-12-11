import type { ReactElement } from 'react';

import {
  HOVER_GROUP_LIFT_TARGET_CLASS,
  hoverLiftGroup,
  RevealBoundary,
  RevealItem,
} from '@/features/section-motion';
import { cx } from '@/shared/lib/cx';
import { useMessages } from '@/shared/i18n/locale';
import { ButtonLink } from '@/shared/ui/ButtonLink';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

import { splitParagraphs } from '@/shared/lib/paragraphs';
import type { ProcessItemView } from '../../model/presenters';

export type ProductProcessProps = {
  readonly heading: string;
  readonly intro?: string | null;
  readonly items: readonly ProcessItemView[];
};

/**
 * Process region as an ordered editorial sequence. The stage number comes from the resolved source
 * order; no methodology, metric, or ceremony is fabricated. Each stage renders only approved copy
 * and an existing approved artifact link. The introduction preserves approved paragraph breaks.
 *
 * Each step's inner content is a fade/translate item inside its existing list item; the intro and
 * the ordered list keep their structure outside item wrappers.
 */
export const ProductProcess = ({
  heading,
  intro = null,
  items,
}: ProductProcessProps): ReactElement => {
  const messages = useMessages();
  const introParagraphs = intro === null ? [] : splitParagraphs(intro);

  return (
    <SectionShell id="process" labelledBy="process-heading" surface="light" topBoundary="straight">
      <RevealBoundary sectionKey="process" recipe="stagger">
        <SectionHeader headingId="process-heading" heading={heading} variant="split" />
        {introParagraphs.length === 0 ? null : (
          <div
            data-process-intro="true"
            className="mt-(--space-5) flex flex-col gap-(--space-3) text-md text-text-muted"
          >
            {introParagraphs.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
            ))}
          </div>
        )}
        <ol className="mt-(--space-6) flex flex-col gap-(--space-6)">
          {items.map((item, index) => (
            <li
              key={item.id}
              {...hoverLiftGroup}
              className={cx(
                hoverLiftGroup.className,
                'flex flex-col gap-(--space-2) border-l-2 border-solid border-teal-primary pl-(--space-5)',
              )}
            >
              <RevealItem
                index={index}
                variant="fade-translate"
                className={cx(HOVER_GROUP_LIFT_TARGET_CLASS, 'flex flex-col gap-(--space-2)')}
              >
                <p className="text-sm font-nav tracking-wide text-navy-700 uppercase">
                  {messages.product.processStepLabel} {index + 1}
                </p>
                <h3 className="text-h4 font-heading text-navy-800">{item.title}</h3>
                <p className="text-md text-text-muted">{item.body}</p>
                {item.artifact ? (
                  <div className="mt-(--space-2)">
                    <ButtonLink {...item.artifact} variant="secondary" />
                  </div>
                ) : null}
              </RevealItem>
            </li>
          ))}
        </ol>
      </RevealBoundary>
    </SectionShell>
  );
};

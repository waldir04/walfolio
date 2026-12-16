import { cleanup, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

const products = [
  {
    id: 'walday' as const,
    name: 'Walday',
    sourceHref: 'https://github.com/waldir04/walday',
    demoHref: 'https://walday.waldir04.workers.dev/',
  },
  {
    id: 'walplay' as const,
    name: 'Walplay',
    sourceHref: 'https://github.com/waldir04/walplay',
    demoHref: 'https://walplay.waldir04.workers.dev/',
  },
];

const locales = ['en', 'es'] as const;

describe('project link card contract', () => {
  it.each(locales.flatMap((locale) => products.map((product) => ({ ...product, locale }))))(
    'renders the ordered GitHub then Live Demo cards for $id in $locale',
    ({ id, name, sourceHref, demoHref, locale }) => {
      const messages = resolveMessages(locale);
      const { container } = renderWithProviders(<ProductPage productId={id} />, {
        localeProviderProps: { initialLocale: locale },
      });

      const section = container.querySelector('#links');

      if (section === null) {
        throw new Error('Expected the project links section');
      }

      const scope = within(section as HTMLElement);
      const cards = Array.from(
        section.querySelectorAll<HTMLAnchorElement>('[data-project-link-card="true"]'),
      );

      expect(cards).toHaveLength(2);
      expect(scope.getAllByRole('link')).toHaveLength(2);

      const expectedCards = [
        {
          href: sourceHref,
          labelKey: 'product.linkCards.github.label',
          descriptionKey: 'product.linkCards.github.description',
          kindKey: 'product.linkKinds.source',
        },
        {
          href: demoHref,
          labelKey: 'product.linkCards.demo.label',
          descriptionKey: 'product.linkCards.demo.description',
          kindKey: 'product.linkKinds.demo',
        },
      ] as const;

      expectedCards.forEach((expected, index) => {
        const card = cards[index];

        if (card === undefined) {
          throw new Error(`Expected project link card ${index}`);
        }

        const cardLabel = getMessage(messages, expected.labelKey);
        const descriptionText = getMessage(messages, expected.descriptionKey);

        expect(card.tagName).toBe('A');
        expect(card).toHaveAttribute('href', expected.href);
        expect(card).toHaveAttribute('target', '_blank');
        expect(card).toHaveAttribute('rel', 'noopener noreferrer');
        expect(card).toHaveAttribute('data-external', 'true');
        expect(card).toHaveAttribute(
          'aria-label',
          `${cardLabel}, ${name}, ${getMessage(messages, 'common.externalNewContext')}`,
        );

        const describedBy = card.getAttribute('aria-describedby');

        expect(describedBy).not.toBeNull();

        const description =
          describedBy === null ? null : container.querySelector(`#${describedBy}`);

        expect(description).not.toBeNull();
        expect(description).toBeVisible();
        expect(description?.textContent).toBe(descriptionText);

        expect(card.textContent).toContain(cardLabel);
        expect(card.textContent).toContain(descriptionText);
        expect(card.textContent).not.toContain(getMessage(messages, expected.kindKey));

        expect(card.querySelectorAll('svg[aria-hidden="true"][focusable="false"]')).toHaveLength(2);

        const destinationIcon = card.querySelector('span[aria-hidden="true"] svg');

        if (index === 1) {
          expect(destinationIcon?.querySelector('circle')).not.toBeNull();
        } else {
          expect(destinationIcon?.querySelector('circle')).toBeNull();
        }

        expect(card.querySelectorAll('a, button, input, select, textarea')).toHaveLength(0);
      });

      expect(section.querySelector('[data-link-example]')).toBeNull();
      expect(section.textContent).not.toContain('Coming soon');
      expect(section.textContent).not.toContain('Placeholder');

      cleanup();
    },
  );
});

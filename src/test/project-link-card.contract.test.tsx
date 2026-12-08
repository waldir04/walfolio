import { cleanup, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

const products = [
  { id: 'walday' as const, name: 'Walday', href: 'https://github.com/waldir04/walday' },
  { id: 'walplay' as const, name: 'Walplay', href: 'https://github.com/waldir04/walplay' },
];

const locales = ['en', 'es'] as const;

describe('project link card contract', () => {
  it.each(locales.flatMap((locale) => products.map((product) => ({ ...product, locale }))))(
    'renders one shared GitHub card for $id in $locale',
    ({ id, name, href, locale }) => {
      const messages = resolveMessages(locale);
      const { container } = renderWithProviders(<ProductPage productId={id} />, {
        localeProviderProps: { initialLocale: locale },
      });

      const section = container.querySelector('#links');

      if (section === null) {
        throw new Error('Expected the project links section');
      }

      const scope = within(section as HTMLElement);
      const cards = section.querySelectorAll('[data-project-link-card]');

      expect(cards).toHaveLength(1);
      expect(scope.getAllByRole('link')).toHaveLength(1);

      const card = cards[0] as HTMLAnchorElement;

      expect(card.tagName).toBe('A');
      expect(card).toHaveAttribute('href', href);
      expect(card).toHaveAttribute('target', '_blank');
      expect(card).toHaveAttribute('rel', 'noopener noreferrer');
      expect(card).toHaveAttribute('data-external', 'true');
      expect(card).toHaveAttribute(
        'aria-label',
        `${getMessage(messages, 'product.linkCards.github.label')}, ${name}, ${getMessage(
          messages,
          'common.externalNewContext',
        )}`,
      );

      const describedBy = card.getAttribute('aria-describedby');

      expect(describedBy).not.toBeNull();

      const description = describedBy === null ? null : container.querySelector(`#${describedBy}`);

      expect(description).not.toBeNull();
      expect(description).toBeVisible();
      expect(description?.textContent).toBe(
        getMessage(messages, 'product.linkCards.github.description'),
      );

      expect(card.textContent).toContain(getMessage(messages, 'product.linkCards.github.label'));
      expect(card.textContent).toContain(
        getMessage(messages, 'product.linkCards.github.description'),
      );
      expect(card.textContent).not.toContain(getMessage(messages, 'product.linkKinds.source'));

      expect(card.querySelectorAll('svg[aria-hidden="true"][focusable="false"]')).toHaveLength(2);
      expect(card.querySelectorAll('a, button, input, select, textarea')).toHaveLength(0);

      expect(section.textContent).not.toContain(
        getMessage(messages, 'product.linkCards.demo.label'),
      );
      expect(section.querySelector('[data-link-example]')).toBeNull();

      cleanup();
    },
  );
});

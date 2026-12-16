import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { getProduct, products, type ProductId } from '@/entities/product';
import { NotFoundPage } from '@/pages/not-found';
import { ProductPage } from '@/pages/product';
import { productContent } from '@/pages/product/model/content';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { renderWithProviders } from '@/test/render';

const locales = ['en', 'es'] as const;
const productIds: readonly ProductId[] = ['walday', 'walplay'];
const expectedStatus: Readonly<Record<(typeof locales)[number], string>> = {
  en: 'Available',
  es: 'Disponible',
};
const staleStatuses = ['Functional prototype', 'Prototipo funcional'];

const renderHome = (locale: (typeof locales)[number]) =>
  renderWithProviders(<App initialLocale={locale} />);

const renderProduct = (productId: ProductId, locale: (typeof locales)[number]) =>
  renderWithProviders(<ProductPage productId={productId} />, {
    localeProviderProps: { initialLocale: locale },
  });

describe('live demo links and availability status contract', () => {
  describe('User Story 1: availability status', () => {
    it.each(['walday', 'walplay'] as const)(
      'resolves the catalog status for $id to the approved Available vocabulary',
      (productId) => {
        const product = getProduct(productId);

        expect(product.statusKey).toBe('ecosystem.availability.available');
        expect(product.publication).toBe('published');
        expect(product.approval).toEqual({
          status: 'approved',
          approvalReference: 'D-025',
          notes: null,
        });
      },
    );

    it.each([...products].flatMap((product) => locales.map((locale) => ({ ...product, locale }))))(
      'renders Available/Disponible on Home for $id in $locale',
      ({ id, locale }) => {
        const messages = resolveMessages(locale);
        const status = getMessage(messages, 'ecosystem.availability.available');
        const productName = getMessage(messages, getProduct(id).nameKey);
        const { container } = renderHome(locale);
        const ecosystem = container.querySelector('#ecosystem');

        expect(status).toBe(expectedStatus[locale]);
        expect(ecosystem).not.toBeNull();

        const cards = Array.from(ecosystem?.querySelectorAll('article') ?? []);

        expect(cards).toHaveLength(2);

        for (const card of cards) {
          expect(card.textContent).toContain(status);
        }

        const card = cards.find(
          (candidate) => candidate.querySelector('h3')?.textContent === productName,
        );

        expect(card?.textContent).toContain(status);
        const sectionText = ecosystem?.textContent ?? '';

        for (const stale of staleStatuses) {
          expect(sectionText).not.toContain(stale);
        }
      },
    );

    it.each(productIds.flatMap((productId) => locales.map((locale) => ({ productId, locale }))))(
      'renders the catalog status on the $productId detail page in $locale',
      ({ productId, locale }) => {
        const messages = resolveMessages(locale);
        const product = getProduct(productId);
        const status = getMessage(messages, 'ecosystem.availability.available');
        const { container } = renderProduct(productId, locale);
        const introduction = container.querySelector('#introduction');
        const scope = within(introduction as HTMLElement);

        expect(product.statusKey).toBe('ecosystem.availability.available');
        expect(scope.getByRole('heading', { level: 1 }).textContent).toBe(
          getMessage(messages, product.nameKey),
        );
        expect(introduction?.textContent).toContain(status);

        const siblings = products.filter((candidate) => candidate.id !== productId);

        for (const sibling of siblings) {
          expect(sibling.statusKey).toBe(product.statusKey);
          expect(
            getMessage(messages, sibling.statusKey ?? 'ecosystem.availability.available'),
          ).toBe(status);
        }

        const siblingSection = container.querySelector('#sibling');
        const siblingLink = siblingSection?.querySelector('a');
        const sibling = siblings[0];

        expect(siblingLink).not.toBeNull();
        expect(siblingLink?.getAttribute('href')).toBe(
          locale === 'es' ? `/es/products/${sibling?.id}` : `/products/${sibling?.id}`,
        );

        for (const stale of staleStatuses) {
          expect(container.textContent).not.toContain(stale);
        }
      },
    );
  });

  describe('User Story 2: live demo project links', () => {
    const demoUrls: Readonly<Record<ProductId, string>> = {
      walday: 'https://walday.waldir04.workers.dev/',
      walplay: 'https://walplay.waldir04.workers.dev/',
    };
    const sourceUrls: Readonly<Record<ProductId, string>> = {
      walday: 'https://github.com/waldir04/walday',
      walplay: 'https://github.com/waldir04/walplay',
    };
    const otherProduct = (productId: ProductId): ProductId =>
      productId === 'walday' ? 'walplay' : 'walday';

    it('keeps the approved source link records unchanged with D-025 demo records', () => {
      for (const productId of productIds) {
        const links = productContent[productId].links;
        const source = links.find((link) => link.kind === 'source');
        const demo = links.find((link) => link.kind === 'demo');

        expect(source).toMatchObject({
          id: `${productId}-link-source`,
          kind: 'source',
          labelKey: 'product.linkKinds.source',
          cardLabelKey: 'product.linkCards.github.label',
          descriptionKey: 'product.linkCards.github.description',
          href: sourceUrls[productId],
          external: true,
          newContext: true,
          lastVerified: productId === 'walday' ? '2026-12-04' : '2026-12-07',
          approval: {
            status: 'approved',
            approvalReference: productId === 'walday' ? 'v1.1' : 'v1.0',
            notes: null,
          },
        });
        expect(demo).toMatchObject({
          id: `${productId}-link-demo`,
          kind: 'demo',
          labelKey: 'product.linkKinds.demo',
          cardLabelKey: 'product.linkCards.demo.label',
          descriptionKey: 'product.linkCards.demo.description',
          href: demoUrls[productId],
          external: true,
          newContext: true,
          lastVerified: '2026-12-15',
          approval: { status: 'approved', approvalReference: 'D-025', notes: null },
        });
        expect(links.map((link) => link.kind)).toEqual(['source', 'demo']);
      }
    });

    it.each([...products].flatMap((product) => locales.map((locale) => ({ ...product, locale }))))(
      'renders two ordered cards with localized, accessible demo behavior for $id in $locale',
      ({ id, locale }) => {
        const messages = resolveMessages(locale);
        const name = getMessage(messages, getProduct(id).nameKey);
        const demoLabel = getMessage(messages, 'product.linkCards.demo.label');
        const demoDescription = getMessage(messages, 'product.linkCards.demo.description');
        const newContext = getMessage(messages, 'common.externalNewContext');
        const { container } = renderProduct(id, locale);
        const section = container.querySelector('#links');

        expect(section).not.toBeNull();

        if (section === null) {
          throw new Error('Expected the project links section');
        }

        const scope = within(section as HTMLElement);
        const cards = Array.from(
          section.querySelectorAll<HTMLAnchorElement>('[data-project-link-card="true"]'),
        );

        expect(cards).toHaveLength(2);
        expect(scope.getAllByRole('link')).toHaveLength(2);

        const source = cards[0];
        const demo = cards[1];

        if (source === undefined || demo === undefined) {
          throw new Error('Expected GitHub then Live Demo cards');
        }

        expect(source.tagName).toBe('A');
        expect(demo.tagName).toBe('A');
        expect(source.getAttribute('href')).toBe(sourceUrls[id]);
        expect(demo.getAttribute('href')).toBe(demoUrls[id]);
        expect(demo.getAttribute('href')).toBe(
          id === 'walday'
            ? 'https://walday.waldir04.workers.dev/'
            : 'https://walplay.waldir04.workers.dev/',
        );
        expect(demo.getAttribute('href')).not.toContain('?');
        expect(demo.getAttribute('href')).not.toContain('/es/');
        expect(demo.getAttribute('href')).not.toContain(otherProduct(id));
        expect(source.getAttribute('href')).not.toContain(otherProduct(id));
        expect(demo.getAttribute('href')?.endsWith('/')).toBe(true);

        for (const card of [source, demo]) {
          expect(card).toHaveAttribute('target', '_blank');
          expect(card).toHaveAttribute('rel', 'noopener noreferrer');
          expect(card).toHaveAttribute('data-external', 'true');
          expect(card.querySelectorAll('a, button, input, select, textarea')).toHaveLength(0);
        }

        expect(demo).toHaveAttribute('aria-label', `${demoLabel}, ${name}, ${newContext}`);
        expect(section.textContent).toContain(demoLabel);
        expect(section.textContent).toContain(demoDescription);
        expect(section.textContent).not.toContain(getMessage(messages, 'product.linkKinds.demo'));

        const describedBy = demo.getAttribute('aria-describedby');

        expect(describedBy).not.toBeNull();

        const description =
          describedBy === null ? null : container.querySelector(`#${describedBy}`);

        expect(description).not.toBeNull();
        expect(description).toBeVisible();
        expect(description?.textContent).toBe(demoDescription);

        demo.focus();
        expect(demo).toHaveFocus();
        expect(demo.tabIndex).toBe(0);
        expect(demo.className).toContain('focus-visible:outline');
        expect(demo.className).toContain('min-h-(--layout-target-min)');

        expect(section.querySelector('[data-link-example]')).toBeNull();
        expect(section.querySelector('[aria-disabled="true"]')).toBeNull();
        expect(demo).not.toHaveAttribute('disabled');
        expect(demo).not.toHaveAttribute('aria-disabled');
        expect(section.textContent).not.toMatch(/coming soon|placeholder|example/i);
      },
    );

    it.each(locales)('renders no Live Demo card outside product detail pages in %s', (locale) => {
      const messages = resolveMessages(locale);
      const demoLabel = getMessage(messages, 'product.linkCards.demo.label');
      const { container: home } = renderHome(locale);

      expect(home.querySelectorAll('[data-project-link-card]')).toHaveLength(0);
      expect(home.querySelector('#ecosystem')?.textContent).not.toContain(demoLabel);

      for (const url of Object.values(demoUrls)) {
        expect(home.innerHTML).not.toContain(url);
      }

      const homeFooter = home.querySelector('#footer');

      expect(homeFooter).not.toBeNull();
      expect(homeFooter?.querySelectorAll('[data-project-link-card]')).toHaveLength(0);
      expect(homeFooter?.textContent).not.toContain(demoLabel);

      for (const url of Object.values(demoUrls)) {
        expect(homeFooter?.innerHTML ?? '').not.toContain(url);
      }

      const { container: detail } = renderProduct('walday', locale);
      const detailFooter = detail.querySelector('#footer');

      expect(detailFooter?.querySelectorAll('[data-project-link-card]')).toHaveLength(0);
      expect(detailFooter?.textContent).not.toContain(demoLabel);

      for (const url of Object.values(demoUrls)) {
        expect(detailFooter?.innerHTML ?? '').not.toContain(url);
      }
    });

    it.each(locales)('renders no Live Demo card on the not-found page in %s', (locale) => {
      const { container } = renderWithProviders(<NotFoundPage />, {
        localeProviderProps: { initialLocale: locale },
      });

      expect(container.querySelectorAll('[data-project-link-card]')).toHaveLength(0);

      for (const url of Object.values(demoUrls)) {
        expect(container.innerHTML).not.toContain(url);
      }
    });
  });

  describe('User Story 3: decision and content records', () => {
    const readDoc = (relativePath: string): string =>
      readFileSync(join(process.cwd(), relativePath), 'utf8');
    const decisionPath = 'docs/decisions/D-025-live-demo-links-and-availability-status.md';
    const contentDocs = [
      {
        path: 'docs/content/walday-content-v1.md',
        url: 'https://walday.waldir04.workers.dev/',
        status: 'Available',
        sharedUrlPattern: /same (?:URL|link)/i,
      },
      {
        path: 'docs/content/walplay-content-en-v1.md',
        url: 'https://walplay.waldir04.workers.dev/',
        status: 'Available',
        sharedUrlPattern: /same (?:URL|link)/i,
      },
      {
        path: 'docs/content/walplay-content-es-v1.md',
        url: 'https://walplay.waldir04.workers.dev/',
        status: 'Disponible',
        sharedUrlPattern: /misma (?:URL|enlace)/i,
      },
    ] as const;
    const stalePhrases = [
      'live demo will be added',
      'pendiente de despliegue',
      'keep the live demo pending',
      'evolving functional prototype',
      'prototipo funcional en evolución',
    ];

    it('records owner approval, URLs, language rule, status, and D-018 supersession in D-025', () => {
      const decision = readDoc(decisionPath);

      expect(decision).toContain('https://walplay.waldir04.workers.dev/');
      expect(decision).toContain('https://walday.waldir04.workers.dev/');
      expect(decision).toContain('2026-12-15');
      expect(decision).toContain('Available');
      expect(decision).toContain('Disponible');
      expect(decision).toContain('D-012');
      expect(decision).toContain('D-018');
      expect(decision).toMatch(/supersed/i);
      expect(decision).toMatch(/same URL/i);
      expect(decision).toMatch(/English and Spanish|both languages/i);
      expect(decision).toMatch(/locale parameter|localized path/i);
      expect(decision).toContain('Status | Accepted (owner decision)');
      expect(decision).toContain('Owner | Walfolio owner');
    });

    it.each(contentDocs)('updates $path with the approved URL, date, and status', (doc) => {
      const content = readDoc(doc.path);

      expect(content).toContain(doc.url);
      expect(content).toContain('2026-12-15');
      expect(content).toContain(doc.status);
      expect(content).toMatch(doc.sharedUrlPattern);
      expect(content).toMatch(/English and Spanish|both languages|ambos idiomas/i);
      expect(content).toMatch(/external application selects|aplicación externa selecciona/i);
    });

    it('removes stale pending-demo and functional-prototype guidance from all records', () => {
      const documents = [readDoc(decisionPath), ...contentDocs.map((doc) => readDoc(doc.path))];

      for (const document of documents) {
        for (const stale of stalePhrases) {
          expect(document.toLowerCase()).not.toContain(stale.toLowerCase());
        }
      }
    });
  });
});

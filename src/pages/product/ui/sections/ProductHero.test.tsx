import { screen } from '@testing-library/react';
import type { MouseEventHandler } from 'react';
import { describe, expect, it } from 'vitest';

import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { renderWithProviders } from '@/test/render';

import { toBackLink, toIntroductionView } from '../../model/presenters';

import { ProductHero } from './ProductHero';

import {
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';

const messages = resolveMessages('en');
const onNavigate: MouseEventHandler<HTMLAnchorElement> = () => undefined;

describe('ProductHero', () => {
  it('renders one H1, textual status, description, problem, and audience', () => {
    renderWithProviders(
      <ProductHero
        view={toIntroductionView(waldayProductFixture, waldayContentFixture, messages)}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: getMessage(messages, 'ecosystem.products.walday.name'),
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(getMessage(messages, 'product.capabilityStates.implemented')),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(getMessage(messages, 'product.overviewHeading')).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(getMessage(messages, 'product.capabilityStates.planned')).length,
    ).toBeGreaterThan(0);
  });

  it('renders the back link as the first interactive element', () => {
    const { container } = renderWithProviders(
      <ProductHero
        view={toIntroductionView(waldayProductFixture, waldayContentFixture, messages)}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    const firstLink = container.querySelector('a[href]');
    expect(firstLink).toHaveAttribute('href', '/#ecosystem');
    expect(firstLink?.textContent).toBe(getMessage(messages, 'product.backToEcosystem'));
  });

  it('renders one approved meaningful visual with an accurate caption', () => {
    const { container } = renderWithProviders(
      <ProductHero
        view={toIntroductionView(waldayProductFixture, waldayContentFixture, messages)}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    const images = container.querySelectorAll('img');
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute('alt', getMessage(messages, 'product.overviewHeading'));
    expect(
      screen.getAllByText(getMessage(messages, 'product.capabilityStates.planned')).length,
    ).toBeGreaterThan(0);
    expect(container.querySelectorAll('figure')).toHaveLength(1);
  });

  it('hides a decorative visual and renders no caption for it', () => {
    const { container } = renderWithProviders(
      <ProductHero
        view={toIntroductionView(walplayProductFixture, walplayContentFixture, messages)}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    const image = container.querySelector('img');
    expect(image).toHaveAttribute('alt', '');
    expect(image).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('figcaption')).toBeNull();
  });

  it('renders the three-block editorial hierarchy with localized challenge and audience labels', () => {
    renderWithProviders(
      <ProductHero
        view={toIntroductionView(waldayProductFixture, waldayContentFixture, messages)}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: getMessage(messages, 'product.challengeHeading'),
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: getMessage(messages, 'product.audienceHeading'),
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(getMessage(messages, 'product.featuresHeading'))).toBeInTheDocument();
  });

  it('renders the back link with a visible label and a decorative leading arrow', () => {
    const { container } = renderWithProviders(
      <ProductHero
        view={toIntroductionView(waldayProductFixture, waldayContentFixture, messages)}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    const link = container.querySelector('a[href]');
    const icon = link?.querySelector('svg');

    expect(link?.textContent).toContain(getMessage(messages, 'product.backToEcosystem'));
    expect(icon).not.toBeNull();
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('omits the Who It’s For block, heading, and gap when audience is absent', () => {
    const { container } = renderWithProviders(
      <ProductHero
        view={{
          name: 'Walplay',
          status: null,
          description: null,
          problem: null,
          audience: null,
          media: null,
        }}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    expect(
      screen.queryByRole('heading', { name: getMessage(messages, 'product.audienceHeading') }),
    ).toBeNull();
    expect(
      screen.queryByRole('heading', { name: getMessage(messages, 'product.challengeHeading') }),
    ).toBeNull();
    expect(container.querySelectorAll('p')).toHaveLength(0);
  });

  it('renders no audience or media placeholder when absent', () => {
    const { container } = renderWithProviders(
      <ProductHero
        view={{
          name: 'Walday',
          status: null,
          description: null,
          problem: null,
          audience: null,
          media: null,
        }}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('figure')).toBeNull();
    expect(container.querySelector('[data-pending-content]')).toBeNull();
    expect(container.querySelectorAll('p')).toHaveLength(0);
  });

  it('renders the published audience as a lead paragraph, a five-item list, and a closing paragraph', () => {
    const audience = getMessage(messages, 'walday.intro.audience');
    const { container } = renderWithProviders(
      <ProductHero
        view={{
          name: 'Walday',
          status: null,
          description: null,
          problem: null,
          audience,
          media: null,
        }}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    const block = container.querySelector('[data-audience-block="true"]');
    const lists = block?.querySelectorAll('ul') ?? [];
    const items = lists[0]?.querySelectorAll('li') ?? [];
    const paragraphs = Array.from(block?.querySelectorAll('p') ?? []);

    expect(lists).toHaveLength(1);
    expect(items).toHaveLength(5);
    expect(paragraphs.length).toBeGreaterThanOrEqual(2);
    expect(block?.textContent?.trim().includes('- ') ?? true).toBe(false);
    expect(
      Array.from(block?.querySelectorAll('p') ?? []).some((paragraph) =>
        paragraph.textContent?.startsWith('- '),
      ),
    ).toBe(false);
  });

  it('keeps the Who It’s For measure on the parsed block wrapper', () => {
    const audience = getMessage(messages, 'walday.intro.audience');
    const { container } = renderWithProviders(
      <ProductHero
        view={{
          name: 'Walday',
          status: null,
          description: null,
          problem: null,
          audience,
          media: null,
        }}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );
    const block = container.querySelector('[data-audience-block="true"]');

    expect(block).not.toBeNull();
    expect(block?.className).toContain('max-w-(--layout-faq-measure)');
  });
});

const heroGroups = (
  container: HTMLElement,
): readonly { name: string | null; index: string | null }[] =>
  Array.from(container.querySelectorAll('[data-hero-group]')).map((group) => ({
    name: group.getAttribute('data-hero-group'),
    index: group.getAttribute('data-hero-group-index'),
  }));

describe('ProductHero motion groups', () => {
  it('wraps the content in the product mount-time hero sequence', () => {
    const { container } = renderWithProviders(
      <ProductHero
        view={toIntroductionView(waldayProductFixture, waldayContentFixture, messages)}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    const root = container.querySelector('[data-motion-section="top"]');

    expect(root).not.toBeNull();
    expect(root).toHaveAttribute('data-motion-recipe', 'hero');
    expect(heroGroups(container)).toEqual([
      { name: 'actions', index: '0' },
      { name: 'title', index: '1' },
      { name: 'metadata', index: '2' },
      { name: 'portrait', index: '3' },
    ]);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });

  it('collapses absent metadata and portrait groups without an empty step', () => {
    const { container } = renderWithProviders(
      <ProductHero
        view={{
          name: 'Walplay',
          status: null,
          description: null,
          problem: null,
          audience: null,
          media: null,
        }}
        backLink={toBackLink(messages)}
        onNavigate={onNavigate}
      />,
    );

    expect(heroGroups(container)).toEqual([
      { name: 'actions', index: '0' },
      { name: 'title', index: '1' },
    ]);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(container.querySelectorAll('p')).toHaveLength(0);
  });
});

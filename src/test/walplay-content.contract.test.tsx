import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { renderWithProviders } from '@/test/render';

const renderWalplay = (locale: 'en' | 'es' = 'en') =>
  renderWithProviders(<ProductPage productId="walplay" />, {
    localeProviderProps: { initialLocale: locale },
  });

const regionIds = (container: HTMLElement): string[] => {
  const main = container.querySelector('main');

  if (main === null) {
    throw new Error('Expected a main landmark');
  }

  return Array.from(main.querySelectorAll(':scope > section')).map((section) => section.id);
};

describe('Walplay production content contract', () => {
  it('renders the approved sections inside the eight existing regions in order', () => {
    const { container } = renderWalplay();
    const text = container.textContent ?? '';

    expect(regionIds(container)).toEqual([
      'introduction',
      'overview',
      'gallery',
      'features',
      'technical',
      'process',
      'links',
      'sibling',
    ]);

    expect(text).toContain('Meet Walplay');
    expect(text).toContain('Your personal companion for discovering what to watch.');
    expect(text).toContain('Finding something to watch can become a fragmented experience.');
    expect(text).toContain('Walplay is designed for people who enjoy movies and TV shows');
    expect(text).toContain(
      'Walplay brings together the main steps of discovering and organizing entertainment',
    );
    expect(text).not.toContain('Content pending owner approval');
  });

  it('renders The Challenge and Who It’s For inside the introduction', () => {
    const { container } = renderWalplay();
    const introduction = container.querySelector('#introduction');

    if (introduction === null) {
      throw new Error('Expected the introduction region');
    }

    const introductionText = introduction.textContent ?? '';

    expect(introductionText).toContain('The Challenge');
    expect(introductionText).toContain(
      'Finding something to watch can become a fragmented experience.',
    );
    expect(introductionText).toContain("Who It's For");
    expect(introductionText).toContain(
      'Walplay is designed for people who enjoy movies and TV shows',
    );
  });

  it('renders the process introduction before the four ordered stages', () => {
    const { container } = renderWalplay();
    const process = container.querySelector('#process');

    if (process === null) {
      throw new Error('Expected the process region');
    }

    const intro = process.querySelector('[data-process-intro]');
    const list = process.querySelector('ol');

    expect(intro).not.toBeNull();
    expect(list).not.toBeNull();
    expect(intro?.textContent).toContain(
      'Walplay was developed through an iterative process that combined product exploration',
    );

    if (intro === null || list === null) {
      throw new Error('Expected the introduction and ordered stage list');
    }

    expect(intro.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    const titles = Array.from(process.querySelectorAll('ol li h3')).map((heading) =>
      heading.textContent?.trim(),
    );

    expect(titles).toEqual([
      'Discovery & Planning',
      'Design & Architecture',
      'Development',
      'Testing & Refinement',
    ]);
  });

  it('renders the approved Explore Wal Ecosystem copy', () => {
    const { container } = renderWalplay();
    const sibling = container.querySelector('#sibling');

    if (sibling === null) {
      throw new Error('Expected the ecosystem region');
    }

    expect(sibling.textContent).toContain(
      'Walplay is part of the Wal ecosystem, a collection of independent projects',
    );
    expect(sibling.textContent).toContain(
      'Walday is another project within the ecosystem, focused on everyday planning',
    );
  });
});

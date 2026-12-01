import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/features/video-introductions', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/features/video-introductions')>();
  const fixtures = await import('@/test/fixtures/videoIntroductions');

  return {
    ...actual,
    resolveVideoSection: () => ({
      status: 'published' as const,
      view: fixtures.fixtureVideoSectionView,
    }),
  };
});

import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';

const elementIndex = (element: Element | null): number => {
  if (element === null) {
    throw new Error('Missing expected element.');
  }

  return Array.from(document.querySelectorAll('*')).indexOf(element);
};

describe('HomePage published video section', () => {
  it('places the section between Ecosystem and Contact with one H2', () => {
    const { container } = renderWithProviders(<HomePage />);

    const ecosystem = document.getElementById('ecosystem');
    const video = document.getElementById('video');
    const contact = document.getElementById('contact');

    expect(elementIndex(ecosystem)).toBeLessThan(elementIndex(video));
    expect(elementIndex(video)).toBeLessThan(elementIndex(contact));

    const section = container.querySelector('section#video');
    expect(section).not.toBeNull();
    expect(section?.querySelectorAll('h2')).toHaveLength(1);
    expect(section?.querySelector('h2')?.id).toBe('video-heading');
  });

  it('adds no navigation entry or in-page link to the section', () => {
    renderWithProviders(<HomePage />);

    expect(document.querySelectorAll('a[href="#video"]')).toHaveLength(0);
    expect(screen.queryByRole('link', { name: /introduction/i })).toBeNull();
  });

  it('keeps the heading hierarchy sequential without a skip', () => {
    renderWithProviders(<HomePage />);

    const levels = screen.getAllByRole('heading').map((heading) => Number(heading.tagName[1]));

    levels.forEach((level, index) => {
      if (index > 0) {
        expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1);
      }
    });
  });
});

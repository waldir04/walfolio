import { describe, expect, it, vi } from 'vitest';

const state = vi.hoisted((): { life: 'published' | 'omitted'; video: 'published' | 'omitted' } => ({
  life: 'published',
  video: 'omitted',
}));

vi.mock('@/features/life-outside-code', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/features/life-outside-code')>();

  return {
    ...actual,
    resolveLifeSection: (input: Parameters<typeof actual.resolveLifeSection>[0]) =>
      state.life === 'omitted'
        ? { status: 'omitted' as const, reason: 'content-pending' as const }
        : actual.resolveLifeSection(input),
  };
});

vi.mock('@/features/video-introductions', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/features/video-introductions')>();
  const fixtures = await import('@/test/fixtures/videoIntroductions');

  return {
    ...actual,
    resolveVideoSection: (input: Parameters<typeof actual.resolveVideoSection>[0]) =>
      state.video === 'published'
        ? { status: 'published' as const, view: fixtures.fixtureVideoSectionView }
        : actual.resolveVideoSection(input),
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

describe('HomePage life section composition', () => {
  it('places the published section after Wal Ecosystem and before Contact when video is omitted', () => {
    state.life = 'published';
    state.video = 'omitted';

    renderWithProviders(<HomePage />);

    expect(document.getElementById('video')).toBeNull();
    expect(elementIndex(document.getElementById('ecosystem'))).toBeLessThan(
      elementIndex(document.getElementById('life')),
    );
    expect(elementIndex(document.getElementById('life'))).toBeLessThan(
      elementIndex(document.getElementById('contact')),
    );
  });

  it('places the published section after Video Introductions and before Contact', () => {
    state.life = 'published';
    state.video = 'published';

    renderWithProviders(<HomePage />);

    expect(elementIndex(document.getElementById('video'))).toBeLessThan(
      elementIndex(document.getElementById('life')),
    );
    expect(elementIndex(document.getElementById('life'))).toBeLessThan(
      elementIndex(document.getElementById('contact')),
    );
  });

  it('omits the section, its anchor, and its placeholder when content is not approved', () => {
    state.life = 'omitted';
    state.video = 'omitted';

    const { container } = renderWithProviders(<HomePage />);

    expect(document.getElementById('life')).toBeNull();
    expect(document.getElementById('life-heading')).toBeNull();
    expect(document.querySelectorAll('a[href="#life"]')).toHaveLength(0);
    expect(container.querySelector('[data-pending-content*="life"]')).toBeNull();
    expect(document.getElementById('ecosystem')?.nextElementSibling).toBe(
      document.getElementById('contact'),
    );
  });
});

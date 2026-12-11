import { describe, expect, it } from 'vitest';

import {
  absentLifeImage,
  approvedLifeContent,
  approvedLifeImage,
  fixtureImageAlt,
  fixtureLifeMessagesWithImageAlt,
  type FixtureLifeImageRecord,
} from '@/test/fixtures/lifeOutsideCode';

import { resolveLifeSection } from './resolveLifeSection';

const imageWith = (overrides: Partial<FixtureLifeImageRecord>): FixtureLifeImageRecord => ({
  ...approvedLifeImage,
  ...overrides,
});

const resolveWithImage = (image: FixtureLifeImageRecord) =>
  resolveLifeSection({
    content: approvedLifeContent,
    image,
    messages: fixtureLifeMessagesWithImageAlt,
  });

describe('resolveLifeSection optional image', () => {
  it.each(['absent', 'pending', 'withdrawn'] as const)(
    'publishes the section text-only for a %s image',
    (status) => {
      const availability = resolveWithImage(imageWith({ status, src: null, altKey: null }));

      expect(availability.status).toBe('published');

      if (availability.status === 'published') {
        expect(availability.view.image).toBeNull();
      }
    },
  );

  it('includes a complete approved image as an approved meaningful asset', () => {
    const availability = resolveWithImage(approvedLifeImage);

    expect(availability.status).toBe('published');

    if (availability.status === 'published') {
      expect(availability.view.image).toEqual({
        id: approvedLifeImage.id,
        role: 'meaningful',
        source: 'approved',
        src: approvedLifeImage.src,
        alt: fixtureImageAlt,
        aspectRatio: approvedLifeImage.aspectRatio,
        context: 'life',
      });
    }
  });

  it.each([
    ['source', { src: null }],
    ['width', { width: 0 }],
    ['height', { height: null }],
    ['aspect ratio', { aspectRatio: '   ' }],
    ['rights', { rights: '   ' }],
    ['alt key', { altKey: null }],
    ['consent', { thirdPartyConsent: 'missing' as const }],
    ['approval reference', { approvalReference: null }],
  ] as const)(
    'drops an approved image missing %s and keeps the section published',
    (_field, overrides) => {
      const availability = resolveWithImage(imageWith(overrides));

      expect(availability.status).toBe('published');

      if (availability.status === 'published') {
        expect(availability.view.image).toBeNull();
        expect(availability.view.heading).not.toBe('');
      }
    },
  );

  it('drops an image whose approved alt key does not resolve', () => {
    const availability = resolveWithImage(imageWith({ altKey: 'life.unknownAlt' }));

    expect(availability.status).toBe('published');

    if (availability.status === 'published') {
      expect(availability.view.image).toBeNull();
    }
  });

  it('keeps the production absent record from rendering an image', () => {
    const availability = resolveWithImage(absentLifeImage);

    expect(availability.status).toBe('published');

    if (availability.status === 'published') {
      expect(availability.view.image).toBeNull();
    }
  });
});

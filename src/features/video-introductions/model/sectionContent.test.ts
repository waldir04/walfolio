import { describe, expect, it } from 'vitest';

import {
  fixtureApproval,
  fixtureEnglishOnlyConfiguration,
  fixtureMessages,
  fixtureSpanishOnlyConfiguration,
  fixtureVideoConfiguration,
  fixtureVideoCopy,
  fixtureVideoRecord,
} from '@/test/fixtures/videoIntroductions';

import type { ApprovedApproval, IntroVideoAsset, PosterAsset } from './introVideos';
import { pendingIntroVideos } from './introVideos';
import { pendingVideoCopy, resolveVideoSection, type ApprovedVideoCopy } from './sectionContent';
import type { VideoConfiguration } from './videoConfig';

const requirePoster = (poster: PosterAsset | null): PosterAsset => {
  if (poster === null) {
    throw new Error('The fixture poster must exist.');
  }

  return poster;
};

const withEnglishAsset = (patch: Partial<IntroVideoAsset>): VideoConfiguration => ({
  ...fixtureVideoConfiguration,
  languages: {
    ...fixtureVideoConfiguration.languages,
    en: {
      ...fixtureVideoConfiguration.languages.en,
      asset: { ...fixtureVideoRecord.en, ...patch },
    },
  },
});

const resolveFixture = (
  config: VideoConfiguration = fixtureVideoConfiguration,
  copy: ApprovedVideoCopy | typeof pendingVideoCopy = fixtureVideoCopy,
  isSourceAvailable?: (src: string) => boolean,
) =>
  resolveVideoSection({
    config,
    copy,
    messages: fixtureMessages,
    ...(isSourceAvailable === undefined ? {} : { isSourceAvailable }),
  });

describe('pending video copy', () => {
  it('references no catalogue key while copy is pending', () => {
    expect(pendingVideoCopy.status).toBe('pending');
    expect(pendingVideoCopy.approvalReference).toBeNull();
    expect(pendingVideoCopy.headingKey).toBeNull();
    expect(pendingVideoCopy.languageGroupKey).toBeNull();
    expect(pendingVideoCopy.playerNameKey).toBeNull();
  });
});

describe('configuration-driven publication', () => {
  it('hides the section when the general flag is off', () => {
    expect(resolveFixture({ ...fixtureVideoConfiguration, enabled: false })).toEqual({
      status: 'omitted',
      reason: 'section-disabled',
    });
  });

  it('hides the section when the configuration is not approved', () => {
    expect(
      resolveFixture({
        ...fixtureVideoConfiguration,
        approval: { status: 'pending', approvalReference: null, notes: 'pending' },
      }),
    ).toEqual({ status: 'omitted', reason: 'config-unapproved' });
  });

  it('omits production assets and copy while they are pending', () => {
    expect(
      resolveVideoSection({
        config: {
          enabled: true,
          languages: {
            en: { enabled: true, asset: pendingIntroVideos.en },
            es: { enabled: true, asset: pendingIntroVideos.es },
          },
          approval: fixtureApproval,
        },
        copy: pendingVideoCopy,
        messages: fixtureMessages,
      }),
    ).toEqual({ status: 'omitted', reason: 'copy-pending' });
  });

  it('publishes one language without a selector when only one flag is on', () => {
    const result = resolveFixture(fixtureEnglishOnlyConfiguration);

    expect(result.status).toBe('published');

    if (result.status !== 'published') {
      throw new Error('The English-only fixture must publish.');
    }

    expect(result.view.versions.map((version) => version.language)).toEqual(['en']);
    expect(result.view.showSelector).toBe(false);
  });

  it('publishes Spanish only when Spanish is the single enabled language', () => {
    const result = resolveFixture(fixtureSpanishOnlyConfiguration);

    if (result.status !== 'published') {
      throw new Error('The Spanish-only fixture must publish.');
    }

    expect(result.view.versions.map((version) => version.language)).toEqual(['es']);
    expect(result.view.showSelector).toBe(false);
  });

  it('offers the selector only when both languages are viable', () => {
    const result = resolveFixture();

    if (result.status !== 'published') {
      throw new Error('The approved fixture must publish.');
    }

    expect(result.view.versions.map((version) => version.language)).toEqual(['en', 'es']);
    expect(result.view.showSelector).toBe(true);
  });

  it('omits an enabled language whose asset is unapproved and keeps the viable one', () => {
    const result = resolveFixture(
      withEnglishAsset({
        approval: { status: 'pending', approvalReference: null, notes: 'pending' },
      }),
    );

    if (result.status !== 'published') {
      throw new Error('The Spanish version must remain publishable.');
    }

    expect(result.view.versions.map((version) => version.language)).toEqual(['es']);
    expect(result.view.showSelector).toBe(false);
  });

  it('hides the section when no enabled language remains viable', () => {
    expect(
      resolveFixture({
        ...fixtureVideoConfiguration,
        languages: {
          en: { enabled: true, asset: null },
          es: { enabled: true, asset: null },
        },
      }),
    ).toEqual({ status: 'omitted', reason: 'assets-pending' });
  });

  it('omits a language with a missing or unapproved poster and keeps the viable language', () => {
    const missingPoster = resolveFixture(withEnglishAsset({ poster: null }));

    if (missingPoster.status !== 'published') {
      throw new Error('The Spanish version must remain publishable.');
    }

    expect(missingPoster.view.versions.map((version) => version.language)).toEqual(['es']);

    const unapprovedPoster = resolveFixture(
      withEnglishAsset({
        poster: {
          ...requirePoster(fixtureVideoRecord.en.poster),
          approval: { status: 'pending', approvalReference: null, notes: 'poster pending' },
        },
      }),
    );

    if (unapprovedPoster.status !== 'published') {
      throw new Error('The Spanish version must remain publishable.');
    }

    expect(unapprovedPoster.view.versions.map((version) => version.language)).toEqual(['es']);
  });

  it('omits a language with a missing rights note and keeps the viable language', () => {
    const result = resolveFixture(withEnglishAsset({ rights: ' ' }));

    if (result.status !== 'published') {
      throw new Error('The Spanish version must remain publishable.');
    }

    expect(result.view.versions.map((version) => version.language)).toEqual(['es']);
  });

  it('omits pending copy and a missing copy key', () => {
    expect(resolveFixture(fixtureVideoConfiguration, pendingVideoCopy)).toEqual({
      status: 'omitted',
      reason: 'copy-pending',
    });

    expect(
      resolveFixture(fixtureVideoConfiguration, {
        ...fixtureVideoCopy,
        headingKey: 'video.fixture.missing',
      }),
    ).toEqual({ status: 'omitted', reason: 'copy-key-missing' });
  });

  it('omits copy approved without a non-empty approval reference', () => {
    const approvedWithoutReference: ApprovedApproval = {
      status: 'approved',
      approvalReference: '   ',
      notes: null,
    };

    expect(
      resolveFixture(fixtureVideoConfiguration, {
        ...fixtureVideoCopy,
        approvalReference: approvedWithoutReference.approvalReference,
      }),
    ).toEqual({ status: 'omitted', reason: 'copy-pending' });
  });

  it('omits a source known to be unavailable', () => {
    expect(resolveFixture(fixtureVideoConfiguration, fixtureVideoCopy, () => false)).toMatchObject({
      status: 'omitted',
      reason: 'media-file-missing',
    });
  });

  it('publishes approved fixture versions with interpolated own-language labels', () => {
    const result = resolveFixture();

    if (result.status !== 'published') {
      throw new Error('The approved fixture must publish.');
    }

    expect(result.view.heading).toBe('Fixture introduction heading');
    expect(result.view.versions[0]?.label).toBe('English');
    expect(result.view.versions[1]?.label).toBe('Español');
    expect(result.view.versions[0]?.playerName).toBe('Fixture introduction video — English');
    expect(result.view.versions[1]?.errorMessage).toBe(
      'The Español fixture introduction could not be loaded.',
    );
    expect(result.view.versions[0]?.videoSrc).toBe('/media/introductions/fixture-video-en.mp4');
    expect(result.view.versions[0]?.poster).toEqual({
      src: '/media/introductions/fixture-poster-en.jpg',
      width: 1920,
      height: 1080,
      aspectRatio: '16 / 9',
    });
  });

  it('exposes no shared duration, progress, or equal-length field', () => {
    const result = resolveFixture();

    if (result.status !== 'published') {
      throw new Error('The approved fixture must publish.');
    }

    expect(Object.keys(result.view)).toEqual([
      'heading',
      'supporting',
      'languageGroupLabel',
      'versionLabelPrefix',
      'captionNotice',
      'retryLabel',
      'otherVersionLabel',
      'versions',
      'showSelector',
    ]);
    expect(Object.keys(result.view.versions[0] ?? {})).toEqual([
      'language',
      'label',
      'videoSrc',
      'videoFormat',
      'poster',
      'playerName',
      'errorMessage',
    ]);
  });
});

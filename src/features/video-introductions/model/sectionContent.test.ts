import { describe, expect, it } from 'vitest';

import {
  fixtureMessages,
  fixtureVideoCopy,
  fixtureVideoRecord,
} from '@/test/fixtures/videoIntroductions';

import type { ApprovedApproval, IntroVideoRecord, PosterAsset } from './introVideos';
import { pendingIntroVideos } from './introVideos';
import { pendingVideoCopy, resolveVideoSection, type ApprovedVideoCopy } from './sectionContent';

const requirePoster = (poster: PosterAsset | null): PosterAsset => {
  if (poster === null) {
    throw new Error('The fixture poster must exist.');
  }

  return poster;
};

const withEnglish = (patch: Partial<(typeof fixtureVideoRecord)['en']>) => ({
  ...fixtureVideoRecord,
  en: { ...fixtureVideoRecord.en, ...patch },
});

const resolveFixture = (
  record = fixtureVideoRecord,
  copy: ApprovedVideoCopy | typeof pendingVideoCopy = fixtureVideoCopy,
  isSourceAvailable?: (src: string) => boolean,
) =>
  resolveVideoSection({
    record,
    copy,
    messages: fixtureMessages,
    ...(isSourceAvailable === undefined ? {} : { isSourceAvailable }),
  });

describe('pending video copy', () => {
  it('references no catalogue key while copy is pending', () => {
    expect(pendingVideoCopy.status).toBe('pending');
    expect(pendingVideoCopy.approvalReference).toBeNull();
    expect(pendingVideoCopy.headingKey).toBeNull();
    expect(pendingVideoCopy.supportingKey).toBeNull();
    expect(pendingVideoCopy.languageGroupKey).toBeNull();
    expect(pendingVideoCopy.playerNameKey).toBeNull();
    expect(pendingVideoCopy.captionNoticeKey).toBeNull();
    expect(pendingVideoCopy.errorMessageKey).toBeNull();
    expect(pendingVideoCopy.retryLabelKey).toBeNull();
    expect(pendingVideoCopy.otherVersionLabelKey).toBeNull();
    expect(pendingVideoCopy.versionLabelPrefixKey).toBeNull();
  });
});

describe('publication resolver', () => {
  it('omits the section while production assets and copy are pending', () => {
    expect(
      resolveVideoSection({
        record: pendingIntroVideos,
        copy: pendingVideoCopy,
        messages: fixtureMessages,
      }),
    ).toEqual({ status: 'omitted', reason: 'assets-pending' });
  });

  it('omits the section when only one language is approved', () => {
    const result = resolveFixture({
      ...fixtureVideoRecord,
      es: {
        ...fixtureVideoRecord.es,
        videoSrc: null,
      },
    });

    expect(result).toEqual({ status: 'omitted', reason: 'assets-pending' });
  });

  it('omits a one-language record as an invalid pair', () => {
    const oneLanguage = { en: fixtureVideoRecord.en } as unknown as IntroVideoRecord;

    expect(
      resolveVideoSection({
        record: oneLanguage,
        copy: fixtureVideoCopy,
        messages: fixtureMessages,
      }),
    ).toEqual({ status: 'omitted', reason: 'invalid-pair' });
  });

  it('omits an invalid pair with duplicate languages or invalid poster geometry', () => {
    expect(
      resolveFixture({ ...fixtureVideoRecord, es: { ...fixtureVideoRecord.es, language: 'en' } }),
    ).toEqual({ status: 'omitted', reason: 'invalid-pair' });

    expect(
      resolveFixture(
        withEnglish({ poster: { ...requirePoster(fixtureVideoRecord.en.poster), width: 0 } }),
      ),
    ).toEqual({ status: 'omitted', reason: 'invalid-pair' });

    expect(
      resolveFixture(
        withEnglish({
          poster: { ...requirePoster(fixtureVideoRecord.en.poster), aspectRatio: ' ' },
        }),
      ),
    ).toEqual({ status: 'omitted', reason: 'invalid-pair' });
  });

  it('omits a missing poster', () => {
    expect(resolveFixture(withEnglish({ poster: null }))).toEqual({
      status: 'omitted',
      reason: 'poster-missing',
    });
  });

  it('omits a poster that is not separately approved', () => {
    const poster = requirePoster(fixtureVideoRecord.en.poster);

    expect(
      resolveFixture(
        withEnglish({
          poster: {
            ...poster,
            approval: { status: 'pending', approvalReference: null, notes: 'poster pending' },
          },
        }),
      ),
    ).toEqual({ status: 'omitted', reason: 'poster-unapproved' });
  });

  it('omits a missing rights note', () => {
    expect(resolveFixture(withEnglish({ rights: ' ' }))).toEqual({
      status: 'omitted',
      reason: 'rights-missing',
    });
  });

  it('omits pending copy and a missing copy key', () => {
    expect(resolveFixture(fixtureVideoRecord, pendingVideoCopy)).toEqual({
      status: 'omitted',
      reason: 'copy-pending',
    });

    expect(
      resolveFixture(fixtureVideoRecord, {
        ...fixtureVideoCopy,
        headingKey: 'video.fixture.missing',
      }),
    ).toEqual({ status: 'omitted', reason: 'copy-key-missing' });

    expect(
      resolveFixture(fixtureVideoRecord, {
        ...fixtureVideoCopy,
        supportingKey: ' ',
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
      resolveFixture(fixtureVideoRecord, {
        ...fixtureVideoCopy,
        approvalReference: approvedWithoutReference.approvalReference,
      }),
    ).toEqual({ status: 'omitted', reason: 'copy-pending' });
  });

  it('omits a source known to be unavailable', () => {
    expect(resolveFixture(fixtureVideoRecord, fixtureVideoCopy, () => false)).toEqual({
      status: 'omitted',
      reason: 'media-file-missing',
    });
  });

  it('publishes the approved fixture with interpolated own-language labels', () => {
    const result = resolveFixture();

    expect(result.status).toBe('published');

    if (result.status !== 'published') {
      throw new Error('The approved fixture must publish.');
    }

    expect(result.view.heading).toBe('Fixture introduction heading');
    expect(result.view.languageGroupLabel).toBe('Fixture language group');
    expect(result.view.captionNotice).toMatch(/captions are not available/);
    expect(result.view.versions.en.label).toBe('English');
    expect(result.view.versions.es.label).toBe('Español');
    expect(result.view.versions.en.playerName).toBe('Fixture introduction video — English');
    expect(result.view.versions.es.errorMessage).toBe(
      'The Español fixture introduction could not be loaded.',
    );
    expect(result.view.versions.en.videoSrc).toBe('/media/introductions/fixture-video-en.mp4');
    expect(result.view.versions.en.poster).toEqual({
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
    ]);
    expect(Object.keys(result.view.versions.en)).toEqual([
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

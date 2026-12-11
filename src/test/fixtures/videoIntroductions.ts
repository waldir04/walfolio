/**
 * FIXTURE DATA ONLY — never imported by a production module and never published.
 *
 * These records exercise the approved path, the future caption track, and localized error copy in
 * tests. They reference fake site-root paths; no file under `public/` corresponds to them.
 */
import { en } from '@/shared/i18n/en';
import { mergeMessages, type DeepPartialMessages, type Messages } from '@/shared/i18n/messages';

import type {
  ApprovedApproval,
  CaptionTrack,
  IntroVideoRecord,
  PosterAsset,
} from '@/features/video-introductions/model/introVideos';
import type {
  ApprovedVideoCopy,
  VideoSectionView,
} from '@/features/video-introductions/model/sectionContent';
import { resolveVideoSection } from '@/features/video-introductions/model/sectionContent';
import type { VideoConfiguration } from '@/features/video-introductions/model/videoConfig';

export const fixtureApproval: ApprovedApproval = {
  status: 'approved',
  approvalReference: 'fixture-only',
  notes: 'Fixture data; never published.',
};

const fixturePoster = (language: 'en' | 'es'): PosterAsset => ({
  src: `/media/introductions/fixture-poster-${language}.jpg`,
  width: 1920,
  height: 1080,
  aspectRatio: '16 / 9',
  hasLocalizedText: false,
  approval: fixtureApproval,
});

export const fixtureVideoRecord: IntroVideoRecord = {
  en: {
    language: 'en',
    labelKey: 'common.languages.en',
    videoSrc: '/media/introductions/fixture-video-en.mp4',
    videoFormat: 'video/mp4',
    poster: fixturePoster('en'),
    rights: 'owner-produced; all rights reserved',
    captionTrack: null,
    transcript: null,
    durationSeconds: 95,
    approval: fixtureApproval,
  },
  es: {
    language: 'es',
    labelKey: 'common.languages.es',
    videoSrc: '/media/introductions/fixture-video-es.mp4',
    videoFormat: 'video/mp4',
    poster: fixturePoster('es'),
    rights: 'owner-produced; all rights reserved',
    captionTrack: null,
    transcript: null,
    durationSeconds: 110,
    approval: fixtureApproval,
  },
};

export const fixtureCaptionTrack: CaptionTrack = {
  src: '/media/introductions/fixture-captions-en.vtt',
  language: 'en',
  completeness: 'complete',
  approval: fixtureApproval,
};

export const fixtureVideoCopy: ApprovedVideoCopy = {
  status: 'approved',
  approvalReference: 'fixture-only',
  headingKey: 'video.fixture.heading',
  supportingKey: 'video.fixture.supporting',
  languageGroupKey: 'video.fixture.languageGroup',
  playerNameKey: 'video.fixture.playerName',
  captionNoticeKey: 'video.fixture.captionNotice',
  errorMessageKey: 'video.fixture.errorMessage',
  retryLabelKey: 'video.fixture.retry',
  otherVersionLabelKey: 'video.fixture.otherVersion',
  versionLabelPrefixKey: 'video.fixture.versionLabel',
};

const fixtureVideoMessages = {
  heading: 'Fixture introduction heading',
  supporting: 'Fixture supporting copy',
  languageGroup: 'Fixture language group',
  playerName: 'Fixture introduction video — {language}',
  versionLabel: 'Fixture selected version',
  captionNotice: 'Fixture limitation notice: captions are not available.',
  errorMessage: 'The {language} fixture introduction could not be loaded.',
  retry: 'Try the fixture again',
  otherVersion: 'Switch fixture version',
};

const fixtureCatalogue = { ...en, video: { fixture: fixtureVideoMessages } };

/** English catalogue plus fixture-only `video.fixture.*` keys. */
export const fixtureMessages: Messages = fixtureCatalogue;

type FixtureOverrides = {
  readonly video: {
    readonly fixture: {
      readonly errorMessage: string;
    };
  };
};

/** Spanish overrides proving the alert is localized while the version label stays its own name. */
export const fixtureSpanishOverrides: DeepPartialMessages<Messages> & FixtureOverrides = {
  video: {
    fixture: {
      errorMessage: 'La introducción en {language} no se pudo cargar.',
    },
  },
};

/** Both languages enabled and approved. */
export const fixtureVideoConfiguration: VideoConfiguration = {
  enabled: true,
  languages: {
    en: { enabled: true, asset: fixtureVideoRecord.en },
    es: { enabled: true, asset: fixtureVideoRecord.es },
  },
  approval: fixtureApproval,
};

/** English-only configuration used by single-language tests. */
export const fixtureEnglishOnlyConfiguration: VideoConfiguration = {
  ...fixtureVideoConfiguration,
  languages: {
    en: { enabled: true, asset: fixtureVideoRecord.en },
    es: { enabled: false, asset: null },
  },
};

/** Spanish-only configuration used by single-language tests. */
export const fixtureSpanishOnlyConfiguration: VideoConfiguration = {
  ...fixtureVideoConfiguration,
  languages: {
    en: { enabled: false, asset: null },
    es: { enabled: true, asset: fixtureVideoRecord.es },
  },
};

const fixtureAvailability = resolveVideoSection({
  config: fixtureVideoConfiguration,
  copy: fixtureVideoCopy,
  messages: fixtureMessages,
});

if (fixtureAvailability.status !== 'published') {
  throw new Error('The approved video fixture must resolve to a published view.');
}

/** Approved fixture view for component, accessibility, and integration tests. */
export const fixtureVideoSectionView: VideoSectionView = fixtureAvailability.view;

const fixtureSpanishAvailability = resolveVideoSection({
  config: fixtureVideoConfiguration,
  copy: fixtureVideoCopy,
  messages: mergeMessages(fixtureMessages, fixtureSpanishOverrides),
});

if (fixtureSpanishAvailability.status !== 'published') {
  throw new Error('The approved Spanish fixture must resolve to a published view.');
}

/** Approved fixture view whose error copy is in Spanish while version labels stay own-language. */
export const fixtureSpanishVideoSectionView: VideoSectionView = fixtureSpanishAvailability.view;

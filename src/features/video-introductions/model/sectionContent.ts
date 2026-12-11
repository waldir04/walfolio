import type { Locale, Messages, TranslationKey } from '@/shared/i18n/messages';
import { getMessage } from '@/shared/i18n/messages';

import type { IntroVideoAsset, PosterAsset } from './introVideos';
import { isVideoApproved, toPublicAssetSrc } from './introVideos';
import type { VideoConfiguration } from './videoConfig';

/**
 * Copy record and publication resolver for the video section.
 *
 * Copy approval is separate from video approval so an approved recording cannot be published with
 * invented labels. Resolution is configuration-driven: a language publishes only when it is enabled,
 * its asset and poster are approved, its rights note exists, its copy key resolves, and the source is
 * available. Zero viable languages hide the whole section; one viable language renders without a
 * selector; two render the selector.
 */

export type PendingVideoCopy = {
  readonly status: 'pending';
  readonly approvalReference: null;
  readonly headingKey: null;
  readonly supportingKey: null;
  readonly languageGroupKey: null;
  readonly playerNameKey: null;
  readonly captionNoticeKey: null;
  readonly errorMessageKey: null;
  readonly retryLabelKey: null;
  readonly otherVersionLabelKey: null;
  readonly versionLabelPrefixKey: null;
};

export type ApprovedVideoCopy = {
  readonly status: 'approved';
  readonly approvalReference: string;
  readonly headingKey: TranslationKey;
  readonly supportingKey: TranslationKey | null;
  readonly languageGroupKey: TranslationKey;
  readonly playerNameKey: TranslationKey;
  readonly captionNoticeKey: TranslationKey;
  readonly errorMessageKey: TranslationKey;
  readonly retryLabelKey: TranslationKey;
  readonly otherVersionLabelKey: TranslationKey;
  readonly versionLabelPrefixKey: TranslationKey | null;
};

export type VideoSectionCopy = PendingVideoCopy | ApprovedVideoCopy;

export const pendingVideoCopy: PendingVideoCopy = {
  status: 'pending',
  approvalReference: null,
  headingKey: null,
  supportingKey: null,
  languageGroupKey: null,
  playerNameKey: null,
  captionNoticeKey: null,
  errorMessageKey: null,
  retryLabelKey: null,
  otherVersionLabelKey: null,
  versionLabelPrefixKey: null,
};

export type VideoVersionView = {
  readonly language: Locale;
  readonly label: string;
  readonly videoSrc: string;
  readonly videoFormat: 'video/mp4';
  readonly poster: {
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly aspectRatio: string;
  };
  readonly playerName: string;
  readonly errorMessage: string;
};

export type VideoSectionView = {
  readonly heading: string;
  readonly supporting: string | null;
  readonly languageGroupLabel: string;
  readonly versionLabelPrefix: string | null;
  readonly captionNotice: string;
  readonly retryLabel: string;
  readonly otherVersionLabel: string;
  /** One or two viable versions, in English-then-Español order. */
  readonly versions: readonly VideoVersionView[];
  /** True only when both languages are viable. */
  readonly showSelector: boolean;
};

export type OmissionReason =
  | 'section-disabled'
  | 'config-unapproved'
  | 'language-disabled'
  | 'assets-pending'
  | 'poster-missing'
  | 'poster-unapproved'
  | 'rights-missing'
  | 'copy-pending'
  | 'copy-key-missing'
  | 'media-file-missing'
  | 'no-viable-language';

export type SectionAvailability =
  | { readonly status: 'omitted'; readonly reason: OmissionReason }
  | { readonly status: 'published'; readonly view: VideoSectionView };

export type ResolveVideoSectionInput = {
  readonly config: VideoConfiguration;
  readonly copy: VideoSectionCopy;
  readonly messages: Messages;
  /**
   * Optional build-time knowledge that a source is unavailable. Filesystem existence is checked by
   * the contract test, not read from production code.
   */
  readonly isSourceAvailable?: (src: string) => boolean;
};

const LANGUAGE_ORDER: readonly Locale[] = ['en', 'es'];

const omitted = (reason: OmissionReason): SectionAvailability => ({ status: 'omitted', reason });

const hasText = (value: string | null): value is string => value !== null && value.trim() !== '';

const hasValidGeometry = (poster: PosterAsset): boolean =>
  Number.isInteger(poster.width) &&
  poster.width > 0 &&
  Number.isInteger(poster.height) &&
  poster.height > 0 &&
  poster.aspectRatio.trim() !== '';

const interpolateLanguage = (template: string, label: string): string =>
  template.replaceAll('{language}', label);

const resolveMessage = (messages: Messages, key: TranslationKey | null): string | null => {
  if (!hasText(key)) {
    return null;
  }

  try {
    const value = getMessage(messages, key);
    return value.trim() === '' ? null : value;
  } catch {
    return null;
  }
};

type ViableLanguage = {
  readonly view: VideoVersionView;
  readonly order: number;
};

const resolveLanguage = (
  language: Locale,
  asset: IntroVideoAsset,
  messages: Messages,
  playerNameTemplate: string,
  errorMessageTemplate: string,
  isSourceAvailable: (src: string) => boolean,
): ViableLanguage | OmissionReason => {
  const videoSrc = asset.videoSrc;

  if (!isVideoApproved(asset.approval) || !hasText(videoSrc)) {
    return 'assets-pending';
  }

  const poster = asset.poster;

  if (poster === null) {
    return 'poster-missing';
  }

  if (!isVideoApproved(poster.approval)) {
    return 'poster-unapproved';
  }

  if (!hasValidGeometry(poster)) {
    return 'poster-missing';
  }

  if (!hasText(asset.rights)) {
    return 'rights-missing';
  }

  const label = resolveMessage(messages, asset.labelKey);

  if (label === null) {
    return 'copy-key-missing';
  }

  if (!isSourceAvailable(videoSrc) || !isSourceAvailable(poster.src)) {
    return 'media-file-missing';
  }

  return {
    order: LANGUAGE_ORDER.indexOf(language),
    view: {
      language,
      label,
      videoSrc: toPublicAssetSrc(videoSrc),
      videoFormat: 'video/mp4',
      poster: {
        src: toPublicAssetSrc(poster.src),
        width: poster.width,
        height: poster.height,
        aspectRatio: poster.aspectRatio,
      },
      playerName: interpolateLanguage(playerNameTemplate, label),
      errorMessage: interpolateLanguage(errorMessageTemplate, label),
    },
  };
};

/**
 * Resolves the configuration to zero, one, or two viable language versions. The returned view never
 * forces both languages to exist. Any enabled-but-unviable language is omitted; when none remain the
 * section is omitted entirely.
 */
export const resolveVideoSection = ({
  config,
  copy,
  messages,
  isSourceAvailable = () => true,
}: ResolveVideoSectionInput): SectionAvailability => {
  if (!config.enabled) {
    return omitted('section-disabled');
  }

  if (!isVideoApproved(config.approval)) {
    return omitted('config-unapproved');
  }

  if (copy.status !== 'approved' || !hasText(copy.approvalReference)) {
    return omitted('copy-pending');
  }

  const heading = resolveMessage(messages, copy.headingKey);
  const languageGroupLabel = resolveMessage(messages, copy.languageGroupKey);
  const playerNameTemplate = resolveMessage(messages, copy.playerNameKey);
  const captionNotice = resolveMessage(messages, copy.captionNoticeKey);
  const errorMessageTemplate = resolveMessage(messages, copy.errorMessageKey);
  const retryLabel = resolveMessage(messages, copy.retryLabelKey);
  const otherVersionLabel = resolveMessage(messages, copy.otherVersionLabelKey);
  const supporting = resolveMessage(messages, copy.supportingKey);
  const versionLabelPrefix = resolveMessage(messages, copy.versionLabelPrefixKey);

  if (
    heading === null ||
    languageGroupLabel === null ||
    playerNameTemplate === null ||
    captionNotice === null ||
    errorMessageTemplate === null ||
    retryLabel === null ||
    otherVersionLabel === null
  ) {
    return omitted('copy-key-missing');
  }

  if (copy.supportingKey !== null && supporting === null) {
    return omitted('copy-key-missing');
  }

  if (copy.versionLabelPrefixKey !== null && versionLabelPrefix === null) {
    return omitted('copy-key-missing');
  }

  const viable: ViableLanguage[] = [];
  let firstReason: OmissionReason = 'no-viable-language';

  for (const language of LANGUAGE_ORDER) {
    const state = config.languages[language];

    if (!state.enabled) {
      continue;
    }

    if (state.asset === null) {
      firstReason = 'assets-pending';
      continue;
    }

    const result = resolveLanguage(
      language,
      state.asset,
      messages,
      playerNameTemplate,
      errorMessageTemplate,
      isSourceAvailable,
    );

    if (typeof result === 'string') {
      firstReason = result;
      continue;
    }

    viable.push(result);
  }

  if (viable.length === 0) {
    return omitted(firstReason);
  }

  const versions = viable
    .sort((left, right) => left.order - right.order)
    .map((entry) => entry.view);

  return {
    status: 'published',
    view: {
      heading,
      supporting,
      languageGroupLabel,
      versionLabelPrefix,
      captionNotice,
      retryLabel,
      otherVersionLabel,
      versions,
      showSelector: versions.length === 2,
    },
  };
};

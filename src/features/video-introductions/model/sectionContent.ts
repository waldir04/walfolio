import type { Locale, Messages, TranslationKey } from '@/shared/i18n/messages';
import { getMessage } from '@/shared/i18n/messages';

import type { IntroVideoAsset, IntroVideoRecord, PosterAsset } from './introVideos';
import { isVideoApproved, toPublicAssetSrc } from './introVideos';

/**
 * Copy record and publication resolver for the video section.
 *
 * Copy approval is separate from video approval so an approved recording cannot be published with
 * invented labels. The production record is `pending` with null keys; the resolver then omits the
 * section instead of rendering a raw key, an empty string, or provisional copy. Fixtures under
 * `src/test/` supply approved copy for tests only.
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
  readonly versions: Readonly<Record<Locale, VideoVersionView>>;
};

export type OmissionReason =
  | 'assets-pending'
  | 'invalid-pair'
  | 'poster-missing'
  | 'poster-unapproved'
  | 'rights-missing'
  | 'copy-pending'
  | 'copy-key-missing'
  | 'media-file-missing';

export type SectionAvailability =
  | { readonly status: 'omitted'; readonly reason: OmissionReason }
  | { readonly status: 'published'; readonly view: VideoSectionView };

export type ResolveVideoSectionInput = {
  readonly record: IntroVideoRecord;
  readonly copy: VideoSectionCopy;
  readonly messages: Messages;
  /**
   * Optional build-time knowledge that a source is unavailable. Filesystem existence is checked by
   * the contract test, not read from production code.
   */
  readonly isSourceAvailable?: (src: string) => boolean;
};

const omitted = (reason: OmissionReason): SectionAvailability => ({ status: 'omitted', reason });

const hasText = (value: string | null): value is string => value !== null && value.trim() !== '';

const hasValidGeometry = (poster: PosterAsset): boolean =>
  Number.isInteger(poster.width) &&
  poster.width > 0 &&
  Number.isInteger(poster.height) &&
  poster.height > 0 &&
  poster.aspectRatio.trim() !== '';

const hasValidPairShape = (record: IntroVideoRecord): boolean => {
  const assets: readonly IntroVideoAsset[] = [record.en, record.es];

  return (
    record.en.language === 'en' &&
    record.es.language === 'es' &&
    assets.every((asset) => asset.videoFormat === 'video/mp4') &&
    assets.every((asset) => asset.poster === null || hasValidGeometry(asset.poster))
  );
};

const interpolateLanguage = (template: string, label: string): string =>
  template.replaceAll('{language}', label);

/**
 * Resolves the section to `published` only when both versions, both posters, the rights note, and
 * every required copy key are approved and resolvable. Otherwise returns the first omission reason.
 */
export const resolveVideoSection = ({
  record,
  copy,
  messages,
  isSourceAvailable = () => true,
}: ResolveVideoSectionInput): SectionAvailability => {
  if (record.en === undefined || record.es === undefined) {
    return omitted('invalid-pair');
  }

  const enVideoSrc = record.en.videoSrc;
  const esVideoSrc = record.es.videoSrc;

  if (
    !isVideoApproved(record.en.approval) ||
    !isVideoApproved(record.es.approval) ||
    !hasText(enVideoSrc) ||
    !hasText(esVideoSrc)
  ) {
    return omitted('assets-pending');
  }

  if (!hasValidPairShape(record)) {
    return omitted('invalid-pair');
  }

  const enPoster = record.en.poster;
  const esPoster = record.es.poster;

  if (enPoster === null || esPoster === null) {
    return omitted('poster-missing');
  }

  if (!isVideoApproved(enPoster.approval) || !isVideoApproved(esPoster.approval)) {
    return omitted('poster-unapproved');
  }

  if (!hasText(record.en.rights) || !hasText(record.es.rights)) {
    return omitted('rights-missing');
  }

  if (copy.status !== 'approved' || !hasText(copy.approvalReference)) {
    return omitted('copy-pending');
  }

  const resolveMessage = (key: TranslationKey | null): string | null => {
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

  const heading = resolveMessage(copy.headingKey);
  const languageGroupLabel = resolveMessage(copy.languageGroupKey);
  const playerNameTemplate = resolveMessage(copy.playerNameKey);
  const captionNotice = resolveMessage(copy.captionNoticeKey);
  const errorMessageTemplate = resolveMessage(copy.errorMessageKey);
  const retryLabel = resolveMessage(copy.retryLabelKey);
  const otherVersionLabel = resolveMessage(copy.otherVersionLabelKey);
  const supporting = copy.supportingKey === null ? null : resolveMessage(copy.supportingKey);
  const versionLabelPrefix =
    copy.versionLabelPrefixKey === null ? null : resolveMessage(copy.versionLabelPrefixKey);
  const enLabel = resolveMessage(record.en.labelKey);
  const esLabel = resolveMessage(record.es.labelKey);

  if (
    heading === null ||
    languageGroupLabel === null ||
    playerNameTemplate === null ||
    captionNotice === null ||
    errorMessageTemplate === null ||
    retryLabel === null ||
    otherVersionLabel === null ||
    enLabel === null ||
    esLabel === null
  ) {
    return omitted('copy-key-missing');
  }

  if (copy.supportingKey !== null && supporting === null) {
    return omitted('copy-key-missing');
  }

  if (copy.versionLabelPrefixKey !== null && versionLabelPrefix === null) {
    return omitted('copy-key-missing');
  }

  if (
    !isSourceAvailable(enVideoSrc) ||
    !isSourceAvailable(esVideoSrc) ||
    !isSourceAvailable(enPoster.src) ||
    !isSourceAvailable(esPoster.src)
  ) {
    return omitted('media-file-missing');
  }

  const buildVersion = (
    language: Locale,
    label: string,
    videoSrc: string,
    poster: PosterAsset,
  ): VideoVersionView => ({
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
  });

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
      versions: {
        en: buildVersion('en', enLabel, enVideoSrc, enPoster),
        es: buildVersion('es', esLabel, esVideoSrc, esPoster),
      },
    },
  };
};

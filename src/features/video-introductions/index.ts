/**
 * Public API for the video introductions slice.
 *
 * The page section itself lives in `pages/home` and imports only this barrel. Fixtures are never
 * exported here and never reach production modules.
 */
export {
  INTRO_VIDEO_RIGHTS,
  isVideoApproved,
  pendingIntroVideos,
  toPublicAssetSrc,
} from './model/introVideos';
export type {
  Approval,
  ApprovedApproval,
  CaptionTrack,
  IntroVideoAsset,
  IntroVideoRecord,
  PendingApproval,
  PosterAsset,
  Transcript,
} from './model/introVideos';

export { videoConfiguration } from './model/videoConfig';
export type { LanguageVideoState, VideoConfiguration } from './model/videoConfig';

export { pendingVideoCopy, resolveVideoSection } from './model/sectionContent';
export type {
  ApprovedVideoCopy,
  OmissionReason,
  PendingVideoCopy,
  ResolveVideoSectionInput,
  SectionAvailability,
  VideoSectionCopy,
  VideoSectionView,
  VideoVersionView,
} from './model/sectionContent';

export { useVideoIntroductions } from './model/useVideoIntroductions';
export type {
  UseVideoIntroductionsInput,
  UseVideoIntroductionsResult,
} from './model/useVideoIntroductions';

export { VideoLanguageControl } from './ui/VideoLanguageControl';
export type { VideoLanguageControlProps } from './ui/VideoLanguageControl';
export { VideoPlayer } from './ui/VideoPlayer';
export type { VideoPlayerProps } from './ui/VideoPlayer';
export { useNearViewport } from './ui/useNearViewport';
export type { UseNearViewportResult } from './ui/useNearViewport';

import type { ReactElement } from 'react';

import {
  useVideoIntroductions,
  VideoLanguageControl,
  VideoPlayer,
  type VideoSectionView,
} from '@/features/video-introductions';
import { useLocale } from '@/shared/i18n/locale';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type VideoIntroductionsSectionProps = {
  readonly view: VideoSectionView;
};

/**
 * Conditional landing-page band between Wal Ecosystem and Contact. The site locale initializes the
 * selected version once; a manual choice then survives later locale changes and reselecting the
 * active version is a no-op. Each version renders as its own native player instance keyed by
 * language and retry attempt, so a switch always starts the other version paused at its beginning.
 */
export const VideoIntroductionsSection = ({
  view,
}: VideoIntroductionsSectionProps): ReactElement => {
  const { locale } = useLocale();
  const { language, errors, playerKey, selectLanguage, reportError, retry } = useVideoIntroductions(
    { initialLanguage: locale },
  );
  const version = view.versions[language];
  const otherLanguage = language === 'en' ? 'es' : 'en';

  return (
    <SectionShell id="video" labelledBy="video-heading" surface="light" topBoundary="straight">
      <SectionHeader
        headingId="video-heading"
        heading={view.heading}
        supporting={view.supporting}
        variant="split"
      />
      <div className="mt-(--space-7) flex flex-col gap-(--space-5)">
        <VideoLanguageControl
          groupLabel={view.languageGroupLabel}
          activeLanguage={language}
          labels={{
            en: view.versions.en.label,
            es: view.versions.es.label,
          }}
          onSelect={selectLanguage}
        />
        <p className="text-md font-nav text-navy-800">
          {view.versionLabelPrefix ? `${view.versionLabelPrefix}: ` : null}
          <span>{version.label}</span>
        </p>
        <VideoPlayer
          key={playerKey}
          version={version}
          captionTrack={null}
          captionNoticeId="video-caption-notice"
          showError={errors[language]}
          errorMessage={version.errorMessage}
          retryLabel={view.retryLabel}
          otherVersionLabel={view.otherVersionLabel}
          onError={() => reportError(language)}
          onRetry={() => retry(language)}
          onOtherVersion={() => selectLanguage(otherLanguage)}
        />
        <p id="video-caption-notice" className="text-sm text-text-muted">
          {view.captionNotice}
        </p>
      </div>
    </SectionShell>
  );
};

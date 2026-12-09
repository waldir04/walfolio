import type { ReactElement } from 'react';

import { RevealBoundary } from '@/features/section-motion';
import {
  useVideoIntroductions,
  VideoLanguageControl,
  VideoPlayer,
  type VideoSectionView,
} from '@/features/video-introductions';
import type { Locale } from '@/shared/i18n/messages';
import { useLocale } from '@/shared/i18n/locale';
import { SectionHeader } from '@/shared/ui/SectionHeader';
import { SectionShell } from '@/shared/ui/SectionShell';

export type VideoIntroductionsSectionProps = {
  readonly view: VideoSectionView;
};

/**
 * Conditional landing-page band between Wal Ecosystem and Contact. A single viable language renders
 * without a selector; two viable languages offer only those languages. The site locale initializes
 * the choice once, and a manual choice survives later locale changes.
 */
export const VideoIntroductionsSection = ({
  view,
}: VideoIntroductionsSectionProps): ReactElement => {
  const { locale } = useLocale();
  const initialLanguage: Locale =
    view.versions.find((version) => version.language === locale)?.language ??
    view.versions.at(0)?.language ??
    locale;
  const { language, errors, playerKey, selectLanguage, reportError, retry } = useVideoIntroductions(
    { initialLanguage },
  );
  const version =
    view.versions.find((candidate) => candidate.language === language) ?? view.versions.at(0);
  const otherVersion = view.versions.find((candidate) => candidate.language !== version?.language);

  if (version === undefined) {
    return <></>;
  }

  return (
    <SectionShell id="video" labelledBy="video-heading" surface="light" topBoundary="straight">
      <RevealBoundary sectionKey="video" recipe="section">
        <SectionHeader
          headingId="video-heading"
          heading={view.heading}
          supporting={view.supporting}
          variant="split"
        />
        <div className="mt-(--space-7) flex flex-col gap-(--space-5)">
          {view.showSelector ? (
            <VideoLanguageControl
              groupLabel={view.languageGroupLabel}
              activeLanguage={language}
              labels={{
                en: view.versions.find((candidate) => candidate.language === 'en')?.label ?? '',
                es: view.versions.find((candidate) => candidate.language === 'es')?.label ?? '',
              }}
              onSelect={selectLanguage}
            />
          ) : null}
          <p className="text-md font-nav text-navy-800">
            {view.versionLabelPrefix ? `${view.versionLabelPrefix}: ` : null}
            <span>{version.label}</span>
          </p>
          <VideoPlayer
            key={playerKey}
            version={version}
            captionTrack={null}
            captionNoticeId="video-caption-notice"
            showError={errors[version.language]}
            errorMessage={version.errorMessage}
            retryLabel={view.retryLabel}
            otherVersionLabel={view.otherVersionLabel}
            onError={() => reportError(version.language)}
            onRetry={() => retry(version.language)}
            {...(otherVersion === undefined
              ? {}
              : { onOtherVersion: () => selectLanguage(otherVersion.language) })}
          />
          <p id="video-caption-notice" className="text-sm text-text-muted">
            {view.captionNotice}
          </p>
        </div>
      </RevealBoundary>
    </SectionShell>
  );
};

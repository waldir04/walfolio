import type { MouseEventHandler, ReactElement } from 'react';

import { SectionMotionProvider } from '@/features/section-motion';
import type { LifeSectionView } from '@/features/life-outside-code';
import type { VideoSectionView } from '@/features/video-introductions';
import {
  SiteFooter,
  SiteHeader,
  SkipLink,
  type SiteFooterProps,
  type SiteHeaderProps,
} from '@/widgets/site-chrome';

import type { AboutSectionProps } from './sections/AboutSection';
import { AboutSection } from './sections/AboutSection';
import type { ContactSectionProps } from './sections/ContactSection';
import { ContactSection } from './sections/ContactSection';
import type { EcosystemSectionProps } from './sections/EcosystemSection';
import { EcosystemSection } from './sections/EcosystemSection';
import type { ExperienceSectionProps } from './sections/ExperienceSection';
import { ExperienceSection } from './sections/ExperienceSection';
import type { HeroSectionProps } from './sections/HeroSection';
import { HeroSection } from './sections/HeroSection';
import { LifeOutsideCodeSection } from './sections/LifeOutsideCodeSection';
import type { SkillsSectionProps } from './sections/SkillsSection';
import { SkillsSection } from './sections/SkillsSection';
import { VideoIntroductionsSection } from './sections/VideoIntroductionsSection';

/**
 * Presentational landing-page composition. It owns the D-013 order and the shared landmarks but
 * resolves no content, locale, or approval state, so production and a future development preview
 * can render the same structure from different view models.
 */
export type HomePageLayoutProps = {
  readonly header: Omit<SiteHeaderProps, 'onNavigate'>;
  readonly hero: Omit<HeroSectionProps, 'onNavigate'>;
  readonly skills: SkillsSectionProps;
  readonly about: AboutSectionProps;
  readonly experience: ExperienceSectionProps;
  readonly ecosystem: EcosystemSectionProps;
  readonly video: VideoSectionView | null;
  readonly life: LifeSectionView | null;
  readonly contact: Omit<ContactSectionProps, 'onNavigate'>;
  readonly footer: Omit<SiteFooterProps, 'onNavigate'>;
  readonly onNavigate: MouseEventHandler<HTMLAnchorElement>;
};

export const HomePageLayout = ({
  header,
  hero,
  skills,
  about,
  experience,
  ecosystem,
  video,
  life,
  contact,
  footer,
  onNavigate,
}: HomePageLayoutProps): ReactElement => (
  <>
    <SkipLink onNavigate={onNavigate} />
    <SiteHeader {...header} onNavigate={onNavigate} />
    <main id="main-content">
      <SectionMotionProvider>
        <HeroSection {...hero} onNavigate={onNavigate} />
        <SkillsSection {...skills} />
        <AboutSection {...about} />
        <ExperienceSection {...experience} />
        <EcosystemSection {...ecosystem} />
        {video === null ? null : <VideoIntroductionsSection view={video} />}
        {life === null ? null : <LifeOutsideCodeSection view={life} />}
        <ContactSection {...contact} onNavigate={onNavigate} />
      </SectionMotionProvider>
    </main>
    <SiteFooter {...footer} onNavigate={onNavigate} />
  </>
);

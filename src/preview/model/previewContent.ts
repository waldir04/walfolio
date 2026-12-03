import type { LifeSectionView } from '@/features/life-outside-code';
import type { VideoSectionView } from '@/features/video-introductions';
import type { CapabilityView, EmployerView, ProductView } from '@/pages/home/model/presenters';
import { resolveLink } from '@/pages/home/model/presenters';
import { navigation } from '@/pages/home/model/navigation';
import type { HomePageLayoutProps } from '@/pages/home/ui/HomePageLayout';
import { getUrlPair, pathForLocale } from '@/shared/config/site';
import { getMessage, type Locale, type Messages } from '@/shared/i18n/messages';
import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';

import aboutPhoto from '../assets/about-photo.svg?url';
import capabilityIcon from '../assets/capability-icon.svg?url';
import heroPortrait from '../assets/hero-portrait.svg?url';
import lifePhoto from '../assets/life-photo.svg?url';
import posterEn from '../assets/poster-en.svg?url';
import posterEs from '../assets/poster-es.svg?url';
import productWalday from '../assets/product-walday.svg?url';
import productWalplay from '../assets/product-walplay.svg?url';
import videoEn from '../assets/preview-en.mp4?url';
import videoEs from '../assets/preview-es.mp4?url';

import { previewCopy } from './previewCopy';

const previewAsset = (
  id: string,
  src: string,
  alt: string | null,
  aspectRatio: string,
  context: string,
  role: AssetView['role'] = 'meaningful',
): AssetView => ({
  id,
  role,
  source: 'preview',
  src,
  alt,
  aspectRatio,
  context,
});

const placeholderAction = (id: string, label: string): LinkView => ({
  id,
  label,
  href: '#contact',
  external: false,
  newContext: false,
});

/**
 * Builds the full landing-page view model from development-only placeholders. It does not read any
 * production pending record, approval state, or publication gate, and it never mutates them.
 */
export const resolvePreviewHome = ({
  locale,
  messages,
}: {
  readonly locale: Locale;
  readonly messages: Messages;
}): Omit<HomePageLayoutProps, 'onNavigate'> => {
  const copy = previewCopy[locale];

  const capabilities: readonly CapabilityView[] = copy.capabilities.map((item, index) => ({
    id: `preview-capability-${index + 1}`,
    title: item.title,
    description: item.description,
    icon: previewAsset(
      `preview-capability-icon-${index + 1}`,
      capabilityIcon,
      null,
      '1 / 1',
      'capability-icon',
      'decorative',
    ),
  }));

  const employers: readonly EmployerView[] = copy.employers.map((employer, employerIndex) => ({
    id: `preview-employer-${employerIndex + 1}`,
    organization: employer.organization,
    title: employer.title,
    dateRange: employer.dateRange,
    description: employer.description,
    technologies: employer.technologies,
    projects: employer.projects.map((project, projectIndex) => ({
      id: `preview-employer-${employerIndex + 1}-project-${projectIndex + 1}`,
      client: project.client,
      context: project.context,
      dateRange: project.dateRange,
      technologies: project.technologies,
      responsibilities: project.responsibilities,
      achievements: project.achievements.map((achievement, achievementIndex) => ({
        id: `preview-employer-${employerIndex + 1}-project-${projectIndex + 1}-achievement-${achievementIndex + 1}`,
        title: achievement.title,
        description: achievement.description,
      })),
    })),
    mark: null,
  }));

  const products: readonly ProductView[] = [
    {
      id: 'walday',
      name: getMessage(messages, 'ecosystem.products.walday.name'),
      description: copy.products[0]?.description ?? null,
      availability: null,
      reviewAvailabilityMarker: getMessage(messages, 'ecosystem.pendingState'),
      detailAction: {
        status: 'published',
        href: pathForLocale(getUrlPair('previewWalday'), locale),
        label: getMessage(messages, 'ecosystem.detailAction'),
      },
      visual: previewAsset(
        'preview-walday-visual',
        productWalday,
        null,
        '4 / 3',
        'product-visual',
        'decorative',
      ),
    },
    {
      id: 'walplay',
      name: getMessage(messages, 'ecosystem.products.walplay.name'),
      description: copy.products[1]?.description ?? null,
      availability: null,
      reviewAvailabilityMarker: getMessage(messages, 'ecosystem.pendingState'),
      detailAction: {
        status: 'published',
        href: pathForLocale(getUrlPair('previewWalplay'), locale),
        label: getMessage(messages, 'ecosystem.detailAction'),
      },
      visual: previewAsset(
        'preview-walplay-visual',
        productWalplay,
        null,
        '4 / 3',
        'product-visual',
        'decorative',
      ),
    },
  ];

  const video: VideoSectionView = {
    heading: copy.video.heading,
    supporting: copy.video.supporting,
    languageGroupLabel: copy.video.languageGroupLabel,
    versionLabelPrefix: copy.video.versionLabelPrefix,
    captionNotice: copy.video.captionNotice,
    retryLabel: copy.video.retryLabel,
    otherVersionLabel: copy.video.otherVersionLabel,
    versions: [
      {
        language: 'en',
        label: getMessage(messages, 'common.languages.en'),
        videoSrc: videoEn,
        videoFormat: 'video/mp4',
        poster: {
          src: posterEn,
          width: 960,
          height: 540,
          aspectRatio: '16 / 9',
        },
        playerName: copy.video.playerNameEn,
        errorMessage: copy.video.errorMessage,
      },
      {
        language: 'es',
        label: getMessage(messages, 'common.languages.es'),
        videoSrc: videoEs,
        videoFormat: 'video/mp4',
        poster: {
          src: posterEs,
          width: 960,
          height: 540,
          aspectRatio: '16 / 9',
        },
        playerName: copy.video.playerNameEs,
        errorMessage: copy.video.errorMessage,
      },
    ],
    showSelector: true,
  };

  const life: LifeSectionView = {
    heading: getMessage(messages, 'life.heading'),
    body: getMessage(messages, 'life.body'),
    image: previewAsset(
      'preview-life-photo',
      lifePhoto,
      'Life Outside Code photo placeholder, pending owner approval',
      '4 / 3',
      'life',
    ),
  };

  return {
    header: {
      brand: resolveLink(navigation.brand, messages),
      links: navigation.header.map((target) => resolveLink(target, messages)),
      contactCta: resolveLink(navigation.headerContact, messages),
      navLabel: getMessage(messages, 'header.navLabel'),
      menuLabels: {
        open: getMessage(messages, 'header.menuOpen'),
        close: getMessage(messages, 'header.menuClose'),
        dialogLabel: getMessage(messages, 'header.menuLabel'),
      },
    },
    hero: {
      headline: getMessage(messages, 'hero.headline'),
      headlineProvisional: true,
      eyebrow: null,
      paragraph: copy.heroParagraph,
      primary: resolveLink(navigation.heroPrimary, messages),
      secondary: resolveLink(navigation.heroSecondary, messages),
      portrait: previewAsset(
        'preview-hero-portrait',
        heroPortrait,
        'Hero portrait placeholder, pending owner approval',
        '3 / 4',
        'hero-portrait',
      ),
    },
    skills: {
      heading: getMessage(messages, 'skills.heading'),
      eyebrow: null,
      supporting: null,
      items: capabilities,
      pendingIds: [],
    },
    about: {
      heading: getMessage(messages, 'about.heading'),
      body: copy.aboutBody,
      photo: previewAsset(
        'preview-about-photo',
        aboutPhoto,
        'About photo placeholder, pending owner approval',
        '1 / 1',
        'about-photo',
      ),
    },
    experience: {
      heading: getMessage(messages, 'experience.heading'),
      supporting: null,
      employers,
      pendingIds: [],
    },
    ecosystem: {
      heading: getMessage(messages, 'ecosystem.heading'),
      supporting: null,
      products,
    },
    video,
    life,
    contact: {
      heading: getMessage(messages, 'contact.heading'),
      invitation: copy.contactInvitation,
      actions: copy.contactActions.map((label, index) =>
        placeholderAction(`preview-contact-action-${index + 1}`, label),
      ),
    },
    footer: {
      brand: getMessage(messages, 'header.brand'),
      line: copy.footerLine,
      explore: navigation.footerExplore.map((target) => resolveLink(target, messages)),
      connect: copy.footerConnect.map((label, index) =>
        placeholderAction(`preview-footer-connect-${index + 1}`, label),
      ),
      legal: null,
      labels: {
        explore: getMessage(messages, 'footer.explore'),
        connect: getMessage(messages, 'footer.connect'),
      },
    },
  };
};

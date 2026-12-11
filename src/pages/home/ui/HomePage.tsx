import type { ReactElement } from 'react';

import {
  approvedLifeContent,
  approvedLifeImage,
  resolveLifeSection,
} from '@/features/life-outside-code';
import {
  pendingVideoCopy,
  resolveVideoSection,
  videoConfiguration,
} from '@/features/video-introductions';
import { useAnchorFocus } from '@/features/site-navigation';
import { getMessage } from '@/shared/i18n/messages';
import { useLocale } from '@/shared/i18n/locale';
import { formatCopyright } from '@/shared/lib/copyright';
import { splitParagraphs } from '@/shared/lib/paragraphs';
import type { AssetView } from '@/shared/ui/AssetSlot';

import {
  assets,
  capabilityEntries,
  contactDestinations,
  developmentTools,
  employerEntries,
  isApproved,
  productEntries,
  type AssetRef,
} from '../model/content';
import { navigation } from '../model/navigation';
import {
  resolveAssetView,
  resolveLink,
  toCapabilityViews,
  toContactViews,
  toEmployerViews,
  toProductViews,
} from '../model/presenters';

import { HomePageLayout } from './HomePageLayout';

/**
 * Landing-page resolver: builds the view model from the typed, approval-gated records and hands it
 * to `HomePageLayout`. Production omits any pending copy, facts, states, imagery, destinations, and
 * review markers; the layout owns the D-013 section order and landmarks.
 */
export const HomePage = (): ReactElement => {
  const { messages, locale, languageLinks } = useLocale();
  const { handleClick } = useAnchorFocus();

  const assetView = (ref: AssetRef): AssetView =>
    resolveAssetView(ref, assets, messages, locale) ?? {
      id: ref.id,
      role: 'decorative',
      source: 'pending',
      src: null,
      alt: null,
      aspectRatio: '1 / 1',
      context: 'decoration',
    };

  const header = {
    brand: resolveLink(navigation.brand, messages),
    links: navigation.header.map((target) => resolveLink(target, messages)),
    contactCta: resolveLink(navigation.headerContact, messages),
    navLabel: getMessage(messages, 'header.navLabel'),
    menuLabels: {
      open: getMessage(messages, 'header.menuOpen'),
      close: getMessage(messages, 'header.menuClose'),
      dialogLabel: getMessage(messages, 'header.menuLabel'),
    },
    ...(languageLinks === undefined ? {} : { languageLinks }),
  };

  const hero = {
    headline: getMessage(messages, 'hero.headline'),
    paragraphs: splitParagraphs(getMessage(messages, 'hero.body')),
    primary: resolveLink(navigation.heroPrimary, messages),
    secondary: resolveLink(navigation.heroSecondary, messages),
    github: resolveLink(navigation.heroGithub, messages),
    portrait: assetView({ id: 'asset-hero-portrait' }),
  };

  const skills = {
    heading: getMessage(messages, 'skills.heading'),
    eyebrow: null,
    supporting: null,
    items: toCapabilityViews(capabilityEntries, messages),
    tools: isApproved(developmentTools.approval)
      ? {
          heading: getMessage(messages, developmentTools.headingKey),
          description: getMessage(messages, developmentTools.descriptionKey),
          technologies: developmentTools.technologies,
        }
      : null,
  };

  const about = {
    heading: getMessage(messages, 'about.heading'),
    paragraphs: splitParagraphs(getMessage(messages, 'about.body')),
    photo: assetView({ id: 'asset-about-photo' }),
  };

  const experience = {
    heading: getMessage(messages, 'experience.heading'),
    supporting: null,
    employers: toEmployerViews(employerEntries, messages, locale, assets),
  };

  const ecosystem = {
    heading: getMessage(messages, 'ecosystem.heading'),
    supporting: null,
    products: toProductViews(productEntries, messages, assets, locale),
  };

  const videoSection = resolveVideoSection({
    config: videoConfiguration,
    copy: pendingVideoCopy,
    messages,
  });

  const lifeSection = resolveLifeSection({
    content: approvedLifeContent,
    image: approvedLifeImage,
    messages,
  });

  const contactView = toContactViews(contactDestinations, messages);

  const contact = {
    heading: getMessage(messages, 'contact.heading'),
    invitation: getMessage(messages, 'contact.invitation'),
    primaryActions: contactView.primary,
    complementaryActions: contactView.complementary,
  };

  const footer = {
    brand: getMessage(messages, 'footer.brand'),
    line: null,
    explore: navigation.footerExplore.map((target) => resolveLink(target, messages)),
    connect: navigation.footerConnect.map((target) => resolveLink(target, messages)),
    legal: formatCopyright(getMessage(messages, 'footer.copyright'), new Date().getFullYear()),
    labels: {
      explore: getMessage(messages, 'footer.explore'),
      connect: getMessage(messages, 'footer.connect'),
    },
  };

  return (
    <HomePageLayout
      header={header}
      hero={hero}
      skills={skills}
      about={about}
      experience={experience}
      ecosystem={ecosystem}
      video={videoSection.status === 'published' ? videoSection.view : null}
      life={lifeSection.status === 'published' ? lifeSection.view : null}
      contact={contact}
      footer={footer}
      onNavigate={handleClick}
    />
  );
};

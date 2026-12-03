import type { ReactElement } from 'react';

import {
  absentLifeImage,
  approvedLifeContent,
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
import type { AssetView } from '@/shared/ui/AssetSlot';

import {
  assets,
  capabilityEntries,
  contactDestinations,
  employerEntries,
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

const assetView = (ref: AssetRef): AssetView =>
  resolveAssetView(ref, assets) ?? {
    id: ref.id,
    role: 'decorative',
    source: 'pending',
    src: null,
    alt: null,
    aspectRatio: '1 / 1',
    context: 'decoration',
  };

/**
 * Landing-page resolver: builds the view model from the typed, approval-gated records and hands it
 * to `HomePageLayout`. Production omits pending copy, facts, states, imagery, destinations, and
 * review markers; the layout owns the D-013 section order and landmarks.
 */
export const HomePage = (): ReactElement => {
  const { messages, locale, languageLinks } = useLocale();
  const { handleClick } = useAnchorFocus();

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
    headlineProvisional: true,
    eyebrow: null,
    paragraph: null,
    primary: resolveLink(navigation.heroPrimary, messages),
    secondary: resolveLink(navigation.heroSecondary, messages),
    portrait: assetView({ id: 'asset-hero-portrait' }),
  };

  const skills = {
    heading: getMessage(messages, 'skills.heading'),
    eyebrow: null,
    supporting: null,
    items: toCapabilityViews(capabilityEntries, messages, assets),
    pendingIds: [],
  };

  const about = {
    heading: getMessage(messages, 'about.heading'),
    body: null,
    photo: assetView({ id: 'asset-about-photo' }),
  };

  const experience = {
    heading: getMessage(messages, 'experience.heading'),
    supporting: null,
    employers: toEmployerViews(employerEntries, messages, locale, assets),
    pendingIds: [],
  };

  const ecosystem = {
    heading: getMessage(messages, 'ecosystem.heading'),
    supporting: null,
    products: toProductViews(productEntries, messages, assets),
  };

  const videoSection = resolveVideoSection({
    config: videoConfiguration,
    copy: pendingVideoCopy,
    messages,
  });

  const lifeSection = resolveLifeSection({
    content: approvedLifeContent,
    image: absentLifeImage,
    messages,
  });

  const contact = {
    heading: getMessage(messages, 'contact.heading'),
    invitation: null,
    actions: toContactViews(contactDestinations, messages),
  };

  const footer = {
    brand: getMessage(messages, 'header.brand'),
    line: null,
    explore: navigation.footerExplore.map((target) => resolveLink(target, messages)),
    connect: toContactViews(contactDestinations, messages),
    legal: null,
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

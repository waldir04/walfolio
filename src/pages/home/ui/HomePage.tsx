import type { MouseEventHandler, ReactElement } from 'react';

import { useAnchorFocus } from '@/features/site-navigation';
import { getMessage } from '@/shared/i18n/messages';
import { useLocale } from '@/shared/i18n/locale';
import type { AssetView } from '@/shared/ui/AssetSlot';

import {
  assets,
  capabilityEntries,
  contactDestinations,
  productEntries,
  roleEntries,
  type AssetRef,
} from '../model/content';
import { navigation } from '../model/navigation';
import {
  pendingCapabilityIds,
  pendingProductIds,
  pendingRoleIds,
  resolveAssetView,
  resolveLink,
  toCapabilityViews,
  toContactViews,
  toProductViews,
  toRoleViews,
} from '../model/presenters';

import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { EcosystemSection } from './sections/EcosystemSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { SiteFooter } from './sections/SiteFooter';
import { SiteHeader } from './sections/SiteHeader';
import { SkillsSection } from './sections/SkillsSection';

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
 * Landing page composition: skip link, header, one `main` with the six content sections in order,
 * and the footer. Content is resolved from the typed, approval-gated records; pending copy and
 * assets render as clearly marked development markers.
 */
export const HomePage = (): ReactElement => {
  const { messages, locale } = useLocale();
  const { handleClick } = useAnchorFocus();

  const brand = resolveLink(navigation.brand, messages);
  const links = navigation.header.map((target) => resolveLink(target, messages));
  const contactCta = resolveLink(navigation.headerContact, messages);
  const heroPrimary = resolveLink(navigation.heroPrimary, messages);
  const heroSecondary = resolveLink(navigation.heroSecondary, messages);
  const footerExplore = navigation.footerExplore.map((target) => resolveLink(target, messages));
  const footerConnect = navigation.footerConnect.map((target) => resolveLink(target, messages));

  const capabilities = toCapabilityViews(capabilityEntries, messages, assets);
  const roles = toRoleViews(roleEntries, messages, locale, assets);
  const products = toProductViews(productEntries, messages, assets);
  const contacts = toContactViews(contactDestinations, messages);

  const onNavigate: MouseEventHandler<HTMLAnchorElement> = (event) => handleClick(event);

  return (
    <>
      <a
        href="#main-content"
        onClick={handleClick}
        className="sr-only focus:not-sr-only focus:fixed focus:left-(--space-2) focus:top-(--space-2) focus:z-50 focus:rounded-button focus:bg-white focus:px-(--space-4) focus:py-(--space-2) focus:font-nav focus:text-navy-800"
      >
        {getMessage(messages, 'common.skipToContent')}
      </a>
      <SiteHeader
        brand={brand}
        links={links}
        contactCta={contactCta}
        navLabel={getMessage(messages, 'header.navLabel')}
        menuLabels={{
          open: getMessage(messages, 'header.menuOpen'),
          close: getMessage(messages, 'header.menuClose'),
        }}
        onNavigate={onNavigate}
      />
      <main id="main-content">
        <HeroSection
          headline={getMessage(messages, 'hero.headline')}
          headlineProvisional
          eyebrow={null}
          paragraph={null}
          primary={heroPrimary}
          secondary={heroSecondary}
          portrait={assetView({ id: 'asset-hero-portrait' })}
          brush={resolveAssetView({ id: 'asset-hero-brush' }, assets)}
          onNavigate={onNavigate}
        />
        <SkillsSection
          heading={getMessage(messages, 'skills.heading')}
          eyebrow={null}
          supporting={null}
          items={capabilities}
          pendingIds={pendingCapabilityIds(capabilityEntries)}
        />
        <AboutSection
          heading={getMessage(messages, 'about.heading')}
          body={null}
          photo={assetView({ id: 'asset-about-photo' })}
        />
        <ExperienceSection
          heading={getMessage(messages, 'experience.heading')}
          supporting={null}
          roles={roles}
          pendingIds={pendingRoleIds(roleEntries)}
          photo={assetView({ id: 'asset-experience-photo' })}
        />
        <EcosystemSection
          heading={getMessage(messages, 'ecosystem.heading')}
          supporting={null}
          products={products}
          pendingIds={pendingProductIds(productEntries)}
        />
        <ContactSection
          heading={getMessage(messages, 'contact.heading')}
          invitation={null}
          actions={contacts}
          onNavigate={onNavigate}
        />
      </main>
      <SiteFooter
        brand={getMessage(messages, 'header.brand')}
        line={null}
        linePending
        explore={footerExplore}
        connect={footerConnect}
        legal={null}
        labels={{
          explore: getMessage(messages, 'footer.explore'),
          connect: getMessage(messages, 'footer.connect'),
        }}
        onNavigate={onNavigate}
      />
    </>
  );
};

import type { MouseEventHandler, ReactElement } from 'react';

import {
  getProduct,
  getPublishedSibling,
  products,
  type EvidenceRecord,
  type ProductId,
  type ProductIdentity,
} from '@/entities/product';
import { getMessage } from '@/shared/i18n/messages';
import { useMessages } from '@/shared/i18n/locale';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { productChromeNavigation, SkipLink, SiteFooter, SiteHeader } from '@/widgets/site-chrome';

import { productContent, productEvidence, type ProductDetailContent } from '../model/content';
import {
  toBackLink,
  toCapabilityGroups,
  toIntroductionView,
  toOverviewText,
  toProcessViews,
  toProjectLinkViews,
  toTechnicalGroups,
} from '../model/presenters';

import { ProductFeatures } from './sections/ProductFeatures';
import { ProductHero } from './sections/ProductHero';
import { ProductLinks } from './sections/ProductLinks';
import { ProductOverview } from './sections/ProductOverview';
import { ProductProcess } from './sections/ProductProcess';
import { ProductSiblingNav } from './sections/ProductSiblingNav';
import { ProductTechnical } from './sections/ProductTechnical';

export type ProductPageProps = {
  readonly productId?: ProductId;
  /** Approved fixture overrides for tests; production entries pass `productId`. */
  readonly product?: ProductIdentity;
  readonly content?: ProductDetailContent;
  readonly evidence?: readonly EvidenceRecord[];
  readonly catalog?: readonly ProductIdentity[];
};

const chrome = productChromeNavigation;

const noopNavigate: MouseEventHandler<HTMLAnchorElement> = () => undefined;

/**
 * One reusable product template: shared chrome, an introduction, conditional approved regions in
 * order, sibling navigation only when the sibling is published, and the shared footer. Product
 * pages never install the landing anchor-focus handler; links navigate normally.
 */
export const ProductPage = ({
  productId = 'walday',
  product,
  content,
  evidence,
  catalog,
}: ProductPageProps): ReactElement => {
  const messages = useMessages();
  const resolvedProduct = product ?? getProduct(productId);
  const resolvedContent = content ?? productContent[resolvedProduct.id];
  const resolvedEvidence = evidence ?? productEvidence;
  const resolvedCatalog = catalog ?? products;

  const introduction = toIntroductionView(resolvedProduct, resolvedContent, messages);
  const overview = toOverviewText(resolvedContent, messages);
  const capabilityGroups = toCapabilityGroups(resolvedContent, messages, resolvedEvidence);
  const technicalGroups = toTechnicalGroups(resolvedContent, messages, resolvedEvidence);
  const processItems = toProcessViews(resolvedContent, messages, resolvedEvidence);
  const projectLinks = toProjectLinkViews(resolvedContent, messages);

  const sibling = getPublishedSibling(resolvedProduct.id, resolvedCatalog);
  const siblingLink: LinkView | null =
    sibling === null
      ? null
      : {
          id: 'product-sibling',
          label: getMessage(messages, sibling.nameKey),
          href: sibling.path,
          external: false,
          newContext: false,
        };

  const brandLink: LinkView = {
    id: chrome.brand.id,
    label: getMessage(messages, chrome.brand.labelKey),
    href: chrome.brand.href,
    external: false,
    newContext: false,
  };
  const headerLinks = chrome.header.map((target) => ({
    id: target.id,
    label: getMessage(messages, target.labelKey),
    href: target.href,
    external: false,
    newContext: false,
  }));
  const contactCta: LinkView = {
    id: chrome.headerContact.id,
    label: getMessage(messages, chrome.headerContact.labelKey),
    href: chrome.headerContact.href,
    external: false,
    newContext: false,
  };
  const footerExplore = chrome.footerExplore.map((target) => ({
    id: target.id,
    label: getMessage(messages, target.labelKey),
    href: target.href,
    external: false,
    newContext: false,
  }));

  return (
    <>
      <SkipLink />
      <SiteHeader
        brand={brandLink}
        links={headerLinks}
        contactCta={contactCta}
        navLabel={getMessage(messages, 'header.navLabel')}
        menuLabels={{
          open: getMessage(messages, 'header.menuOpen'),
          close: getMessage(messages, 'header.menuClose'),
          dialogLabel: getMessage(messages, 'header.menuLabel'),
        }}
        onNavigate={noopNavigate}
      />
      <main id="main-content">
        <ProductHero
          view={introduction}
          backLink={toBackLink(messages)}
          onNavigate={noopNavigate}
        />
        {overview !== null ? (
          <ProductOverview
            heading={getMessage(messages, 'product.overviewHeading')}
            body={overview}
          />
        ) : null}
        {capabilityGroups.length > 0 ? (
          <ProductFeatures
            heading={getMessage(messages, 'product.featuresHeading')}
            groups={capabilityGroups}
          />
        ) : null}
        {technicalGroups.length > 0 ? (
          <ProductTechnical
            heading={getMessage(messages, 'product.technicalHeading')}
            groups={technicalGroups}
          />
        ) : null}
        {processItems.length > 0 ? (
          <ProductProcess
            heading={getMessage(messages, 'product.processHeading')}
            items={processItems}
          />
        ) : null}
        {projectLinks.length > 0 ? (
          <ProductLinks
            heading={getMessage(messages, 'product.linksHeading')}
            links={projectLinks}
          />
        ) : null}
        {siblingLink !== null ? (
          <ProductSiblingNav
            heading={getMessage(messages, 'product.siblingHeading')}
            link={siblingLink}
          />
        ) : null}
      </main>
      <SiteFooter
        brand={getMessage(messages, 'header.brand')}
        line={null}
        explore={footerExplore}
        connect={[]}
        legal={null}
        labels={{
          explore: getMessage(messages, 'footer.explore'),
          connect: getMessage(messages, 'footer.connect'),
        }}
        onNavigate={noopNavigate}
      />
    </>
  );
};

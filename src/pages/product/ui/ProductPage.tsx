import type { MouseEventHandler, ReactElement } from 'react';

import type { EvidenceRecord, ProductId, ProductIdentity } from '@/entities/product';
import { SectionMotionProvider } from '@/features/section-motion';
import { getMessage } from '@/shared/i18n/messages';
import { useLocale } from '@/shared/i18n/locale';
import { SkipLink, SiteFooter, SiteHeader } from '@/widgets/site-chrome';

import type { ProductDetailContent } from '../model/content';
import { resolveProductionPageView, type ProductPageView } from '../model/pageView';
import type { IntroductionView } from '../model/presenters';

import { ProductFeatures } from './sections/ProductFeatures';
import { ProductGallerySection } from './sections/ProductGallerySection';
import { ProductHero } from './sections/ProductHero';
import { ProductLinks } from './sections/ProductLinks';
import { ProductOverview } from './sections/ProductOverview';
import { ProductProcess } from './sections/ProductProcess';
import { ProductSiblingNav } from './sections/ProductSiblingNav';
import { ProductTechnical } from './sections/ProductTechnical';

export type ProductPageProps = {
  /** A resolved view from the production or preview resolver. Preferred. */
  readonly view?: ProductPageView;
  readonly productId?: ProductId;
  /** Approved fixture overrides for tests; production entries pass a resolved view. */
  readonly product?: ProductIdentity;
  readonly content?: ProductDetailContent;
  readonly evidence?: readonly EvidenceRecord[];
  readonly catalog?: readonly ProductIdentity[];
};

const noopNavigate: MouseEventHandler<HTMLAnchorElement> = () => undefined;

const toIntroduction = (view: ProductPageView): IntroductionView => ({
  name: view.name,
  status: view.status,
  description: view.description,
  problem: view.problem,
  audience: view.audience,
  media: view.media,
});

/**
 * The single product-page renderer. Production and preview each supply a resolved
 * `ProductPageView`; this component resolves no approval state and branches on no product id.
 * Conditional sections are omitted entirely when their resolved value is empty.
 */
export const ProductPage = ({
  view: suppliedView,
  productId = 'walday',
  product,
  content,
  evidence,
  catalog,
}: ProductPageProps): ReactElement => {
  const { locale, messages } = useLocale();
  const view =
    suppliedView ??
    resolveProductionPageView({
      messages,
      locale,
      productId,
      ...(product === undefined ? {} : { product }),
      ...(content === undefined ? {} : { content }),
      ...(evidence === undefined ? {} : { evidence }),
      ...(catalog === undefined ? {} : { catalog }),
    });

  const chrome = view.chrome;

  return (
    <>
      <SkipLink />
      <SiteHeader
        brand={chrome.brand}
        links={chrome.header}
        contactCta={chrome.contactCta}
        navLabel={chrome.navLabel}
        menuLabels={chrome.menuLabels}
        languageLinks={view.languageLinks}
        onNavigate={noopNavigate}
      />
      <main id="main-content">
        <SectionMotionProvider>
          <ProductHero
            view={toIntroduction(view)}
            backLink={view.backLink}
            onNavigate={noopNavigate}
            reviewStatus={view.reviewStatus}
          />
          {view.overview !== null ? (
            <ProductOverview
              heading={getMessage(messages, 'product.overviewHeading')}
              body={view.overview}
            />
          ) : null}
          <ProductGallerySection
            heading={getMessage(messages, 'product.galleryHeading')}
            view={view.gallery}
          />
          {view.capabilities.length > 0 ? (
            <ProductFeatures
              heading={getMessage(messages, 'product.featuresHeading')}
              groups={view.capabilities}
            />
          ) : null}
          {view.technical.length > 0 ? (
            <ProductTechnical
              heading={getMessage(messages, 'product.technicalHeading')}
              groups={view.technical}
              architecture={view.architecture}
            />
          ) : null}
          {view.process.length > 0 ? (
            <ProductProcess
              heading={getMessage(messages, 'product.processHeading')}
              intro={view.processIntro}
              items={view.process}
            />
          ) : null}
          {view.links.length > 0 ? (
            <ProductLinks
              heading={getMessage(messages, 'product.linksHeading')}
              links={view.links}
            />
          ) : null}
          {view.ecosystem !== null || view.sibling !== null ? (
            <ProductSiblingNav
              heading={getMessage(messages, 'product.siblingHeading')}
              ecosystem={view.ecosystem}
              link={view.sibling}
            />
          ) : null}
        </SectionMotionProvider>
      </main>
      <SiteFooter
        brand={chrome.footerBrand}
        line={chrome.footerLine}
        explore={chrome.footerExplore}
        connect={chrome.footerConnect}
        legal={chrome.footerLegal}
        labels={chrome.footerLabels}
        onNavigate={noopNavigate}
      />
    </>
  );
};

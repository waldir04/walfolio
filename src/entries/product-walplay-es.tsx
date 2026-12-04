import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
import { ProductPage } from '@/pages/product';
import { resolveProductionPageView } from '@/pages/product/model/pageView';
import { getUrlPair, languageLinksFor, pageMetadata } from '@/shared/config/site';
import { resolveMessages } from '@/shared/i18n/es';
import '@/app/styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

const locale = 'es';
const messages = resolveMessages(locale);
const view = resolveProductionPageView({ productId: 'walplay', locale, messages });

createRoot(rootElement).render(
  <StrictMode>
    <App
      page={<ProductPage view={view} />}
      metadata={pageMetadata.walplayEs}
      initialLocale={locale}
      languageLinks={languageLinksFor(getUrlPair('walplay'))}
    />
  </StrictMode>,
);

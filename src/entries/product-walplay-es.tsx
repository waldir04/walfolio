import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
import { ProductPage } from '@/pages/product';
import { getUrlPair, languageLinksFor, pageMetadata } from '@/shared/config/site';
import '@/app/styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

const locale = 'es';

createRoot(rootElement).render(
  <StrictMode>
    <App
      page={<ProductPage productId="walplay" />}
      metadata={pageMetadata.walplayEs}
      initialLocale={locale}
      languageLinks={languageLinksFor(getUrlPair('walplay'))}
    />
  </StrictMode>,
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
import { getUrlPair, languageLinksFor } from '@/shared/config/site';
import '@/app/styles/global.css';

import { previewMetadataFor } from '../config';
import { previewCatalogues } from '../i18n';
import { PreviewProductPage } from '../ui/PreviewProductPage';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

const locale = 'en';
const pairId = 'previewWalplay';

createRoot(rootElement).render(
  <StrictMode>
    <App
      page={<PreviewProductPage productId="walplay" />}
      metadata={previewMetadataFor(pairId, locale)}
      initialLocale={locale}
      languageLinks={languageLinksFor(getUrlPair(pairId))}
      overridesByLocale={previewCatalogues}
    />
  </StrictMode>,
);

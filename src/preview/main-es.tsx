import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
import { getUrlPair, languageLinksFor } from '@/shared/config/site';
import '@/app/styles/global.css';

import { previewMetadata } from './config';
import { previewCatalogues } from './i18n';
import { PreviewHomePage } from './ui/PreviewHomePage';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App
      page={<PreviewHomePage />}
      metadata={previewMetadata}
      initialLocale="es"
      languageLinks={languageLinksFor(getUrlPair('previewHome'))}
      overridesByLocale={previewCatalogues}
    />
  </StrictMode>,
);

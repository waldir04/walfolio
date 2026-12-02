import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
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
      overridesByLocale={previewCatalogues}
    />
  </StrictMode>,
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
import { HomePage } from '@/pages/home';
import { getUrlPair, languageLinksFor, pageMetadata } from '@/shared/config/site';
import '@/app/styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App
      page={<HomePage />}
      metadata={pageMetadata.homeEs}
      initialLocale="es"
      languageLinks={languageLinksFor(getUrlPair('home'))}
    />
  </StrictMode>,
);

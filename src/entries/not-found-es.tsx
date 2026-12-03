import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from '@/app/App';
import { NotFoundPage } from '@/pages/not-found';
import { getUrlPair, languageLinksFor, pageMetadata } from '@/shared/config/site';
import '@/app/styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App
      page={<NotFoundPage locale="es" />}
      metadata={pageMetadata.notFoundEs}
      initialLocale="es"
      languageLinks={languageLinksFor(getUrlPair('notFound'))}
    />
  </StrictMode>,
);

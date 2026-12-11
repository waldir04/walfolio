import type { ReactElement } from 'react';

import { useAnchorFocus } from '@/features/site-navigation';
import { HomePageLayout } from '@/pages/home/ui/HomePageLayout';
import { useLocale } from '@/shared/i18n/locale';

import { resolvePreviewHome } from '../model/previewContent';

import { PreviewBanner } from './PreviewBanner';

/**
 * Development-only landing page. It reuses the production layout and navigation handler but
 * supplies a fully provisional view model; no production approval or publication gate is read.
 */
export const PreviewHomePage = (): ReactElement => {
  const { locale, messages } = useLocale();
  const { handleClick } = useAnchorFocus();
  const content = resolvePreviewHome({ locale, messages });

  return (
    <>
      <PreviewBanner />
      <HomePageLayout {...content} onNavigate={handleClick} />
    </>
  );
};

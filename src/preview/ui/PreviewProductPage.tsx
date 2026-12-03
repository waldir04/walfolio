import type { ReactElement } from 'react';

import type { ProductId } from '@/entities/product';
import { ProductPage } from '@/pages/product';
import { useLocale } from '@/shared/i18n/locale';

import { resolvePreviewProductPage } from '../model/previewProductPage';

import { PreviewBanner } from './PreviewBanner';

export type PreviewProductPageProps = {
  readonly productId: ProductId;
};

/**
 * Development Review Mode product page: the persistent provisional banner above the shared
 * production page foundation, driven entirely by preview content and assets.
 */
export const PreviewProductPage = ({ productId }: PreviewProductPageProps): ReactElement => {
  const { locale, messages } = useLocale();
  const view = resolvePreviewProductPage({ productId, locale, messages });

  return (
    <>
      <PreviewBanner />
      <ProductPage view={view} />
    </>
  );
};

import type { ReactElement } from 'react';

import { Container } from '@/shared/ui/Container';

/**
 * Persistent development-only notice. It is not part of the landing-page view model and contains
 * no approved content, no links, and no controls.
 */
export const PreviewBanner = (): ReactElement => (
  <aside
    aria-label="Development preview notice"
    data-preview-banner="true"
    className="bg-magenta-accent py-(--space-3) text-white"
  >
    <Container>
      <p className="text-sm">
        Development preview — provisional content and media. Not approved; excluded from the
        production build.
      </p>
      <p className="text-sm" lang="es">
        Vista previa de desarrollo — contenido y medios provisionales. No aprobado; excluido del
        build de producción.
      </p>
    </Container>
  </aside>
);

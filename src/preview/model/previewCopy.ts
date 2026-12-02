import type { Locale } from '@/shared/i18n/messages';

/**
 * Clearly provisional body copy for layout review. It contains no owner facts, metrics,
 * organizations, dates, technologies, or product capabilities. Every string is a placeholder and
 * lives only in the development-preview graph.
 */
export type PreviewCapabilityCopy = {
  readonly title: string;
  readonly description: string;
};

export type PreviewRoleCopy = {
  readonly organization: string;
  readonly title: string;
  readonly dateRange: string;
  readonly description: string;
};

export type PreviewProductCopy = {
  readonly description: string;
  readonly status: string;
};

export type PreviewVideoCopy = {
  readonly heading: string;
  readonly supporting: string;
  readonly languageGroupLabel: string;
  readonly versionLabelPrefix: string;
  readonly captionNotice: string;
  readonly errorMessage: string;
  readonly retryLabel: string;
  readonly otherVersionLabel: string;
  readonly playerNameEn: string;
  readonly playerNameEs: string;
};

export type PreviewCopy = {
  readonly heroParagraph: string;
  readonly aboutBody: string;
  readonly contactInvitation: string;
  readonly footerLine: string;
  readonly capabilities: readonly PreviewCapabilityCopy[];
  readonly roles: readonly PreviewRoleCopy[];
  readonly products: readonly PreviewProductCopy[];
  readonly contactActions: readonly string[];
  readonly footerConnect: readonly string[];
  readonly video: PreviewVideoCopy;
};

export const previewCopy: Readonly<Record<Locale, PreviewCopy>> = {
  en: {
    heroParagraph:
      'Development preview placeholder for the hero paragraph. Final copy is pending owner approval.',
    aboutBody:
      'Development preview placeholder for the About Me text. No professional claims are included; final copy is pending owner approval.',
    contactInvitation:
      'Development preview placeholder for the contact invitation. Final copy and destinations are pending owner approval.',
    footerLine: 'Development preview placeholder for the footer statement.',
    capabilities: [
      {
        title: 'Capability placeholder 1',
        description: 'Development preview placeholder for a capability description.',
      },
      {
        title: 'Capability placeholder 2',
        description: 'Development preview placeholder for a capability description.',
      },
      {
        title: 'Capability placeholder 3',
        description: 'Development preview placeholder for a capability description.',
      },
    ],
    roles: [
      {
        organization: 'Organization placeholder',
        title: 'Role title placeholder 1',
        dateRange: 'Dates pending owner approval',
        description: 'Development preview placeholder for a role description.',
      },
      {
        organization: 'Organization placeholder',
        title: 'Role title placeholder 2',
        dateRange: 'Dates pending owner approval',
        description: 'Development preview placeholder for a role description.',
      },
    ],
    products: [
      {
        description: 'Development preview placeholder for the product summary.',
        status: 'Status pending owner approval',
      },
      {
        description: 'Development preview placeholder for the product summary.',
        status: 'Status pending owner approval',
      },
    ],
    contactActions: ['Contact action placeholder 1', 'Contact action placeholder 2'],
    footerConnect: ['Connect placeholder 1', 'Connect placeholder 2'],
    video: {
      heading: 'Video introductions — development preview',
      supporting: 'Both language placeholders are local files used only for layout review.',
      languageGroupLabel: 'Video language',
      versionLabelPrefix: 'Selected version',
      captionNotice: 'Captions remain a documented post-launch enhancement (D-003).',
      errorMessage: 'The placeholder video could not be loaded.',
      retryLabel: 'Retry',
      otherVersionLabel: 'Switch language',
      playerNameEn: 'English video placeholder',
      playerNameEs: 'Spanish video placeholder',
    },
  },
  es: {
    heroParagraph:
      'Texto provisional para revisar el hero. El texto final está pendiente de aprobación del propietario.',
    aboutBody:
      'Texto provisional para revisar la sección Sobre mí. No se incluyen afirmaciones profesionales; el texto final está pendiente de aprobación del propietario.',
    contactInvitation:
      'Texto provisional para revisar la invitación de contacto. El texto final y los destinos están pendientes de aprobación del propietario.',
    footerLine: 'Texto provisional para revisar el pie de página.',
    capabilities: [
      {
        title: 'Capacidad provisional 1',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
      },
      {
        title: 'Capacidad provisional 2',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
      },
      {
        title: 'Capacidad provisional 3',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
      },
    ],
    roles: [
      {
        organization: 'Organización provisional',
        title: 'Puesto provisional 1',
        dateRange: 'Fechas pendientes de aprobación del propietario',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
      },
      {
        organization: 'Organización provisional',
        title: 'Puesto provisional 2',
        dateRange: 'Fechas pendientes de aprobación del propietario',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
      },
    ],
    products: [
      {
        description: 'Descripción provisional para revisar la tarjeta del producto.',
        status: 'Estado pendiente de aprobación del propietario',
      },
      {
        description: 'Descripción provisional para revisar la tarjeta del producto.',
        status: 'Estado pendiente de aprobación del propietario',
      },
    ],
    contactActions: ['Acción de contacto provisional 1', 'Acción de contacto provisional 2'],
    footerConnect: ['Enlace provisional 1', 'Enlace provisional 2'],
    video: {
      heading: 'Introducciones en video — vista previa de desarrollo',
      supporting:
        'Ambos videos son archivos locales de marcador de posición usados solo para revisar el diseño.',
      languageGroupLabel: 'Idioma del video',
      versionLabelPrefix: 'Versión seleccionada',
      captionNotice: 'Los subtítulos siguen siendo una mejora posterior documentada (D-003).',
      errorMessage: 'No se pudo cargar el video de marcador de posición.',
      retryLabel: 'Reintentar',
      otherVersionLabel: 'Cambiar idioma',
      playerNameEn: 'Video provisional en inglés',
      playerNameEs: 'Video provisional en español',
    },
  },
};

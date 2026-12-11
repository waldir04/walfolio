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

export type PreviewAchievementCopy = {
  readonly title: string;
  readonly description: string;
};

export type PreviewProjectCopy = {
  readonly client: string;
  readonly context: string;
  readonly dateRange: string;
  readonly technologies: readonly string[];
  readonly responsibilities: string;
  readonly achievements: readonly PreviewAchievementCopy[];
};

export type PreviewEmployerCopy = {
  readonly organization: string;
  readonly title: string;
  readonly dateRange: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly projects: readonly PreviewProjectCopy[];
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
  readonly employers: readonly PreviewEmployerCopy[];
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
      {
        title: 'Capability placeholder 4',
        description: 'Development preview placeholder for a capability description.',
      },
      {
        title: 'Capability placeholder 5',
        description: 'Development preview placeholder for a capability description.',
      },
    ],
    employers: [
      {
        organization: 'Employer placeholder 1',
        title: 'Role title placeholder 1',
        dateRange: 'Dates pending owner approval',
        description: 'Development preview placeholder for an employer description.',
        technologies: ['Technology placeholder'],
        projects: [
          {
            client: 'Client placeholder 1',
            context: 'Development preview placeholder for a project context.',
            dateRange: 'Dates pending owner approval',
            technologies: ['Technology placeholder'],
            responsibilities: 'Development preview placeholder for project responsibilities.',
            achievements: [
              {
                title: 'Achievement placeholder 1',
                description: 'Development preview placeholder for an achievement description.',
              },
            ],
          },
          {
            client: 'Client placeholder 2',
            context: 'Development preview placeholder for a project context.',
            dateRange: 'Dates pending owner approval',
            technologies: ['Technology placeholder'],
            responsibilities: 'Development preview placeholder for project responsibilities.',
            achievements: [
              {
                title: 'Achievement placeholder 2',
                description: 'Development preview placeholder for an achievement description.',
              },
            ],
          },
        ],
      },
      {
        organization: 'Employer placeholder 2',
        title: 'Role title placeholder 2',
        dateRange: 'Dates pending owner approval',
        description: 'Development preview placeholder for an employer description.',
        technologies: [],
        projects: [],
      },
      {
        organization: 'Employer placeholder 3',
        title: 'Role title placeholder 3',
        dateRange: 'Dates pending owner approval',
        description: 'Development preview placeholder for an employer description.',
        technologies: [],
        projects: [],
      },
      {
        organization: 'Employer placeholder 4',
        title: 'Role title placeholder 4',
        dateRange: 'Dates pending owner approval',
        description: 'Development preview placeholder for an employer description.',
        technologies: [],
        projects: [],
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
      {
        title: 'Capacidad provisional 4',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
      },
      {
        title: 'Capacidad provisional 5',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
      },
    ],
    employers: [
      {
        organization: 'Empleador provisional 1',
        title: 'Puesto provisional 1',
        dateRange: 'Fechas pendientes de aprobación del propietario',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
        technologies: ['Tecnología provisional'],
        projects: [
          {
            client: 'Cliente provisional 1',
            context: 'Texto provisional para revisar el contexto del proyecto.',
            dateRange: 'Fechas pendientes de aprobación del propietario',
            technologies: ['Tecnología provisional'],
            responsibilities: 'Texto provisional para revisar las responsabilidades del proyecto.',
            achievements: [
              {
                title: 'Logro provisional 1',
                description: 'Descripción provisional para revisar el diseño del logro.',
              },
            ],
          },
          {
            client: 'Cliente provisional 2',
            context: 'Texto provisional para revisar el contexto del proyecto.',
            dateRange: 'Fechas pendientes de aprobación del propietario',
            technologies: ['Tecnología provisional'],
            responsibilities: 'Texto provisional para revisar las responsabilidades del proyecto.',
            achievements: [
              {
                title: 'Logro provisional 2',
                description: 'Descripción provisional para revisar el diseño del logro.',
              },
            ],
          },
        ],
      },
      {
        organization: 'Empleador provisional 2',
        title: 'Puesto provisional 2',
        dateRange: 'Fechas pendientes de aprobación del propietario',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
        technologies: [],
        projects: [],
      },
      {
        organization: 'Empleador provisional 3',
        title: 'Puesto provisional 3',
        dateRange: 'Fechas pendientes de aprobación del propietario',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
        technologies: [],
        projects: [],
      },
      {
        organization: 'Empleador provisional 4',
        title: 'Puesto provisional 4',
        dateRange: 'Fechas pendientes de aprobación del propietario',
        description: 'Descripción provisional para revisar el diseño de la tarjeta.',
        technologies: [],
        projects: [],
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

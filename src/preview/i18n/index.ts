import type { LocaleOverrides } from '@/shared/i18n/locale';
import type { DeepPartialMessages, Messages } from '@/shared/i18n/messages';

/**
 * Development-preview catalogue overrides. These are not production translations and are never
 * merged into `en.ts` or `es.ts`; they only supply clearly provisional interface labels so the
 * review build can exercise the switcher in both locales.
 */
const previewEn = {
  meta: {
    title: 'Walfolio — Development preview',
  },
  common: {
    pendingContent: 'Development placeholder — content pending owner approval',
    pendingAsset: 'Development placeholder — image pending owner approval',
  },
  product: {
    challengeHeading: 'The Challenge — development preview',
    audienceHeading: "Who It's For — development preview",
    featuresHeading: 'Features & Capabilities — development preview',
    architectureNodesLabel: 'Nodes — development preview',
    architectureEdgesLabel: 'Connections — development preview',
    architectureConnectionLabel: 'connects to',
    processStepLabel: 'Step — development preview',
    siblingExplorePrefix: 'Explore — development preview',
    galleryHeading: 'Product Experience — development preview',
    gallerySequenceLabel: 'Related preview screens',
    galleryPrevious: 'Previous preview screenshot',
    galleryNext: 'Next preview screenshot',
    galleryClose: 'Close screenshot viewer',
    galleryViewerLabel: 'Enlarged preview screenshot',
    galleryPositionLabel: 'Preview screenshot',
    galleryOpenLabel: 'Enlarge preview screenshot',
  },
} satisfies DeepPartialMessages<Messages>;

const previewEs = {
  common: {
    skipToContent: 'Saltar al contenido',
    present: 'Actual',
    externalNewContext: 'se abre en una nueva pestaña',
    pendingContent: 'Contenido provisional — pendiente de aprobación del propietario',
    pendingAsset: 'Imagen provisional — pendiente de aprobación del propietario',
    languageSwitcher: 'Idioma',
    activeLanguage: 'Idioma activo',
    languages: {
      en: 'Inglés',
      es: 'Español',
    },
  },
  header: {
    brand: 'Walfolio',
    navLabel: 'Principal',
    nav: {
      about: 'Sobre mí',
      skills: 'Habilidades',
      experience: 'Experiencia',
      ecosystem: 'Ecosistema',
      contact: 'Contacto',
    },
    contactCta: 'Contacto',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
  },
  hero: {
    headline: 'Waldir',
    primaryAction: 'Contacto',
    secondaryAction: 'Ecosistema',
  },
  skills: {
    heading: 'Habilidades y capacidades',
  },
  about: {
    heading: 'Sobre mí',
  },
  experience: {
    heading: 'Experiencia profesional',
  },
  ecosystem: {
    heading: 'Ecosistema Wal',
  },
  contact: {
    heading: 'Contacto',
  },
  footer: {
    heading: 'Pie de página',
    explore: 'Explorar',
    connect: 'Conectar',
  },
  product: {
    backToEcosystem: 'Volver al ecosistema Wal',
    overviewHeading: 'Resumen',
    challengeHeading: 'El desafío — vista previa de desarrollo',
    audienceHeading: 'Para quién es — vista previa de desarrollo',
    galleryHeading: 'Experiencia del producto',
    featuresHeading: 'Características y capacidades',
    technicalHeading: 'Implementación técnica',
    architectureNodesLabel: 'Nodos — vista previa de desarrollo',
    architectureEdgesLabel: 'Conexiones — vista previa de desarrollo',
    architectureConnectionLabel: 'se conecta con',
    processHeading: 'Proceso de diseño y desarrollo',
    processStepLabel: 'Paso — vista previa de desarrollo',
    linksHeading: 'Enlaces del proyecto',
    siblingHeading: 'Explorar el ecosistema Wal',
    siblingExplorePrefix: 'Explorar',
    capabilityStates: {
      implemented: 'Implementado',
      'in-progress': 'En progreso',
      planned: 'Planificado',
    },
    technicalKinds: {
      stack: 'Tecnología',
      architecture: 'Arquitectura',
      challenge: 'Desafío',
    },
    linkKinds: {
      source: 'Código fuente',
      demo: 'Producto en vivo',
      docs: 'Documentación',
      other: 'Otro',
    },
    gallerySequenceLabel: 'Pantallas de vista previa relacionadas',
    galleryPrevious: 'Captura de vista previa anterior',
    galleryNext: 'Captura de vista previa siguiente',
    galleryClose: 'Cerrar visor de capturas',
    galleryViewerLabel: 'Captura de vista previa ampliada',
    galleryPositionLabel: 'Captura de vista previa',
    galleryOpenLabel: 'Ampliar captura de vista previa',
  },
  meta: {
    title: 'Walfolio — Vista previa de desarrollo',
  },
} satisfies DeepPartialMessages<Messages>;

export const previewCatalogues: LocaleOverrides = {
  en: previewEn,
  es: previewEs,
};

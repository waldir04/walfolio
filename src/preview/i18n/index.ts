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
  meta: {
    title: 'Walfolio — Vista previa de desarrollo',
  },
} satisfies DeepPartialMessages<Messages>;

export const previewCatalogues: LocaleOverrides = {
  en: previewEn,
  es: previewEs,
};

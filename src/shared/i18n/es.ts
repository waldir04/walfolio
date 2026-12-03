import { en } from './en';
import type { DeepPartialMessages, Locale, Messages } from './messages';
import { mergeMessages } from './messages';

/** Complete English catalogue, typed against the widened message shape. */
export const englishMessages: Messages = en;

/**
 * Spanish resource. D-007 approves the Life Outside Code heading and body, so those two leaves are
 * authored here and covered by the narrow Spanish-catalogue contract. D-010 resolves OD-01 in
 * favour of full bilingual parity, but approves no copy: every other Spanish leaf still requires
 * owner approval, so it resolves to English through the per-key fallback. That fallback is a
 * runtime defect safeguard, not an approval path.
 */
export const es: DeepPartialMessages<typeof en> = {
  common: {
    languageSwitcher: 'Idioma',
    expand: 'Expandir',
    collapse: 'Contraer',
    viewDetails: 'Ver detalles',
    hideDetails: 'Ocultar detalles',
  },
  header: {
    menuLabel: 'Menú principal',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
  },
  hero: {
    primaryAction: 'Explorar el ecosistema Wal',
    secondaryAction: 'Experiencia profesional',
  },
  ecosystem: {
    detailAction: 'Explorar proyecto',
    comingSoon: 'Próximamente',
    pendingState: 'Estado pendiente de aprobación del propietario',
    availability: {
      inDevelopment: 'En desarrollo',
      functionalPrototype: 'Prototipo funcional',
      available: 'Disponible',
    },
  },
  life: {
    heading: 'La vida fuera del código',
    body: 'Ella es Zelda, mi pequeña compañera. La adopté el 19 de septiembre, cuando tenía apenas tres meses. Desde entonces, se ha convertido en parte de mi día a día, llenándolo de curiosidad, momentos divertidos y mucha personalidad.',
  },
  product: {
    galleryHeading: 'Experiencia del producto',
    gallerySequenceLabel: 'Pantallas relacionadas',
    galleryPrevious: 'Captura anterior',
    galleryNext: 'Captura siguiente',
    galleryClose: 'Cerrar visor de capturas',
    galleryViewerLabel: 'Captura ampliada',
    galleryPositionLabel: 'Captura',
    galleryOpenLabel: 'Ampliar captura',
  },
};

/** Structural control leaves whose Spanish wording is approved for this feature. */
export const approvedSpanishStructuralKeys: readonly string[] = [
  'common.collapse',
  'common.expand',
  'common.hideDetails',
  'common.languageSwitcher',
  'common.viewDetails',
  'ecosystem.availability.available',
  'ecosystem.availability.functionalPrototype',
  'ecosystem.availability.inDevelopment',
  'ecosystem.comingSoon',
  'ecosystem.detailAction',
  'ecosystem.pendingState',
  'header.menuClose',
  'header.menuLabel',
  'header.menuOpen',
  'hero.primaryAction',
  'hero.secondaryAction',
  'life.body',
  'life.heading',
  'product.galleryClose',
  'product.galleryHeading',
  'product.galleryNext',
  'product.galleryOpenLabel',
  'product.galleryPositionLabel',
  'product.galleryPrevious',
  'product.gallerySequenceLabel',
  'product.galleryViewerLabel',
];

/**
 * Resolves the active locale, falling back per key to English. Test-only overrides supply
 * approved fixture copy and are never passed by production entries.
 */
export const resolveMessages = (
  locale: Locale,
  overrides: DeepPartialMessages<Messages> = {},
): Messages => mergeMessages(mergeMessages(englishMessages, locale === 'es' ? es : {}), overrides);

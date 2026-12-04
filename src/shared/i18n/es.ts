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
    skipToContent: 'Saltar al contenido',
    present: 'Presente',
    externalNewContext: 'se abre en una pestaña nueva',
    languageSwitcher: 'Idioma',
    activeLanguage: 'Idioma activo',
    expand: 'Expandir',
    collapse: 'Contraer',
    viewDetails: 'Ver detalles',
    hideDetails: 'Ocultar detalles',
    languages: {
      en: 'Inglés',
      es: 'Español',
    },
  },
  header: {
    brand: 'Walfolio',
    navLabel: 'Navegación principal',
    nav: {
      about: 'Sobre mí',
      skills: 'Habilidades',
      experience: 'Experiencia',
      ecosystem: 'Ecosistema',
      contact: 'Contacto',
    },
    contactCta: 'Contacto',
    menuLabel: 'Menú principal',
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
  },
  hero: {
    primaryAction: 'Explorar el ecosistema Wal',
    secondaryAction: 'Experiencia profesional',
  },
  footer: {
    heading: 'Pie de página',
    explore: 'Explorar',
    connect: 'Conectar',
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
  walday: {
    intro: {
      description:
        'Walday es una aplicación de planificación diaria diseñada para ayudar a las personas a organizar sus tareas, compromisos y tiempo disponible en un solo lugar.\n\nReúne actividades diarias, tareas flexibles, compromisos programados e información contextual para ofrecer una visión más clara del día.\n\nWalday está diseñada en torno a una experiencia local-first, que permite a las personas organizar su día sin crear una cuenta.\n\nEl producto se centra en hacer que la planificación cotidiana sea más estructurada, comprensible y manejable.',
      problem:
        'Walday partió de una necesidad personal: encontrar una forma práctica de organizar las actividades cotidianas sin tener que depender de múltiples herramientas desconectadas.\n\nLas tareas, los compromisos programados y el tiempo disponible suelen gestionarse por separado, lo que dificulta entender cómo encaja todo.\n\nEl desafío consistía en reunir estos elementos en una única experiencia que hiciera la planificación diaria más fácil de entender y gestionar.\n\nEn lugar de crear otro gestor de tareas genérico, el objetivo era construir una herramienta que ayudara a las personas a ver su día como un todo.',
      audience:
        'Walday está diseñada para personas que quieren una forma más clara y estructurada de organizar sus actividades cotidianas.\n\nPuede ser útil para personas que:\n\n- Gestionan varias tareas y compromisos a lo largo del día.\n- Necesitan equilibrar horarios fijos con actividades flexibles.\n- Quieren entender cuánto tiempo hay disponible entre compromisos.\n- Prefieren tener la información de su planificación diaria en un solo lugar.\n- Quieren una herramienta de planificación práctica sin necesidad de crear una cuenta.\n\nWalday está pensada para apoyar la organización cotidiana, no para imponer una metodología de productividad rígida.',
    },
    overview: {
      body: 'Walday reúne los principales elementos de la planificación diaria en una sola interfaz.\n\nLas personas pueden organizar tareas, gestionar compromisos fijos y flexibles, revisar su agenda y entender dónde existe tiempo disponible a lo largo del día.\n\nLa aplicación también proporciona información meteorológica y sugerencias basadas en reglas para ayudar a tomar decisiones de planificación más informadas.\n\nSu enfoque local-first mantiene la experiencia actual centrada en la organización personal sin requerir autenticación ni sincronización en la nube.\n\nWalday es un producto en evolución, y sus capacidades actuales deben distinguirse claramente de las funciones previstas para un desarrollo futuro.',
    },
    capabilities: {
      'task-management': {
        title: 'Gestión de tareas',
        description: 'Crear, organizar y gestionar las tareas cotidianas.',
      },
      'commitment-management': {
        title: 'Gestión de compromisos',
        description: 'Gestionar actividades programadas y compromisos fijos.',
      },
      'daily-agenda': {
        title: 'Agenda diaria',
        description: 'Visualizar las actividades del día en orden cronológico.',
      },
      'available-time': {
        title: 'Tiempo disponible',
        description: 'Identificar el tiempo libre entre compromisos programados.',
      },
      'planning-suggestions': {
        title: 'Sugerencias de planificación',
        description:
          'Recibir sugerencias explicables y basadas en reglas para ayudar a organizar el día.',
      },
      weather: {
        title: 'Información meteorológica',
        description:
          'Acceder a la información meteorológica mediante la integración del backend de la aplicación con Open-Meteo.',
      },
      preferences: {
        title: 'Preferencias y personalización',
        description:
          'Configurar las preferencias de la aplicación y el comportamiento de la planificación.',
      },
      bilingual: {
        title: 'Experiencia bilingüe',
        description: 'Usar la aplicación en inglés o español.',
      },
      authentication: {
        title: 'Autenticación',
        description:
          'Admitir la autenticación de usuarios, incluida la autenticación por correo electrónico y una opción de inicio de sesión con Google.',
      },
      'cloud-pwa': {
        title: 'Sincronización en la nube y compatibilidad con PWA',
        description:
          'Ampliar la experiencia local-first con sincronización en la nube y capacidades de Progressive Web App, incluida la experiencia sin conexión prevista.',
      },
    },
    technical: {
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
      },
      frontend: {
        label:
          'React 19, TypeScript 5.9, Vite 8, React Router 7, Tailwind CSS 4, TanStack Query 5, Zod 4, i18next, Lucide, Inter',
      },
      backend: {
        label: 'Node.js 24, Express 5, integración con Open-Meteo, caché en proceso',
      },
      architecture: {
        label: 'Arquitectura',
        body: 'Walday utiliza una aplicación frontend respaldada por una API backend ligera.\n\nEl frontend se encarga de la interfaz de usuario, los datos locales de la aplicación, los cálculos de la agenda y las sugerencias de planificación.\n\nEl backend proporciona funcionalidad relacionada con el clima y se comunica con servicios externos de Open-Meteo.\n\nLa arquitectura sigue un enfoque local-first: los datos de planificación del usuario se almacenan en el navegador, mientras que el backend gestiona las solicitudes externas de clima y geocodificación.',
      },
    },
    process: {
      discovery: {
        title: 'Descubrimiento y planificación',
        body: 'El trabajo inicial se centró en identificar el problema de la planificación cotidiana y definir los objetivos principales del producto.\n\nLos requisitos y las decisiones de producto se organizaron progresivamente para establecer un alcance claro y guiar la implementación.',
      },
      design: {
        title: 'Diseño y arquitectura',
        body: 'La estructura de la aplicación, la experiencia de usuario, las bases técnicas y los flujos de datos se definieron y refinaron a lo largo del desarrollo.\n\nLa arquitectura se diseñó en torno a una experiencia local-first respaldada por un backend ligero para servicios meteorológicos externos.',
      },
      development: {
        title: 'Desarrollo',
        body: 'La aplicación se construyó de forma iterativa, implementando la experiencia central de planificación y conectando progresivamente sus capacidades principales.\n\nEl proceso incluyó el desarrollo frontend y backend, la integración y el refinamiento de la estructura de la aplicación.',
      },
      testing: {
        title: 'Pruebas y refinamiento',
        body: 'Las pruebas y el refinamiento formaron parte del proceso de desarrollo.\n\nEl proyecto incluye pruebas automatizadas de frontend y backend, junto con mejoras iterativas del comportamiento y la fiabilidad de la aplicación.\n\nEl proceso sigue siendo exploratorio e iterativo, en lugar de seguir una metodología rígida y predefinida.',
      },
    },
    architecture: {
      title: 'Diagrama de arquitectura',
      description: 'Los cuatro componentes arquitectónicos principales y sus relaciones.',
      nodes: {
        frontend: {
          label: 'Frontend de React',
          description:
            'Renderiza la interfaz, gestiona tareas y compromisos, muestra la agenda diaria, calcula el tiempo disponible, genera sugerencias deterministas, gestiona preferencias, lee y escribe datos locales y solicita clima y geocodificación al backend.',
        },
        storage: {
          label: 'Almacenamiento local',
          description:
            'Persistencia versionada en el navegador para tareas, compromisos, preferencias, instantáneas del clima y descartes de sugerencias. No es una base de datos remota ni almacenamiento en la nube.',
        },
        express: {
          label: 'API Express',
          description:
            'Gestiona solicitudes de pronóstico del clima y búsqueda de ubicaciones, valida solicitudes, se comunica con el proveedor y aplica caché en proceso, reintentos y límites de frecuencia. No gestiona tareas, compromisos, agenda ni sugerencias.',
        },
        openMeteo: {
          label: 'Open-Meteo',
          description:
            'Proveedor externo de pronósticos meteorológicos y geocodificación utilizado por la API Express.',
        },
      },
      edges: {
        frontendStorage: 'Lee y escribe datos locales',
        frontendExpress: 'Solicitudes y respuestas de la API',
        expressOpenMeteo: 'Solicitudes y respuestas de clima y geocodificación',
      },
    },
    gallery: {
      home: {
        alt: 'Pantalla de inicio de Walday titulada Hoy, con la tarjeta del clima, las sugerencias inteligentes, los controles de fecha seleccionada y la agenda y las tareas sin programar del día.',
        caption: 'Vista principal de la aplicación y resumen del día',
      },
      tasks: {
        alt: 'Pantalla de tareas de Walday con el aviso de datos locales, el formulario para añadir tareas, las tareas pendientes y las tareas completadas.',
        caption: 'Experiencia de gestión de tareas',
      },
      commitments: {
        alt: 'Pantalla de compromisos diarios de Walday con el aviso de almacenamiento en el navegador, los controles de fecha consultada, el formulario de nuevo compromiso y el estado vacío para la fecha seleccionada.',
        caption: 'Compromisos y actividades programadas',
      },
      settings: {
        alt: 'Pantalla de configuración de Walday con preferencias de idioma, formato de fecha y hora, unidades meteorológicas y ubicación para el clima.',
        caption: 'Configuración y preferencias de la aplicación',
      },
    },
  },
  product: {
    backToEcosystem: 'Volver al ecosistema Wal',
    overviewHeading: 'Resumen',
    challengeHeading: 'El desafío',
    audienceHeading: 'Para quién es',
    featuresHeading: 'Funciones y capacidades',
    technicalHeading: 'Implementación técnica',
    architectureNodesLabel: 'Nodos',
    architectureEdgesLabel: 'Conexiones',
    architectureConnectionLabel: 'se conecta con',
    processHeading: 'Proceso de diseño y desarrollo',
    processStepLabel: 'Paso',
    linksHeading: 'Enlaces del proyecto',
    galleryHeading: 'Experiencia del producto',
    gallerySequenceLabel: 'Pantallas relacionadas',
    galleryPrevious: 'Captura anterior',
    galleryNext: 'Captura siguiente',
    galleryClose: 'Cerrar visor de capturas',
    galleryViewerLabel: 'Captura ampliada',
    galleryPositionLabel: 'Captura',
    galleryOpenLabel: 'Ampliar captura',
    siblingHeading: 'Explora el ecosistema Wal',
    siblingExplorePrefix: 'Explorar',
    siblingLinkLabel: 'Ver el otro producto',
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
  },
};

/** Structural control leaves whose Spanish wording is approved for this feature. */
export const approvedSpanishStructuralKeys: readonly string[] = [
  'common.activeLanguage',
  'common.collapse',
  'common.expand',
  'common.externalNewContext',
  'common.hideDetails',
  'common.languageSwitcher',
  'common.languages.en',
  'common.languages.es',
  'common.present',
  'common.skipToContent',
  'common.viewDetails',
  'ecosystem.availability.available',
  'ecosystem.availability.functionalPrototype',
  'ecosystem.availability.inDevelopment',
  'ecosystem.comingSoon',
  'ecosystem.detailAction',
  'ecosystem.pendingState',
  'footer.connect',
  'footer.explore',
  'footer.heading',
  'header.brand',
  'header.contactCta',
  'header.menuClose',
  'header.menuLabel',
  'header.menuOpen',
  'header.nav.about',
  'header.nav.contact',
  'header.nav.ecosystem',
  'header.nav.experience',
  'header.nav.skills',
  'header.navLabel',
  'hero.primaryAction',
  'hero.secondaryAction',
  'life.body',
  'life.heading',
  'product.architectureConnectionLabel',
  'product.architectureEdgesLabel',
  'product.architectureNodesLabel',
  'product.audienceHeading',
  'product.backToEcosystem',
  'product.capabilityStates.implemented',
  'product.capabilityStates.in-progress',
  'product.capabilityStates.planned',
  'product.challengeHeading',
  'product.featuresHeading',
  'product.galleryClose',
  'product.galleryHeading',
  'product.galleryNext',
  'product.galleryOpenLabel',
  'product.galleryPositionLabel',
  'product.galleryPrevious',
  'product.gallerySequenceLabel',
  'product.galleryViewerLabel',
  'product.linkKinds.demo',
  'product.linkKinds.docs',
  'product.linkKinds.other',
  'product.linkKinds.source',
  'product.linksHeading',
  'product.overviewHeading',
  'product.processHeading',
  'product.processStepLabel',
  'product.siblingExplorePrefix',
  'product.siblingHeading',
  'product.siblingLinkLabel',
  'product.technicalHeading',
  'product.technicalKinds.architecture',
  'product.technicalKinds.challenge',
  'product.technicalKinds.stack',
  'walday.architecture.edges.expressOpenMeteo',
  'walday.architecture.edges.frontendExpress',
  'walday.architecture.edges.frontendStorage',
  'walday.architecture.nodes.express.label',
  'walday.architecture.nodes.frontend.label',
  'walday.architecture.nodes.openMeteo.label',
  'walday.architecture.nodes.storage.label',
  'walday.architecture.title',
  'walday.capabilities.authentication.title',
  'walday.capabilities.available-time.description',
  'walday.capabilities.available-time.title',
  'walday.capabilities.bilingual.description',
  'walday.capabilities.bilingual.title',
  'walday.capabilities.cloud-pwa.title',
  'walday.capabilities.commitment-management.description',
  'walday.capabilities.commitment-management.title',
  'walday.capabilities.daily-agenda.description',
  'walday.capabilities.daily-agenda.title',
  'walday.capabilities.planning-suggestions.title',
  'walday.capabilities.preferences.title',
  'walday.capabilities.task-management.description',
  'walday.capabilities.task-management.title',
  'walday.capabilities.weather.title',
  'walday.gallery.commitments.alt',
  'walday.gallery.commitments.caption',
  'walday.gallery.home.alt',
  'walday.gallery.home.caption',
  'walday.gallery.settings.alt',
  'walday.gallery.settings.caption',
  'walday.gallery.tasks.alt',
  'walday.gallery.tasks.caption',
  'walday.overview.body',
  'walday.process.design.body',
  'walday.process.design.title',
  'walday.process.development.body',
  'walday.process.development.title',
  'walday.process.discovery.body',
  'walday.process.discovery.title',
  'walday.process.testing.body',
  'walday.process.testing.title',
  'walday.technical.architecture.body',
  'walday.technical.architecture.label',
  'walday.technical.categories.backend',
  'walday.technical.categories.frontend',
  'walday.intro.description',
  'walday.intro.problem',
  'walday.intro.audience',
  'walday.capabilities.planning-suggestions.description',
  'walday.capabilities.weather.description',
  'walday.capabilities.preferences.description',
  'walday.capabilities.authentication.description',
  'walday.capabilities.cloud-pwa.description',
  'walday.technical.frontend.label',
  'walday.technical.backend.label',
  'walday.architecture.description',
  'walday.architecture.nodes.frontend.description',
  'walday.architecture.nodes.storage.description',
  'walday.architecture.nodes.express.description',
  'walday.architecture.nodes.openMeteo.description',
];

/**
 * Resolves the active locale, falling back per key to English. Test-only overrides supply
 * approved fixture copy and are never passed by production entries.
 */
export const resolveMessages = (
  locale: Locale,
  overrides: DeepPartialMessages<Messages> = {},
): Messages => mergeMessages(mergeMessages(englishMessages, locale === 'es' ? es : {}), overrides);

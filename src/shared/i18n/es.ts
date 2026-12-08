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
      intro:
        'Walday se desarrolló mediante un proceso iterativo que combinó la definición del producto, la exploración de la experiencia de usuario, la planificación técnica, la implementación y la mejora continua.\n\nEl proyecto utilizó Spec-Driven Development para traducir las necesidades del producto en especificaciones estructuradas y planes de implementación, manteniendo alineados los requisitos funcionales, las decisiones técnicas y el desarrollo. Este enfoque permitió el desarrollo progresivo de una aplicación de planificación diaria, con especial atención a la experiencia de usuario, la organización de tareas y compromisos, y la claridad de la información presentada.\n\nEl proyecto se desarrolló de manera independiente, integrando la definición del producto, las decisiones de arquitectura, la implementación, las pruebas y el refinamiento de la experiencia dentro de un mismo proceso de desarrollo.',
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
    ecosystem:
      'Walday forma parte del ecosistema Wal, una colección de proyectos independientes creados para explorar el desarrollo de productos, la tecnología y las experiencias de usuario.\n\nCada proyecto tiene su propio propósito e identidad, aunque comparten el interés por construir productos digitales bien pensados.\n\nWalplay es otro proyecto del ecosistema, enfocado en el descubrimiento de entretenimiento y la organización personal.\n\nWalfolio reúne estos proyectos mediante un portafolio personal que presenta su propósito, proceso de desarrollo y fundamentos técnicos.\n\nExplora otros proyectos del ecosistema Wal a medida que estén disponibles.',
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
  walplay: {
    intro: {
      description:
        'Conoce Walplay\n\nTu compañero personal para descubrir qué ver.\n\nWalplay es una aplicación de descubrimiento de entretenimiento que reúne películas y series en un solo lugar. Te permite explorar títulos, consultar información relevante, descubrir en qué plataformas están disponibles y organizar el contenido que quieres ver.\n\nCon una experiencia sencilla y accesible, Walplay combina el descubrimiento de entretenimiento con la organización personal para facilitar la búsqueda de tu próxima película o serie.',
      problem:
        'Encontrar algo para ver puede convertirse en una experiencia fragmentada.\n\nLas películas y series están distribuidas entre diferentes plataformas de streaming, cada una con su propio catálogo y experiencia de descubrimiento. Explorar lo que está disponible suele implicar cambiar entre servicios, buscar información en distintos lugares y llevar el registro de los títulos mediante listas o notas separadas.\n\nWalplay explora un enfoque más sencillo: reunir en un mismo lugar el descubrimiento de entretenimiento, la información de los títulos, la disponibilidad en plataformas y las colecciones personales.\n\nEl objetivo es facilitar la exploración de opciones, la decisión sobre qué ver y la organización de títulos interesantes, sin añadir complejidad innecesaria.',
      audience:
        'Walplay está diseñado para personas que disfrutan de las películas y series y utilizan una o varias plataformas de streaming para encontrar qué ver.\n\nEs especialmente útil para quienes:\n\n- Disfrutan explorando películas y series de diferentes géneros y categorías.\n- Utilizan varias plataformas de streaming y buscan una forma práctica de consultar dónde está disponible el contenido.\n- Les gusta llevar un registro de los títulos que quieren ver o guardar como favoritos.\n- Prefieren una experiencia sencilla y organizada, sin distracciones innecesarias.\n- Valoran tener la información del entretenimiento y sus colecciones personales en un mismo lugar.\n\nWalplay está enfocado en espectadores individuales que buscan una forma más organizada de descubrir y llevar un registro del entretenimiento que les interesa.',
    },
    overview: {
      body: 'Walplay reúne en una sola aplicación los principales pasos para descubrir y organizar contenido de entretenimiento.\n\nLos usuarios pueden explorar películas y series mediante secciones de catálogo, buscar títulos específicos y consultar información detallada para conocer más sobre cada uno.\n\nAl decidir qué ver, pueden consultar la disponibilidad en plataformas cuando esta información está disponible y guardar títulos interesantes en su lista de pendientes o favoritos. Estas colecciones personales están disponibles para usuarios invitados y se almacenan localmente en el navegador.\n\nLa experiencia está organizada alrededor de una interfaz adaptable, con soporte para inglés y español, que facilita el descubrimiento de entretenimiento tanto en computadores como en dispositivos móviles.\n\nWalplay es un proyecto en evolución, cuya experiencia actual se centra en el descubrimiento y la organización personal. Las funcionalidades basadas en cuentas y una mayor personalización forman parte de su evolución planificada.',
    },
    capabilities: {
      'movie-tv-discovery': {
        title: 'Descubrimiento de películas y series',
        description:
          'Explorar películas y series mediante secciones de catálogo de tendencias, popularidad y mejor valoradas.',
      },
      'category-browsing': {
        title: 'Exploración por categorías',
        description: 'Explorar categorías del catálogo y cargar títulos adicionales.',
      },
      'unified-search': {
        title: 'Búsqueda unificada',
        description: 'Buscar películas y series mediante una experiencia de búsqueda unificada.',
      },
      'detailed-title-information': {
        title: 'Información detallada de títulos',
        description:
          'Consultar descripciones, datos principales, reparto, equipo de producción, temporadas, episodios, títulos similares y colecciones cuando estén disponibles.',
      },
      'guest-collections': {
        title: 'Colecciones personales para usuarios invitados',
        description:
          'Mantener listas separadas de pendientes y favoritos sin necesidad de crear una cuenta.',
      },
      'responsive-experience': {
        title: 'Experiencia adaptable',
        description:
          'Utilizar la aplicación en diferentes tamaños de pantalla, tanto en computadores como en dispositivos móviles.',
      },
      'bilingual-experience': {
        title: 'Experiencia bilingüe',
        description: 'Utilizar la aplicación en inglés o español.',
      },
      'accessibility-foundations': {
        title: 'Fundamentos de accesibilidad',
        description:
          'Contar con fundamentos de estructura semántica e interacción mediante teclado.',
      },
      'provider-attribution': {
        title: 'Atribución de proveedores',
        description:
          'Mostrar la atribución correspondiente a los proveedores de acuerdo con los requisitos aplicables.',
      },
      'streaming-availability': {
        title: 'Disponibilidad en plataformas de streaming',
        description:
          'Consultar la disponibilidad en plataformas según la región seleccionada, cuando existan datos del proveedor.',
      },
      'promotional-trailers': {
        title: 'Tráilers promocionales',
        description:
          'Acceder a vistas previas promocionales integradas desde YouTube cuando estén disponibles y sean activadas explícitamente por el usuario. Son vistas previas promocionales, no reproducción de películas o series dentro de la aplicación.',
      },
      'discovery-recommendations': {
        title: 'Recomendaciones de descubrimiento',
        description:
          'Explorar recomendaciones de títulos basadas en la popularidad de los proveedores. Estas sugerencias no son personalizadas.',
      },
      'user-accounts': {
        title: 'Cuentas de usuario y autenticación',
        description:
          'Incorporar cuentas de usuario y autenticación para permitir una experiencia basada en cuentas.',
      },
      'user-preferences': {
        title: 'Preferencias de usuario',
        description:
          'Ampliar la aplicación con preferencias adicionales y opciones de personalización.',
      },
      'live-tv': {
        title: 'Televisión en vivo (Live TV)',
        description:
          'Explorar la viabilidad y conveniencia de integrar funcionalidades de televisión en vivo. Esta posibilidad requiere una validación técnica y de producto adicional antes de considerarse una funcionalidad comprometida.',
      },
    },
    technical: {
      categories: {
        frontend: 'Frontend',
        backend: 'Backend',
      },
      frontend: {
        label:
          'React 19, React DOM 19, TypeScript 5.9, Vite 7, Tailwind CSS 4, React Router 7, TanStack Query 5, Zod 4, i18next, Feature-Sliced Design, Inter',
      },
      backend: {
        label:
          'Node.js 22 LTS, Express 5, TypeScript 5.9, Zod 4, Adaptadores de proveedores para TMDB, Caché en memoria con TTL',
      },
      architecture: {
        label: 'Arquitectura',
        body: 'Walplay utiliza una aplicación frontend basada en React, respaldada por una API backend desarrollada con Node.js y Express.\n\nEl frontend es responsable de la interfaz de usuario, la navegación, la exploración del catálogo, los detalles de los títulos y las colecciones personales de usuarios invitados.\n\nEl backend proporciona el límite de acceso a los datos de entretenimiento y se comunica con TMDB mediante adaptadores de proveedores. También gestiona la validación y la caché en memoria con límites definidos.\n\nLa arquitectura actual mantiene los datos personales de usuarios invitados en el navegador, mientras que la información externa de entretenimiento se obtiene a través del backend.\n\nLa aplicación utiliza localStorage versionado para almacenar localmente los datos relacionados con los usuarios invitados.\n\nLas colecciones personales son gestionadas por el frontend y no se envían al backend.\n\nLa implementación actual no utiliza una base de datos ni persistencia de colecciones personales en el servidor. Tampoco proporciona autenticación, sesiones de usuario ni sincronización entre dispositivos.',
      },
    },
    process: {
      intro:
        'Walplay se desarrolló mediante un proceso iterativo que combinó exploración del producto, planificación técnica, decisiones de arquitectura, implementación y mejora continua.\n\nEl proyecto permitió aplicar Spec-Driven Development a una aplicación full-stack, utilizando especificaciones estructuradas y planes de implementación para mantener alineados los requisitos del producto, las decisiones técnicas y el código.\n\nEl proyecto se desarrolló de manera independiente, integrando la definición del producto, la arquitectura frontend y backend, la implementación, las pruebas y CI dentro de un mismo proceso de desarrollo.',
      discovery: {
        title: 'Discovery & Planning',
        body: 'El trabajo inicial se enfocó en definir el propósito del producto, sus capacidades principales y el alcance de la primera versión.\n\nLos requisitos del producto y los límites de cada funcionalidad se organizaron progresivamente mediante especificaciones estructuradas para orientar la implementación.',
      },
      design: {
        title: 'Design & Architecture',
        body: 'La estructura de la aplicación, la experiencia de usuario, los fundamentos técnicos y los flujos de datos se definieron y refinaron durante el desarrollo.\n\nLa arquitectura separa los datos personales almacenados en el navegador de la información externa de entretenimiento obtenida mediante el backend y las integraciones con proveedores.\n\nLa base técnica se diseñó para soportar la experiencia actual de descubrimiento y organización personal sin introducir requisitos de cuentas o datos personales almacenados en el servidor.',
      },
      development: {
        title: 'Development',
        body: 'La aplicación se construyó de manera iterativa, implementando capacidades frontend y backend mediante especificaciones estructuradas de funcionalidades.\n\nEl proceso incluyó planificación técnica, descomposición de tareas, integraciones con API, estructuras reutilizables de la aplicación e implementación progresiva de las funcionalidades definidas.',
      },
      testing: {
        title: 'Testing & Refinement',
        body: 'Las pruebas y el refinamiento formaron parte del proceso de desarrollo.\n\nEl proyecto incluye pruebas automatizadas de frontend y backend, validación de tipos, linting, verificación de builds y controles de CI.\n\nLa aplicación se refinó de manera iterativa para mejorar la consistencia y confiabilidad de sus principales funcionalidades.\n\nEl proceso sigue siendo exploratorio e iterativo, en lugar de seguir una metodología rígida y predefinida.',
      },
    },
    architecture: {
      title: 'Diagrama de arquitectura',
      description: 'Los cinco componentes arquitectónicos principales y sus relaciones.',
      nodes: {
        frontend: {
          label: 'Frontend — React SPA',
          description:
            'Renderiza la interfaz, gestiona la navegación y la exploración del catálogo, proporciona la búsqueda unificada, muestra los detalles de los títulos, gestiona las colecciones de usuarios invitados, el idioma y la región, lee y escribe datos locales y solicita información de entretenimiento mediante el backend. No accede a TMDB con credenciales del proveedor.',
        },
        storage: {
          label: 'Local Storage',
          description:
            'Persistencia versionada en el navegador para títulos de la lista de pendientes, favoritos, preferencia de idioma y región seleccionada. No es una base de datos remota ni almacenamiento en la nube, y las colecciones personales permanecen en el navegador.',
        },
        express: {
          label: 'Backend — Express API',
          description:
            'Gestiona solicitudes de catálogo, búsqueda, títulos, información relacionada y disponibilidad, valida datos, se comunica con TMDB mediante adaptadores de proveedores y aplica caché en memoria con TTL y límites definidos. No gestiona colecciones de usuarios invitados, autenticación ni datos personales en el servidor.',
        },
        tmdb: {
          label: 'TMDB',
          description:
            'Proveedor externo de metadatos de entretenimiento al que se accede mediante la API Express para información de catálogo, búsqueda, títulos, reparto, temporadas, títulos similares y disponibilidad.',
        },
        youtube: {
          label: 'Integración de videos promocionales — YouTube',
          description:
            'Embed con protección de privacidad que el usuario activa explícitamente solo para vistas previas promocionales. Es independiente del flujo de datos de TMDB y no proporciona reproducción dentro de la aplicación.',
        },
      },
      edges: {
        frontendStorage: 'Lee y escribe datos locales',
        frontendExpress: 'Solicitudes y respuestas de la API',
        expressTmdb: 'Solicitudes y respuestas de metadatos',
        frontendYoutube: 'Activación explícita del tráiler',
      },
    },
    ecosystem:
      'Walplay forma parte del ecosistema Wal, una colección de proyectos independientes creados para explorar el desarrollo de productos, la tecnología y las experiencias de usuario.\n\nCada proyecto tiene su propio propósito e identidad, aunque comparten el interés por construir productos digitales bien pensados.\n\nWalday es otro proyecto del ecosistema, enfocado en la planificación diaria y la organización personal.\n\nWalfolio reúne estos proyectos mediante un portafolio personal que presenta su propósito, proceso de desarrollo y fundamentos técnicos.\n\nExplora otros proyectos del ecosistema Wal a medida que estén disponibles.',
    gallery: {
      home: {
        alt: 'Pantalla de inicio de Walplay con la experiencia de descubrimiento de entretenimiento y las secciones del catálogo de películas y series.',
        caption:
          'Vista principal de la aplicación y experiencia de descubrimiento de entretenimiento',
      },
      browse: {
        alt: 'Pantalla de exploración de Walplay con la exploración del catálogo de películas y series.',
        caption: 'Exploración del catálogo de películas y series',
      },
      search: {
        alt: 'Pantalla de búsqueda de Walplay con la experiencia de búsqueda unificada de películas y series.',
        caption: 'Experiencia de búsqueda unificada de películas y series',
      },
      saved: {
        alt: 'Pantalla de guardados de Walplay con las listas de pendientes y favoritos para usuarios invitados.',
        caption: 'Experiencia de listas de pendientes y favoritos para usuarios invitados',
      },
      settings: {
        alt: 'Pantalla de configuración de Walplay con la configuración y las preferencias de la aplicación.',
        caption: 'Configuración y preferencias de la aplicación',
      },
      details: {
        alt: 'Pantalla de detalles de Walplay con información detallada de una película o serie seleccionada.',
        caption: 'Información detallada de una película o serie seleccionada',
      },
      details_trailer: {
        alt: 'Vista del área visible de Walplay con los detalles de un título y su tráiler promocional.',
        caption:
          'Vista del área visible de la aplicación que muestra los detalles de un título junto con su tráiler promocional',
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
    galleryEnlarge: 'Ampliar imagen',
    galleryReturnToFit: 'Volver a la vista ajustada',
    galleryScrollRegionLabel: 'Captura desplazable',
    siblingHeading: 'Explora el ecosistema Wal',
    siblingExplorePrefix: 'Explorar',
    siblingLinkLabel: 'Ver el otro producto',
    capabilityStates: {
      implemented: 'Implementado',
      planned: 'Planificado',
      exploration: 'Exploración futura',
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
    linkCards: {
      github: {
        label: 'GitHub',
        description: 'Explora el código fuente y el historial de desarrollo.',
      },
      demo: {
        label: 'Demo en vivo',
        description: 'Explora la aplicación desplegada.',
      },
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
  'product.linkCards.demo.description',
  'product.linkCards.demo.label',
  'product.linkCards.github.description',
  'product.linkCards.github.label',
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
  'walday.ecosystem',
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
  'walday.process.intro',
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
  'product.capabilityStates.exploration',
  'product.galleryEnlarge',
  'product.galleryReturnToFit',
  'product.galleryScrollRegionLabel',
  'walplay.intro.description',
  'walplay.intro.problem',
  'walplay.intro.audience',
  'walplay.overview.body',
  'walplay.capabilities.movie-tv-discovery.title',
  'walplay.capabilities.movie-tv-discovery.description',
  'walplay.capabilities.category-browsing.title',
  'walplay.capabilities.category-browsing.description',
  'walplay.capabilities.unified-search.title',
  'walplay.capabilities.unified-search.description',
  'walplay.capabilities.detailed-title-information.title',
  'walplay.capabilities.detailed-title-information.description',
  'walplay.capabilities.guest-collections.title',
  'walplay.capabilities.guest-collections.description',
  'walplay.capabilities.responsive-experience.title',
  'walplay.capabilities.responsive-experience.description',
  'walplay.capabilities.bilingual-experience.title',
  'walplay.capabilities.bilingual-experience.description',
  'walplay.capabilities.accessibility-foundations.title',
  'walplay.capabilities.accessibility-foundations.description',
  'walplay.capabilities.provider-attribution.title',
  'walplay.capabilities.provider-attribution.description',
  'walplay.capabilities.streaming-availability.title',
  'walplay.capabilities.streaming-availability.description',
  'walplay.capabilities.promotional-trailers.title',
  'walplay.capabilities.promotional-trailers.description',
  'walplay.capabilities.discovery-recommendations.title',
  'walplay.capabilities.discovery-recommendations.description',
  'walplay.capabilities.user-accounts.title',
  'walplay.capabilities.user-accounts.description',
  'walplay.capabilities.user-preferences.title',
  'walplay.capabilities.user-preferences.description',
  'walplay.capabilities.live-tv.title',
  'walplay.capabilities.live-tv.description',
  'walplay.technical.categories.frontend',
  'walplay.technical.categories.backend',
  'walplay.technical.frontend.label',
  'walplay.technical.backend.label',
  'walplay.technical.architecture.label',
  'walplay.technical.architecture.body',
  'walplay.process.intro',
  'walplay.process.discovery.title',
  'walplay.process.discovery.body',
  'walplay.process.design.title',
  'walplay.process.design.body',
  'walplay.process.development.title',
  'walplay.process.development.body',
  'walplay.process.testing.title',
  'walplay.process.testing.body',
  'walplay.architecture.title',
  'walplay.architecture.description',
  'walplay.architecture.nodes.frontend.label',
  'walplay.architecture.nodes.frontend.description',
  'walplay.architecture.nodes.storage.label',
  'walplay.architecture.nodes.storage.description',
  'walplay.architecture.nodes.express.label',
  'walplay.architecture.nodes.express.description',
  'walplay.architecture.nodes.tmdb.label',
  'walplay.architecture.nodes.tmdb.description',
  'walplay.architecture.nodes.youtube.label',
  'walplay.architecture.nodes.youtube.description',
  'walplay.architecture.edges.frontendStorage',
  'walplay.architecture.edges.frontendExpress',
  'walplay.architecture.edges.expressTmdb',
  'walplay.architecture.edges.frontendYoutube',
  'walplay.ecosystem',
  'walplay.gallery.home.alt',
  'walplay.gallery.home.caption',
  'walplay.gallery.browse.alt',
  'walplay.gallery.browse.caption',
  'walplay.gallery.search.alt',
  'walplay.gallery.search.caption',
  'walplay.gallery.saved.alt',
  'walplay.gallery.saved.caption',
  'walplay.gallery.settings.alt',
  'walplay.gallery.settings.caption',
  'walplay.gallery.details.alt',
  'walplay.gallery.details.caption',
  'walplay.gallery.details_trailer.alt',
  'walplay.gallery.details_trailer.caption',
];

/**
 * Resolves the active locale, falling back per key to English. Test-only overrides supply
 * approved fixture copy and are never passed by production entries.
 */
export const resolveMessages = (
  locale: Locale,
  overrides: DeepPartialMessages<Messages> = {},
): Messages => mergeMessages(mergeMessages(englishMessages, locale === 'es' ? es : {}), overrides);

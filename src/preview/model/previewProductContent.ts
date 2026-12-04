import type { ProductId } from '@/entities/product';
import type { CapabilityState, TechnicalKind } from '@/pages/product/model/content';
import type { Locale } from '@/shared/i18n/messages';

import waldayPrimary from '../assets/product-walday-1.svg?url';
import waldaySecondaryOne from '../assets/product-walday-2.svg?url';
import waldaySecondaryTwo from '../assets/product-walday-3.svg?url';
import waldaySecondaryThree from '../assets/product-walday-4.svg?url';
import walplayPrimary from '../assets/product-walplay-1.svg?url';
import walplaySecondaryOne from '../assets/product-walplay-2.svg?url';
import walplaySecondaryTwo from '../assets/product-walplay-3.svg?url';
import walplaySecondaryThree from '../assets/product-walplay-4.svg?url';

/**
 * Clearly provisional Development Review Mode product records. They carry no approval fields, no
 * approved state, and no production import. Provisional Spanish is a review aid, not a released
 * translation.
 */
export type PreviewImage = {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
};

export type PreviewCapability = {
  readonly title: string;
  readonly description: string;
  readonly state: CapabilityState;
};

export type PreviewTechnical = {
  readonly kind: TechnicalKind;
  readonly label: string;
  readonly body: string;
  readonly category?: string;
};

export type PreviewProcess = {
  readonly title: string;
  readonly body: string;
};

export type PreviewDiagramNode = {
  readonly id: string;
  readonly label: string;
  readonly description: string | null;
};

export type PreviewDiagramEdge = {
  readonly from: string;
  readonly to: string;
  readonly label: string | null;
};

export type PreviewArchitecture = {
  readonly title: string;
  readonly description: string;
  readonly nodes: readonly PreviewDiagramNode[];
  readonly edges: readonly PreviewDiagramEdge[];
};

export type PreviewLink = {
  readonly kindLabel: string;
  readonly label: string;
};

export type PreviewProductLocale = {
  readonly name: string;
  readonly status: string;
  readonly statusMarker: string;
  readonly description: string;
  readonly problem: string;
  readonly audience: string;
  readonly overview: string;
  readonly capabilitiesHeading: string;
  readonly technicalHeading: string;
  readonly processHeading: string;
  readonly linksHeading: string;
  readonly galleryHeading: string;
  readonly capabilities: readonly PreviewCapability[];
  readonly technical: readonly PreviewTechnical[];
  readonly architecture: PreviewArchitecture;
  readonly process: readonly PreviewProcess[];
  readonly links: readonly PreviewLink[];
  readonly primary: PreviewImage;
  readonly secondary: readonly PreviewImage[];
  readonly sequence: {
    readonly label: string;
    readonly items: readonly PreviewImage[];
  };
};

export type PreviewProductRecord = {
  readonly productId: ProductId;
  readonly localeContent: Readonly<Record<Locale, PreviewProductLocale>>;
};

const image = (
  id: string,
  src: string,
  alt: string,
  width: number,
  height: number,
): PreviewImage => ({ id, src, alt, width, height, aspectRatio: `${width} / ${height}` });

const walday: PreviewProductRecord = {
  productId: 'walday',
  localeContent: {
    en: {
      name: 'Walday',
      status: 'Functional prototype',
      statusMarker: 'Review example — not an owner claim',
      description:
        'Development preview placeholder describing the Walday daily-planning experience.',
      problem:
        'Placeholder problem statement: Walday explores how a calm daily overview could reduce planning friction.',
      audience: 'Placeholder audience: people who want a simple, low-noise daily plan.',
      overview:
        'Placeholder overview for the Walday composition. The final approved overview will replace this review-only text.',
      capabilitiesHeading: 'Capabilities',
      technicalHeading: 'Technical implementation',
      processHeading: 'Design and development process',
      linksHeading: 'Project links',
      galleryHeading: 'Product experience',
      capabilities: [
        {
          title: 'Daily overview placeholder',
          description: 'Representative capability description for layout review only.',
          state: 'implemented',
        },
        {
          title: 'Planning assistant placeholder',
          description: 'Representative in-progress capability description for layout review.',
          state: 'in-progress',
        },
        {
          title: 'Shared routines placeholder',
          description: 'Representative planned capability description for layout review.',
          state: 'planned',
        },
      ],
      technical: [
        {
          kind: 'stack',
          label: 'Representative UI stack',
          body: 'Placeholder stack description used only to review the technical region.',
          category: 'Interface',
        },
        {
          kind: 'stack',
          label: 'Representative data stack',
          body: 'Placeholder stack description used only to review the technical region.',
          category: 'Data',
        },
        {
          kind: 'architecture',
          label: 'Representative client flow',
          body: 'Review-only flow: the daily view reads from a local plan store, which synchronizes with an external calendar.',
        },
      ],
      architecture: {
        title: 'Representative Walday architecture',
        description: 'Review-only representation of the Walday flow; not production evidence.',
        nodes: [
          { id: 'daily', label: 'Daily view', description: 'Provisional interface layer.' },
          { id: 'plan', label: 'Plan store', description: 'Provisional local data layer.' },
          { id: 'calendar', label: 'Calendar sync', description: null },
        ],
        edges: [
          { from: 'daily', to: 'plan', label: 'reads' },
          { from: 'plan', to: 'calendar', label: 'syncs' },
        ],
      },
      process: [
        {
          title: 'Representative discovery step',
          body: 'Placeholder process description used only to review the process region.',
        },
        {
          title: 'Representative build step',
          body: 'Placeholder process description used only to review the process region.',
        },
      ],
      links: [
        { kindLabel: 'Source code', label: 'Representative Walday source example' },
        { kindLabel: 'Live product', label: 'Representative Walday live example' },
      ],
      primary: image(
        'walday-preview-primary',
        waldayPrimary,
        'Representative Walday primary view',
        1200,
        800,
      ),
      secondary: [
        image(
          'walday-preview-grid-1',
          waldaySecondaryOne,
          'Representative Walday portrait view',
          900,
          1200,
        ),
        image(
          'walday-preview-grid-2',
          waldaySecondaryTwo,
          'Representative Walday detail view',
          1200,
          800,
        ),
        image(
          'walday-preview-grid-3',
          waldaySecondaryThree,
          'Representative Walday list view',
          1200,
          800,
        ),
      ],
      sequence: {
        label: 'Related Walday screens',
        items: [
          image(
            'walday-preview-grid-2',
            waldaySecondaryTwo,
            'Representative Walday detail view',
            1200,
            800,
          ),
          image(
            'walday-preview-grid-3',
            waldaySecondaryThree,
            'Representative Walday list view',
            1200,
            800,
          ),
        ],
      },
    },
    es: {
      name: 'Walday',
      status: 'Prototipo funcional',
      statusMarker: 'Ejemplo de revisión — no es una afirmación del propietario',
      description:
        'Texto provisional de vista previa para la experiencia de planificación diaria de Walday.',
      problem:
        'Problema provisional: Walday explora cómo una vista diaria tranquila podría reducir la fricción al planificar.',
      audience: 'Audiencia provisional: personas que quieren un plan diario simple y sin ruido.',
      overview:
        'Resumen provisional de la composición de Walday. El texto final aprobado reemplazará este contenido de revisión.',
      capabilitiesHeading: 'Capacidades',
      technicalHeading: 'Implementación técnica',
      processHeading: 'Proceso de diseño y desarrollo',
      linksHeading: 'Enlaces del proyecto',
      galleryHeading: 'Experiencia del producto',
      capabilities: [
        {
          title: 'Vista diaria provisional',
          description: 'Descripción representativa para revisar el diseño únicamente.',
          state: 'implemented',
        },
        {
          title: 'Asistente de planificación provisional',
          description: 'Descripción representativa en progreso para revisar el diseño.',
          state: 'in-progress',
        },
        {
          title: 'Rutinas compartidas provisionales',
          description: 'Descripción representativa planificada para revisar el diseño.',
          state: 'planned',
        },
      ],
      technical: [
        {
          kind: 'stack',
          label: 'Stack de interfaz representativo',
          body: 'Descripción provisional usada solo para revisar la región técnica.',
          category: 'Interfaz',
        },
        {
          kind: 'stack',
          label: 'Stack de datos representativo',
          body: 'Descripción provisional usada solo para revisar la región técnica.',
          category: 'Datos',
        },
        {
          kind: 'architecture',
          label: 'Flujo de cliente representativo',
          body: 'Flujo solo de revisión: la vista diaria lee de un almacén de planes local, que se sincroniza con un calendario externo.',
        },
      ],
      architecture: {
        title: 'Arquitectura representativa de Walday',
        description:
          'Representación solo de revisión del flujo de Walday; no es evidencia de producción.',
        nodes: [
          { id: 'daily', label: 'Vista diaria', description: 'Capa de interfaz provisional.' },
          {
            id: 'plan',
            label: 'Almacén de planes',
            description: 'Capa de datos local provisional.',
          },
          { id: 'calendar', label: 'Sincronización de calendario', description: null },
        ],
        edges: [
          { from: 'daily', to: 'plan', label: 'lee' },
          { from: 'plan', to: 'calendar', label: 'sincroniza' },
        ],
      },
      process: [
        {
          title: 'Paso de descubrimiento representativo',
          body: 'Descripción provisional usada solo para revisar la región de proceso.',
        },
        {
          title: 'Paso de construcción representativo',
          body: 'Descripción provisional usada solo para revisar la región de proceso.',
        },
      ],
      links: [
        { kindLabel: 'Código fuente', label: 'Ejemplo representativo de código de Walday' },
        { kindLabel: 'Producto en vivo', label: 'Ejemplo representativo en vivo de Walday' },
      ],
      primary: image(
        'walday-preview-primary',
        waldayPrimary,
        'Vista principal representativa de Walday',
        1200,
        800,
      ),
      secondary: [
        image(
          'walday-preview-grid-1',
          waldaySecondaryOne,
          'Vista vertical representativa de Walday',
          900,
          1200,
        ),
        image(
          'walday-preview-grid-2',
          waldaySecondaryTwo,
          'Vista de detalle representativa de Walday',
          1200,
          800,
        ),
        image(
          'walday-preview-grid-3',
          waldaySecondaryThree,
          'Vista de lista representativa de Walday',
          1200,
          800,
        ),
      ],
      sequence: {
        label: 'Pantallas relacionadas de Walday',
        items: [
          image(
            'walday-preview-grid-2',
            waldaySecondaryTwo,
            'Vista de detalle representativa de Walday',
            1200,
            800,
          ),
          image(
            'walday-preview-grid-3',
            waldaySecondaryThree,
            'Vista de lista representativa de Walday',
            1200,
            800,
          ),
        ],
      },
    },
  },
};

const walplay: PreviewProductRecord = {
  productId: 'walplay',
  localeContent: {
    en: {
      name: 'Walplay',
      status: 'In development',
      statusMarker: 'Review example — not an owner claim',
      description:
        'Development preview placeholder describing the Walplay session-based experience.',
      problem:
        'Placeholder problem statement: Walplay explores playful, session-based interaction.',
      audience: 'Placeholder audience: people looking for a lightweight, playful product.',
      overview:
        'Placeholder overview for the Walplay composition. The final approved overview will replace this review-only text.',
      capabilitiesHeading: 'Capabilities',
      technicalHeading: 'Technical implementation',
      processHeading: 'Design and development process',
      linksHeading: 'Project links',
      galleryHeading: 'Product experience',
      capabilities: [
        {
          title: 'Session flow placeholder',
          description: 'Representative capability description for layout review only.',
          state: 'in-progress',
        },
        {
          title: 'Playful interaction placeholder',
          description: 'Representative planned capability description for layout review.',
          state: 'planned',
        },
      ],
      technical: [
        {
          kind: 'stack',
          label: 'Representative session stack',
          body: 'Placeholder stack description used only to review the technical region.',
          category: 'Runtime',
        },
        {
          kind: 'stack',
          label: 'Representative score stack',
          body: 'Placeholder stack description used only to review the technical region.',
          category: 'Data',
        },
        {
          kind: 'architecture',
          label: 'Representative session flow',
          body: 'Review-only flow: the session lobby hands control to the game engine, which records results in the score store.',
        },
      ],
      architecture: {
        title: 'Representative Walplay architecture',
        description: 'Review-only representation of the Walplay flow; not production evidence.',
        nodes: [
          { id: 'lobby', label: 'Session lobby', description: 'Provisional entry layer.' },
          { id: 'engine', label: 'Game engine', description: 'Provisional interaction layer.' },
          { id: 'score', label: 'Score store', description: null },
        ],
        edges: [
          { from: 'lobby', to: 'engine', label: 'starts' },
          { from: 'engine', to: 'score', label: 'records' },
        ],
      },
      process: [
        {
          title: 'Representative prototype step',
          body: 'Placeholder process description used only to review the process region.',
        },
        {
          title: 'Representative design iteration',
          body: 'Placeholder process description used only to review the process region.',
        },
      ],
      links: [
        { kindLabel: 'Source code', label: 'Representative Walplay source example' },
        { kindLabel: 'Live product', label: 'Representative Walplay live example' },
      ],
      primary: image(
        'walplay-preview-primary',
        walplayPrimary,
        'Representative Walplay primary view',
        1200,
        800,
      ),
      secondary: [
        image(
          'walplay-preview-grid-1',
          walplaySecondaryOne,
          'Representative Walplay session view',
          1200,
          800,
        ),
        image(
          'walplay-preview-grid-2',
          walplaySecondaryTwo,
          'Representative Walplay portrait view',
          900,
          1200,
        ),
        image(
          'walplay-preview-grid-3',
          walplaySecondaryThree,
          'Representative Walplay controls view',
          1200,
          800,
        ),
      ],
      sequence: {
        label: 'Related Walplay screens',
        items: [
          image(
            'walplay-preview-grid-1',
            walplaySecondaryOne,
            'Representative Walplay session view',
            1200,
            800,
          ),
          image(
            'walplay-preview-grid-3',
            walplaySecondaryThree,
            'Representative Walplay controls view',
            1200,
            800,
          ),
        ],
      },
    },
    es: {
      name: 'Walplay',
      status: 'En desarrollo',
      statusMarker: 'Ejemplo de revisión — no es una afirmación del propietario',
      description: 'Texto provisional de vista previa para la experiencia de sesiones de Walplay.',
      problem: 'Problema provisional: Walplay explora una interacción lúdica basada en sesiones.',
      audience: 'Audiencia provisional: personas que buscan un producto ligero y lúdico.',
      overview:
        'Resumen provisional de la composición de Walplay. El texto final aprobado reemplazará este contenido de revisión.',
      capabilitiesHeading: 'Capacidades',
      technicalHeading: 'Implementación técnica',
      processHeading: 'Proceso de diseño y desarrollo',
      linksHeading: 'Enlaces del proyecto',
      galleryHeading: 'Experiencia del producto',
      capabilities: [
        {
          title: 'Flujo de sesión provisional',
          description: 'Descripción representativa para revisar el diseño únicamente.',
          state: 'in-progress',
        },
        {
          title: 'Interacción lúdica provisional',
          description: 'Descripción representativa planificada para revisar el diseño.',
          state: 'planned',
        },
      ],
      technical: [
        {
          kind: 'stack',
          label: 'Stack de sesión representativo',
          body: 'Descripción provisional usada solo para revisar la región técnica.',
          category: 'Ejecución',
        },
        {
          kind: 'stack',
          label: 'Stack de puntuación representativo',
          body: 'Descripción provisional usada solo para revisar la región técnica.',
          category: 'Datos',
        },
        {
          kind: 'architecture',
          label: 'Flujo de sesión representativo',
          body: 'Flujo solo de revisión: la sala de sesiones cede el control al motor de juego, que registra los resultados en el almacén de puntuación.',
        },
      ],
      architecture: {
        title: 'Arquitectura representativa de Walplay',
        description:
          'Representación solo de revisión del flujo de Walplay; no es evidencia de producción.',
        nodes: [
          { id: 'lobby', label: 'Sala de sesiones', description: 'Capa de entrada provisional.' },
          {
            id: 'engine',
            label: 'Motor de juego',
            description: 'Capa de interacción provisional.',
          },
          { id: 'score', label: 'Almacén de puntuación', description: null },
        ],
        edges: [
          { from: 'lobby', to: 'engine', label: 'inicia' },
          { from: 'engine', to: 'score', label: 'registra' },
        ],
      },
      process: [
        {
          title: 'Paso de prototipo representativo',
          body: 'Descripción provisional usada solo para revisar la región de proceso.',
        },
        {
          title: 'Iteración de diseño representativa',
          body: 'Descripción provisional usada solo para revisar la región de proceso.',
        },
      ],
      links: [
        { kindLabel: 'Código fuente', label: 'Ejemplo representativo de código de Walplay' },
        { kindLabel: 'Producto en vivo', label: 'Ejemplo representativo en vivo de Walplay' },
      ],
      primary: image(
        'walplay-preview-primary',
        walplayPrimary,
        'Vista principal representativa de Walplay',
        1200,
        800,
      ),
      secondary: [
        image(
          'walplay-preview-grid-1',
          walplaySecondaryOne,
          'Vista de sesión representativa de Walplay',
          1200,
          800,
        ),
        image(
          'walplay-preview-grid-2',
          walplaySecondaryTwo,
          'Vista vertical representativa de Walplay',
          900,
          1200,
        ),
        image(
          'walplay-preview-grid-3',
          walplaySecondaryThree,
          'Vista de controles representativa de Walplay',
          1200,
          800,
        ),
      ],
      sequence: {
        label: 'Pantallas relacionadas de Walplay',
        items: [
          image(
            'walplay-preview-grid-1',
            walplaySecondaryOne,
            'Vista de sesión representativa de Walplay',
            1200,
            800,
          ),
          image(
            'walplay-preview-grid-3',
            walplaySecondaryThree,
            'Vista de controles representativa de Walplay',
            1200,
            800,
          ),
        ],
      },
    },
  },
};

export const previewProductContent: Readonly<Record<ProductId, PreviewProductRecord>> = {
  walday,
  walplay,
};

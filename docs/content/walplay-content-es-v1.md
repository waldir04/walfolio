# Walplay — Documento de contenido

**Versión:** 1.0  
**Estado:** Contenido y especificaciones visuales aprobados  
**Producto:** Walplay  
**Sitio web:** Walfolio  
**Última actualización:** 4 de diciembre de 2026

---

## Propósito del documento

Este documento consolida el contenido, los mensajes, los requisitos visuales y las decisiones de presentación aprobados para la página de detalle del proyecto Walplay en Walfolio.

Sirve como referencia editorial y visual para implementar la página.

La versión en inglés es la fuente editorial canónica. La versión en español debe ser una traducción fiel y natural que conserve el significado, el tono, la estructura y el nivel de detalle del contenido en inglés.

El documento también registra las capturas aprobadas para Product Experience, los requisitos del diagrama de arquitectura, los enlaces del proyecto y los requisitos de publicación.

El objetivo es presentar Walplay con precisión, destacando su propósito, funcionalidades implementadas, fundamentos técnicos y proceso de desarrollo, sin realizar afirmaciones que no estén respaldadas ni presentar funcionalidades planificadas como disponibles.

---

## 1. Introducción al producto

### Conoce Walplay

**Tu compañero personal para descubrir qué ver.**

Walplay es una aplicación de descubrimiento de entretenimiento que reúne películas y series en un solo lugar. Te permite explorar títulos, consultar información relevante, descubrir en qué plataformas están disponibles y organizar el contenido que quieres ver.

Con una experiencia sencilla y accesible, Walplay combina el descubrimiento de entretenimiento con la organización personal para facilitar la búsqueda de tu próxima película o serie.

---

## 2. El desafío

Encontrar algo para ver puede convertirse en una experiencia fragmentada.

Las películas y series están distribuidas entre diferentes plataformas de streaming, cada una con su propio catálogo y experiencia de descubrimiento. Explorar lo que está disponible suele implicar cambiar entre servicios, buscar información en distintos lugares y llevar el registro de los títulos mediante listas o notas separadas.

Walplay explora un enfoque más sencillo: reunir en un mismo lugar el descubrimiento de entretenimiento, la información de los títulos, la disponibilidad en plataformas y las colecciones personales.

El objetivo es facilitar la exploración de opciones, la decisión sobre qué ver y la organización de títulos interesantes, sin añadir complejidad innecesaria.

---

## 3. Para quién es

Walplay está diseñado para personas que disfrutan de las películas y series y utilizan una o varias plataformas de streaming para encontrar qué ver.

Es especialmente útil para quienes:

- Disfrutan explorando películas y series de diferentes géneros y categorías.
- Utilizan varias plataformas de streaming y buscan una forma práctica de consultar dónde está disponible el contenido.
- Les gusta llevar un registro de los títulos que quieren ver o guardar como favoritos.
- Prefieren una experiencia sencilla y organizada, sin distracciones innecesarias.
- Valoran tener la información del entretenimiento y sus colecciones personales en un mismo lugar.

Walplay está enfocado en espectadores individuales que buscan una forma más organizada de descubrir y llevar un registro del entretenimiento que les interesa.

---

## 4. Descripción general

Walplay reúne en una sola aplicación los principales pasos para descubrir y organizar contenido de entretenimiento.

Los usuarios pueden explorar películas y series mediante secciones de catálogo, buscar títulos específicos y consultar información detallada para conocer más sobre cada uno.

Al decidir qué ver, pueden consultar la disponibilidad en plataformas cuando esta información está disponible y guardar títulos interesantes en su lista de pendientes o favoritos. Estas colecciones personales están disponibles para usuarios invitados y se almacenan localmente en el navegador.

La experiencia está organizada alrededor de una interfaz adaptable, con soporte para inglés y español, que facilita el descubrimiento de entretenimiento tanto en computadores como en dispositivos móviles.

Walplay es un proyecto en evolución, cuya experiencia actual se centra en el descubrimiento y la organización personal. Las funcionalidades basadas en cuentas y una mayor personalización forman parte de su evolución planificada.

---

## 5. Experiencia del producto

La sección Experiencia del producto presenta siete capturas representativas de la aplicación implementada.

La galería utiliza una imagen principal y seis imágenes complementarias, conservando el diseño y el modelo de interacción existentes.

Los usuarios pueden abrir una imagen en un lightbox para inspeccionarla con mayor detalle. El lightbox permite escalar las imágenes proporcionalmente, desplazarse verticalmente para recorrer capturas largas y utilizar controles de zoom.

### Capturas aprobadas

Las siete capturas aprobadas representan las siguientes áreas de la aplicación:

| Captura | Nombre del archivo | Descripción | Tipo de imagen |
|---|---|---|---|
| Home | `home.png` | Vista principal de la aplicación y experiencia de descubrimiento de entretenimiento | Página completa |
| Browse | `browse.png` | Exploración del catálogo de películas y series | Página completa |
| Search | `search.png` | Experiencia de búsqueda unificada de películas y series | Página completa |
| Saved | `saved.png` | Experiencia de listas de pendientes y favoritos para usuarios invitados | Página completa |
| Settings | `settings.png` | Configuración y preferencias de la aplicación | Página completa |
| Title Details | `details.png` | Información detallada de una película o serie seleccionada | Página completa |
| Title Details with Trailer | `details_trailer.png` | Vista del área visible de la aplicación que muestra los detalles de un título junto con su tráiler promocional | Captura del viewport |

`home.png` es la imagen principal de la galería. Las otras seis capturas son imágenes complementarias.

La captura `details_trailer.png` representa únicamente el área visible de la aplicación dentro del viewport. No debe tratarse como una captura de página completa ni extenderse, recortarse o redimensionarse artificialmente para simular una.

### Organización aprobada de recursos

Las capturas se organizan por idioma.

```text
public/
└── projects/
    └── walplay/
        ├── en/
        │   ├── home.png
        │   ├── browse.png
        │   ├── search.png
        │   ├── saved.png
        │   ├── settings.png
        │   ├── details.png
        │   └── details_trailer.png
        └── es/
            ├── home.png
            ├── browse.png
            ├── search.png
            ├── saved.png
            ├── settings.png
            ├── details.png
            └── details_trailer.png
```

**Rutas de los recursos en producción:**

- Inglés: `/projects/walplay/en/`
- Español: `/projects/walplay/es/`

El directorio `/public` es la ubicación de origen dentro del repositorio. Las URL públicas de los recursos deben seguir las convenciones de la aplicación existente.

Las siete capturas deben estar disponibles en ambos directorios de idioma. Cada versión localizada debe corresponder al idioma activo de Walfolio.

### Comportamiento por idioma

La galería debe mostrar las capturas correspondientes al idioma activo de Walfolio:

- Walfolio en inglés muestra las capturas de `/projects/walplay/en/`.
- Walfolio en español muestra las capturas de `/projects/walplay/es/`.

Al cambiar el idioma activo, las imágenes de la galería deben actualizarse.

El lightbox debe utilizar las mismas fuentes de imágenes localizadas que la galería.

Debe existir un único componente de galería, no galerías separadas para cada idioma.

### Comportamiento aprobado del lightbox

El lightbox debe proporcionar una forma accesible y práctica de inspeccionar la captura seleccionada con mayor detalle, conservando las proporciones originales de la imagen.

Al abrir una imagen:

- Mostrar la imagen centrada dentro del lightbox.
- Ajustar inicialmente la imagen al ancho disponible, conservando su relación de aspecto.
- No recortar, estirar ni distorsionar la imagen.
- Tener en cuenta los controles y la navegación del modal al calcular el espacio disponible para la imagen.
- Permitir el desplazamiento vertical dentro del lightbox cuando una captura sea más alta que el viewport disponible.
- No reducir forzosamente las capturas largas hasta que todo su contenido quepa en el viewport si esto dificulta su lectura.
- Proporcionar controles de zoom para inspeccionar los detalles de la imagen.
- Ofrecer una forma de regresar a la vista inicial ajustada.
- Permitir navegar entre las imágenes desde el lightbox.
- Evitar el desplazamiento de la página de fondo mientras el lightbox esté abierto.
- Restaurar la página a su posición de desplazamiento anterior al cerrar el lightbox.
- Proporcionar una forma accesible de cerrar el modal.
- Mantener la navegación mediante teclado y una gestión adecuada del foco.

La captura `details_trailer.png` debe conservar sus dimensiones y relación de aspecto originales. Cuando quepa dentro del viewport disponible, debe mostrarse completa sin introducir desplazamiento interno innecesario.

El lightbox debe adaptarse tanto a capturas de página completa como a capturas del viewport, sin estirarlas, recortarlas ni forzarlas a un tamaño de visualización uniforme.

Estos requisitos aplican tanto a escritorio como a dispositivos móviles.

### Directrices para las capturas

Las capturas de página completa aprobadas utilizan un ancho de viewport de escritorio de 1440 píxeles CSS y la altura natural de la página completa.

Se aplican las siguientes directrices:

- Mantener un ancho de viewport consistente de 1440 píxeles CSS para las capturas de página completa en escritorio.
- Capturar la página completa con su altura natural según el contenido.
- Permitir que la altura de la imagen varíe de acuerdo con el contenido real.
- Conservar las dimensiones y la relación de aspecto originales de cada imagen.
- No recortar, estirar ni redimensionar artificialmente las capturas.
- Mantener `details_trailer.png` como una captura del viewport, no convertirla en una captura de página completa.
- Utilizar datos de ejemplo representativos.
- Mantener consistentes las preferencias y los estados visuales de la aplicación.
- No incluir información personal o sensible.

Las capturas móviles no forman parte del alcance de la publicación inicial.

**Estado de los recursos:** Selección de siete capturas y especificaciones de la galería aprobadas. La integración de los recursos y su revisión final siguen siendo actividades independientes de preparación para la publicación.

---

## 6. Funcionalidades y capacidades

Esta sección presenta las funcionalidades de Walplay de acuerdo con su implementación real y el alcance acordado para la primera versión.

Las funcionalidades deben agruparse según su estado actual. Las capacidades planificadas y exploratorias no deben presentarse como funcionalidades disponibles.

### Implementadas

Las siguientes capacidades están implementadas y están previstas para la primera versión:

1. **Descubrimiento de películas y series**  
   Explorar películas y series mediante secciones de catálogo de tendencias, popularidad y mejor valoradas.

2. **Exploración por categorías**  
   Explorar categorías del catálogo y cargar títulos adicionales.

3. **Búsqueda unificada**  
   Buscar películas y series mediante una experiencia de búsqueda unificada.

4. **Información detallada de títulos**  
   Consultar descripciones, datos principales, reparto, equipo de producción, temporadas, episodios, títulos similares y colecciones cuando estén disponibles.

5. **Disponibilidad en plataformas de streaming**  
   Consultar la disponibilidad en plataformas según la región seleccionada, cuando existan datos del proveedor.

6. **Colecciones personales para usuarios invitados**  
   Mantener listas separadas de pendientes y favoritos sin necesidad de crear una cuenta.

7. **Tráilers promocionales**  
   Acceder a vistas previas promocionales integradas desde YouTube cuando estén disponibles y sean activadas explícitamente por el usuario.

8. **Recomendaciones de descubrimiento**  
   Explorar recomendaciones de títulos basadas en la popularidad de los proveedores. Estas sugerencias no son personalizadas.

9. **Experiencia adaptable**  
   Utilizar la aplicación en diferentes tamaños de pantalla, tanto en computadores como en dispositivos móviles.

10. **Experiencia bilingüe**  
    Utilizar la aplicación en inglés o español.

11. **Fundamentos de accesibilidad**  
    Contar con fundamentos de estructura semántica e interacción mediante teclado.

12. **Atribución de proveedores**  
    Mostrar la atribución correspondiente a los proveedores de acuerdo con los requisitos aplicables.

### Planificadas

Las siguientes capacidades están planificadas para desarrollo futuro:

1. **Cuentas de usuario y autenticación**  
   Incorporar cuentas de usuario y autenticación para permitir una experiencia basada en cuentas.

2. **Preferencias de usuario**  
   Ampliar la aplicación con preferencias adicionales y opciones de personalización.

Estas capacidades todavía no están implementadas y deben presentarse como planificadas.

### Exploración futura

1. **Televisión en vivo (Live TV)**  
   Explorar la viabilidad y conveniencia de integrar funcionalidades de televisión en vivo. Esta posibilidad requiere una validación técnica y de producto adicional antes de considerarse una funcionalidad comprometida.

### Distinciones importantes del producto

- La disponibilidad en plataformas, los tráilers promocionales y las recomendaciones están implementados en el código, pero actualmente están controlados por feature flags desactivados por defecto. Están previstos para la primera versión, sujetos a las verificaciones requeridas de proveedores, cobertura, atribución y aspectos legales aplicables.
- La disponibilidad en plataformas depende de los datos de proveedores externos y de la cobertura regional.
- Los tráilers promocionales son vistas previas, no reproducción de películas o series dentro de la aplicación.
- Las recomendaciones se basan en la popularidad de los proveedores y no son personalizadas.
- Las listas de pendientes y favoritos de los usuarios invitados se almacenan localmente en el navegador.
- La aplicación actual no ofrece autenticación ni sincronización entre dispositivos.
- Las cuentas de usuario y las preferencias adicionales están planificadas, no disponibles actualmente.
- Live TV es una posibilidad exploratoria y no debe presentarse como una capacidad comprometida.
- Los fundamentos de accesibilidad no implican que la aplicación haya completado una auditoría formal de accesibilidad.

---

## 7. Implementación técnica

Walplay utiliza una aplicación frontend basada en React, respaldada por una API backend desarrollada con Node.js y Express.

El frontend es responsable de la interfaz de usuario, la navegación, la exploración del catálogo, los detalles de los títulos y las colecciones personales de usuarios invitados.

El backend proporciona el límite de acceso a los datos de entretenimiento y se comunica con TMDB mediante adaptadores de proveedores. También gestiona la validación y la caché en memoria con límites definidos.

La arquitectura actual mantiene los datos personales de usuarios invitados en el navegador, mientras que la información externa de entretenimiento se obtiene a través del backend.

### Stack tecnológico

**Frontend**

- React 19
- React DOM 19
- TypeScript 5.9
- Vite 7
- Tailwind CSS 4
- React Router 7
- TanStack Query 5
- Zod 4
- i18next
- Feature-Sliced Design
- Inter

**Backend**

- Node.js 22 LTS
- Express 5
- TypeScript 5.9
- Zod 4
- Adaptadores de proveedores para TMDB
- Caché en memoria con TTL

### Persistencia de datos

La aplicación utiliza localStorage versionado para almacenar localmente los datos relacionados con los usuarios invitados.

La información almacenada incluye:

- Títulos de la lista de pendientes.
- Títulos favoritos.
- Preferencia de idioma.
- Región seleccionada.

Las colecciones personales son gestionadas por el frontend y no se envían al backend.

La implementación actual no utiliza una base de datos ni persistencia de colecciones personales en el servidor.

Tampoco proporciona autenticación, sesiones de usuario ni sincronización entre dispositivos.

Las funcionalidades basadas en cuentas y las preferencias adicionales están planificadas para desarrollo futuro.

### Diagrama de arquitectura

El diagrama de arquitectura de Walplay es un recurso visual requerido para la sección Technical Implementation de la página de detalle del proyecto.

Debe representar los cinco componentes arquitectónicos principales y sus relaciones:

1. **Frontend — React SPA**
2. **Local Storage**
3. **Backend — Express API**
4. **Proveedor externo — TMDB**
5. **Integración de videos promocionales — YouTube**

El diagrama debe comunicar la separación de responsabilidades entre el frontend, la persistencia local en el navegador, los servicios backend, los datos externos de entretenimiento y la integración de videos promocionales.

El diagrama debe representar la implementación actual, no las funcionalidades planificadas basadas en cuentas.

#### 7.1. Frontend — React SPA

La aplicación React de una sola página es el componente principal con el que interactúan los usuarios.

Es responsable de:

- Renderizar la interfaz de la aplicación.
- Gestionar la navegación y la exploración del catálogo.
- Proporcionar la búsqueda unificada.
- Mostrar los detalles de películas y series.
- Gestionar las colecciones de pendientes y favoritos de usuarios invitados.
- Gestionar la selección de idioma y región.
- Leer y escribir las colecciones personales y preferencias almacenadas localmente.
- Solicitar información de entretenimiento mediante la API backend.
- Mostrar las experiencias de disponibilidad en plataformas y tráilers promocionales cuando estén habilitadas.
- Mostrar recomendaciones basadas en la popularidad de los proveedores cuando estén habilitadas.

El frontend no se comunica directamente con TMDB utilizando credenciales del proveedor.

El frontend sigue Feature-Sliced Design para organizar las funcionalidades y estructuras compartidas de la aplicación.

#### 7.2. Local Storage

Local Storage representa la capa de persistencia basada en el navegador.

Almacena información de la aplicación relacionada con usuarios invitados mediante localStorage versionado.

La información persistida incluye:

- Títulos de la lista de pendientes.
- Títulos favoritos.
- Preferencia de idioma.
- Región seleccionada.

La relación entre React SPA y Local Storage es bidireccional:

- El frontend lee la información almacenada localmente.
- El frontend escribe los cambios de la aplicación en localStorage.

Las colecciones personales permanecen en el navegador del usuario. No se envían al backend ni se sincronizan entre dispositivos.

Este componente debe representarse como persistencia local del navegador, no como una base de datos remota o un servicio de almacenamiento en la nube.

#### 7.3. Backend — Express API

La API Express proporciona los servicios backend que necesita el frontend.

Sus responsabilidades incluyen:

- Gestionar solicitudes de catálogo y descubrimiento.
- Gestionar solicitudes de búsqueda unificada.
- Gestionar solicitudes de detalles de títulos e información relacionada.
- Gestionar solicitudes de reparto, equipo de producción, temporadas, episodios, títulos similares y colecciones.
- Gestionar solicitudes de disponibilidad en plataformas cuando estén soportadas.
- Validar las solicitudes entrantes y los datos relevantes.
- Comunicarse con TMDB mediante adaptadores de proveedores.
- Aplicar caché en memoria con TTL y límites definidos.
- Devolver respuestas normalizadas de la API al frontend.

El backend mantiene las credenciales de los proveedores en el servidor.

No gestiona las listas de pendientes ni los favoritos de usuarios invitados y no proporciona autenticación, sesiones de usuario ni persistencia de colecciones personales en el servidor.

#### 7.4. Proveedor externo — TMDB

TMDB es el proveedor externo utilizado para obtener metadatos de entretenimiento e información relacionada.

Proporciona:

- Información de catálogo de tendencias, popularidad y títulos mejor valorados.
- Búsqueda de películas y series.
- Detalles y metadatos de títulos.
- Información de reparto y equipo de producción.
- Temporadas y episodios.
- Títulos similares y colecciones.
- Información de videos promocionales.
- Disponibilidad en plataformas de streaming mediante su integración con JustWatch, cuando esté soportada.

La API Express se comunica con TMDB para obtener la información requerida.

El backend gestiona las respuestas del proveedor y devuelve los datos relevantes al frontend mediante la API de la aplicación.

El frontend no necesita comunicarse directamente con TMDB para estas solicitudes.

La disponibilidad en plataformas depende de la cobertura regional y de la disponibilidad de datos del proveedor. Los términos aplicables, la atribución y los requisitos de publicación deben verificarse antes de habilitarla públicamente.

#### 7.5. Integración de videos promocionales — YouTube

YouTube proporciona la experiencia de videos promocionales integrados para los títulos compatibles.

La integración utiliza un embed con protección de privacidad y se activa explícitamente por el usuario.

El frontend carga la experiencia del video promocional cuando el usuario decide reproducir un tráiler disponible.

Esta integración es independiente del flujo principal de solicitudes de datos a TMDB.

La integración con YouTube está limitada a vistas previas promocionales. No proporciona reproducción de películas o series dentro de la aplicación.

La disponibilidad de los tráilers y el comportamiento de inserción dependen de la plataforma externa y de la disponibilidad del video seleccionado.

#### 7.6. Flujos principales de datos

El diagrama debe permitir comprender las siguientes relaciones y direcciones.

**Frontend ↔ Local Storage**

La React SPA lee y escribe las colecciones de usuarios invitados y las preferencias de la aplicación almacenadas localmente.

Esta conexión representa el modelo de persistencia local en el navegador.

**Frontend → Express API**

El frontend envía solicitudes relacionadas con la exploración del catálogo, búsqueda, detalles de títulos, información relacionada y disponibilidad en plataformas.

Estas solicitudes son gestionadas y validadas por el backend.

**Express API → TMDB**

El backend solicita metadatos de entretenimiento e información relacionada al proveedor externo mediante sus adaptadores.

**TMDB → Express API**

El proveedor externo devuelve la información solicitada al backend.

**Express API → Frontend**

El backend procesa la respuesta del proveedor y devuelve la información relevante al frontend.

**Frontend → YouTube**

Cuando un usuario activa explícitamente un tráiler promocional disponible, el frontend carga el embed correspondiente de YouTube con protección de privacidad.

Esta conexión representa la experiencia de videos promocionales, no el flujo principal de datos de entretenimiento.

Estas conexiones no deben dar a entender que el backend almacena colecciones personales, que el frontend contiene las credenciales de TMDB o que Walplay permite reproducir títulos dentro de la aplicación.

### Límites de la arquitectura

El diagrama debe comunicar con precisión la implementación actual.

No debe introducir ni dar a entender la existencia de:

- Una base de datos.
- Autenticación de usuarios o sesiones de cuenta.
- Persistencia en el servidor de las colecciones de usuarios invitados.
- Sincronización en la nube.
- Sincronización de colecciones personales entre dispositivos.
- Solicitudes directas del frontend a TMDB utilizando credenciales del proveedor.
- Reproducción de películas o series dentro de la aplicación.
- Una integración con YouTube gestionada como parte del flujo principal de solicitudes a la API de TMDB.
- Funcionalidades de televisión en vivo.

Estas capacidades no forman parte de la implementación actual.

### Requisitos visuales del diagrama de arquitectura

El diagrama público de arquitectura debe seguir el lenguaje visual aprobado de Walfolio.

Requisitos de implementación:

- Representar los cinco componentes arquitectónicos aprobados.
- Conservar sus responsabilidades y relaciones.
- Conservar la dirección y el significado de los flujos de datos.
- Mantener etiquetas breves y comprensibles.
- Utilizar conexiones direccionales claras entre los componentes.
- Distinguir visualmente el frontend, la persistencia local del navegador, el backend, el proveedor externo y la integración de videos promocionales.
- Mantener coherencia visual con la tipografía, los colores, las superficies y el espaciado existentes en Walfolio.
- Garantizar que el diagrama siga siendo legible en pantallas de escritorio y dispositivos móviles.
- Proporcionar etiquetas accesibles o una descripción textual equivalente.

La implementación pública preferida es un diagrama web editable basado en SVG/CSS e integrado en la página existente. No debe sustituirse por una imagen estática PNG/JPG ni por un diagrama Mermaid renderizado directamente.

Una representación Mermaid puede utilizarse como referencia técnica de la arquitectura y sus relaciones. No es la tecnología de renderizado requerida para el diagrama público.

El diagrama debe crearse a partir de los requisitos de arquitectura aprobados y validarse frente a la implementación real. No debe introducir componentes no respaldados ni funcionalidades futuras.

### Validación de arquitectura

Antes de la publicación, se debe verificar que el diagrama siga siendo coherente con la implementación real de la aplicación.

Si se encuentra una discrepancia entre el diagrama, la documentación técnica y el código fuente, debe reportarse en lugar de modificar silenciosamente la arquitectura o introducir componentes no respaldados.

### Limitaciones de la arquitectura

La arquitectura actual no incluye una base de datos, autenticación, sesiones de usuario, sincronización en la nube ni persistencia de colecciones personales en el servidor.

Los datos de las listas de pendientes y favoritos de usuarios invitados permanecen en el navegador donde fueron creados.

La información de entretenimiento y la disponibilidad en plataformas dependen de las API de proveedores externos, la cobertura regional y los términos aplicables de dichos proveedores.

Los tráilers promocionales dependen de la disponibilidad de YouTube y de las condiciones de inserción de videos.

La arquitectura actual proporciona una base para posibles funcionalidades futuras basadas en cuentas, pero estas capacidades no forman parte de la implementación actual.

---

## 8. Proceso de diseño y desarrollo

Walplay se desarrolló mediante un proceso iterativo que combinó exploración del producto, planificación técnica, decisiones de arquitectura, implementación y mejora continua.

El proyecto permitió aplicar Spec-Driven Development a una aplicación full-stack, utilizando especificaciones estructuradas y planes de implementación para mantener alineados los requisitos del producto, las decisiones técnicas y el código.

El proyecto se desarrolló de manera independiente, integrando la definición del producto, la arquitectura frontend y backend, la implementación, las pruebas y CI dentro de un mismo proceso de desarrollo.

### Discovery & Planning

El trabajo inicial se enfocó en definir el propósito del producto, sus capacidades principales y el alcance de la primera versión.

Los requisitos del producto y los límites de cada funcionalidad se organizaron progresivamente mediante especificaciones estructuradas para orientar la implementación.

### Design & Architecture

La estructura de la aplicación, la experiencia de usuario, los fundamentos técnicos y los flujos de datos se definieron y refinaron durante el desarrollo.

La arquitectura separa los datos personales almacenados en el navegador de la información externa de entretenimiento obtenida mediante el backend y las integraciones con proveedores.

La base técnica se diseñó para soportar la experiencia actual de descubrimiento y organización personal sin introducir requisitos de cuentas o datos personales almacenados en el servidor.

### Development

La aplicación se construyó de manera iterativa, implementando capacidades frontend y backend mediante especificaciones estructuradas de funcionalidades.

El proceso incluyó planificación técnica, descomposición de tareas, integraciones con API, estructuras reutilizables de la aplicación e implementación progresiva de las funcionalidades definidas.

### Testing & Refinement

Las pruebas y el refinamiento formaron parte del proceso de desarrollo.

El proyecto incluye pruebas automatizadas de frontend y backend, validación de tipos, linting, verificación de builds y controles de CI.

La aplicación se refinó de manera iterativa para mejorar la consistencia y confiabilidad de sus principales funcionalidades.

El proceso sigue siendo exploratorio e iterativo, en lugar de seguir una metodología rígida y predefinida.

---

## 9. Enlaces del proyecto

### Código fuente

El repositorio de Walplay está disponible públicamente:

[GitHub — Walplay](https://github.com/waldir04/walplay)

### Demo en vivo

La demo en vivo de Walplay está disponible públicamente:

[Demo en vivo — Walplay](https://walplay.waldir04.workers.dev/)

Verificada como públicamente accesible y funcional el 2026-12-15.

Las páginas de detalle en inglés y español de Walfolio usan la misma URL. No añadir parámetros de idioma ni rutas localizadas. La aplicación externa selecciona su propio idioma; Walfolio no controla ni promete el idioma de la aplicación externa.
---

## 10. Explora el ecosistema Wal

Walplay forma parte del ecosistema Wal, una colección de proyectos independientes creados para explorar el desarrollo de productos, la tecnología y las experiencias de usuario.

Cada proyecto tiene su propio propósito e identidad, aunque comparten el interés por construir productos digitales bien pensados.

Walday es otro proyecto del ecosistema, enfocado en la planificación diaria y la organización personal.

Walfolio reúne estos proyectos mediante un portafolio personal que presenta su propósito, proceso de desarrollo y fundamentos técnicos.

Explora otros proyectos del ecosistema Wal a medida que estén disponibles.

---

# Preparación para la publicación

La siguiente tabla registra el estado actual de aprobación y publicación de los materiales de la página de detalle de Walplay.

| Área | Estado | Notas |
|---|---|---|
| Introducción al producto | Aprobado | Contenido editorial aprobado |
| El desafío | Aprobado | Contenido editorial aprobado |
| Para quién es | Aprobado | Contenido editorial aprobado |
| Descripción general | Aprobado | Contenido editorial aprobado |
| Experiencia del producto | Aprobado | Estructura de la galería de siete imágenes y comportamiento actualizado del lightbox aprobados |
| Siete capturas de la aplicación | Pendiente | Integrar y revisar los siete recursos en inglés y español en las carpetas acordadas |
| Comportamiento de la galería por idioma | Aprobado | Una galería que muestra las capturas según el idioma activo |
| Comportamiento del lightbox | Aprobado | Visualización proporcional, desplazamiento vertical interno para capturas largas, zoom, bloqueo del scroll de fondo y restauración de la posición |
| Funcionalidades y capacidades | Aprobado | Funcionalidades implementadas, planificadas y exploratorias claramente diferenciadas |
| Implementación técnica | Aprobado | Basada en la arquitectura e implementación actuales de la aplicación |
| Diagrama de arquitectura | Pendiente | Crear el recurso visual editable y validarlo frente a la implementación |
| Proceso de diseño y desarrollo | Aprobado | Contenido editorial aprobado |
| Logo e identidad del producto | Pendiente | Preparar un recurso visual de alta resolución adecuado |
| Enlaces del proyecto | Aprobado | Repositorio público de GitHub y demo en vivo verificados (2026-12-15); la presentación del producto refleja el estado Disponible |
| Explora el ecosistema Wal | Aprobado | Contenido editorial aprobado; los enlaces deben reflejar la disponibilidad real de cada página |
| Funcionalidades de proveedores | Pendiente de verificación | Confirmar cobertura, términos aplicables, atribución y requisitos de publicación antes de habilitar disponibilidad, tráilers y recomendaciones |
| Recursos visuales de terceros | Pendiente de verificación | Revisar los requisitos de uso y atribución aplicables a las marcas de proveedores y las imágenes de títulos |
| Revisión de accesibilidad | Pendiente | Realizar validaciones manuales con tecnologías de asistencia y diferentes tamaños de pantalla |
| Despliegue en producción | Pendiente | No se ha verificado ningún despliegue público en producción |
| Contenido en español | Aprobado | Traducción aprobada; falta validar la paridad en la implementación final |

---

# Notas de implementación

El contenido y las especificaciones visuales de este documento son referencias aprobadas para la página de detalle del proyecto Walplay.

La implementación debe:

1. Reutilizar la estructura de página y los componentes compartidos existentes en Walfolio.
2. Sustituir el contenido desactualizado o provisional por los textos aprobados.
3. Mantener la paridad entre inglés y español, utilizando la versión en inglés como fuente editorial canónica.
4. Integrar las siete capturas seleccionadas utilizando la estructura de directorios y los nombres de archivo especificados.
5. Utilizar `home.png` como imagen principal de la galería y las otras seis capturas como imágenes complementarias.
6. Garantizar que el idioma activo determine las fuentes de las capturas.
7. Conservar las dimensiones y la relación de aspecto originales de cada captura.
8. Tratar `details_trailer.png` como una captura del viewport, no como una captura de página completa.
9. Implementar el comportamiento aprobado de la galería y el lightbox, incluido el desplazamiento interno para imágenes largas, el zoom, el bloqueo del scroll de fondo y la restauración de su posición.
10. Crear e integrar el diagrama de arquitectura de acuerdo con los requisitos aprobados, sin modificar su significado ni introducir elementos técnicos no respaldados.
11. Incluir el enlace al repositorio público de GitHub.
12. Incluir la tarjeta aprobada de Demo en vivo junto a la tarjeta de GitHub usando el componente existente Project Link Card, con `https://walplay.waldir04.workers.dev/` en ambos idiomas.
13. Evitar rediseñar la página o introducir funcionalidades no relacionadas.

No inventar capturas, logos, detalles de arquitectura, capacidades del producto ni estados de publicación que no estén respaldados.

No dar a entender que las verificaciones pendientes de accesibilidad, proveedores, aspectos legales o despliegue ya se han completado.

El proyecto debe presentarse como un producto en evolución con estado Disponible, no como una aplicación lanzada en producción.

La aprobación del contenido y de las especificaciones visuales no significa automáticamente que todos los recursos ya hayan sido integrados en la página.
La implementación y la validación final deben realizarse por separado de la aprobación editorial y visual.

---

**Estado del documento:** Versión 1.0 — Contenido y especificaciones visuales aprobados.  
**Fuente editorial:** Versión en inglés.  
**Requisito de traducción:** Versión en español fiel y natural, con paridad completa de contenido.
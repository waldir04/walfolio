# Walfolio — Home Page

## Documento maestro de contexto, contenido y decisiones

**Última actualización:** 9 de diciembre de 2026  
**Estado:** Documento de referencia actualizado  
**Producto:** Walfolio  
**Tipo:** Sitio web personal / Portafolio profesional

---

## 1. Propósito del documento

Este documento centraliza la visión, estructura, contenido y decisiones de diseño del Home de Walfolio.

Su propósito es servir como fuente de referencia para futuras conversaciones, especificaciones, tareas de implementación y revisiones del sitio.

No sustituye las especificaciones técnicas de cada funcionalidad. Las decisiones aprobadas se distinguen de las propuestas y de los aspectos pendientes de validación.

El contenido debe representar de forma auténtica la experiencia, personalidad y trabajo de Waldir, sin exageraciones, afirmaciones no verificadas ni información inventada.

---

## 2. Identidad y propósito de Walfolio

Walfolio es el portafolio personal de Waldir. No es un sitio comercial ni una página corporativa de los productos del ecosistema Wal.

La identidad se organiza de la siguiente manera:

- **Waldir:** la persona y el desarrollador.
- **Wal:** el ecosistema de productos personales que Waldir construye.
- **Walfolio:** la plataforma donde presenta su perfil profesional, experiencia, proyectos y proceso de desarrollo.

El sitio debe transmitir una imagen profesional, cercana y auténtica. Debe mostrar tanto la experiencia profesional como la capacidad de desarrollar productos propios, aprender nuevas tecnologías y evolucionar como desarrollador.

El enfoque principal del perfil es Frontend Development, con experiencia en React, Angular y otras tecnologías web. También se busca mostrar interés y aprendizaje en desarrollo backend y Full Stack, sin presentar estas áreas como experiencia profesional consolidada cuando no corresponde.

---

## 3. Objetivos del Home

El Home debe permitir que una persona que visite el portafolio pueda:

1. Conocer rápidamente quién es Waldir y cuál es su perfil profesional.
2. Identificar sus principales habilidades y tecnologías.
3. Entender su experiencia profesional y los proyectos en los que ha participado.
4. Conocer los productos que ha construido dentro del ecosistema Wal.
5. Explorar sus presentaciones en video cuando existan.
6. Conocer un aspecto personal de su vida fuera del desarrollo.
7. Contactarlo directamente por correo electrónico o LinkedIn.

El contenido debe ser fácil de recorrer, visualmente organizado y coherente en escritorio y dispositivos móviles.

---

## 4. Estructura del Home

El orden aprobado de las secciones es:

1. Hero
2. Skills & Capabilities
3. About Me
4. Professional Experience
5. Wal Ecosystem
6. Video Introductions
7. Life Outside Code
8. Contact
9. Footer

Las secciones deben conservar una jerarquía visual clara y una separación suficiente entre ellas.

La navegación debe permitir acceder a las secciones principales mediante enlaces internos.

---

## 5. Idiomas y localización

El sitio debe estar disponible en inglés y español.

La paridad bilingüe es un requisito para todo el contenido público del Home. No basta con traducir los títulos: también deben estar disponibles las descripciones, etiquetas, botones, enlaces, estados y mensajes visibles.

### 5.1. Criterios de traducción

- El inglés debe ser natural, claro y profesional, evitando construcciones innecesariamente complejas.
- El español debe sonar natural y no ser una traducción literal forzada del inglés.
- Ambas versiones deben comunicar la misma información.
- No deben existir diferencias en los hechos, responsabilidades, tecnologías o alcance de las afirmaciones.
- Los nombres de productos, empresas y tecnologías deben conservarse.
- Los títulos y etiquetas de navegación deben estar localizados.
- Los textos de accesibilidad también deben estar disponibles en ambos idiomas.

### 5.2. Selector de idioma

El selector de idioma debe estar disponible en la navegación.

En escritorio debe integrarse visualmente con el resto del menú. En dispositivos móviles debe estar disponible dentro del menú hamburguesa.

Se prefiere utilizar un icono de bandera como elemento visual del selector, manteniendo una identificación accesible del idioma seleccionado.

### 5.3. Navegación bilingüe

| English                 | Español                   |
| ----------------------- | ------------------------- |
| Home                    | Inicio                    |
| Skills & Capabilities   | Habilidades y capacidades |
| About Me                | Sobre mí                  |
| Professional Experience | Experiencia profesional   |
| Wal Ecosystem           | Ecosistema Wal            |
| Video Introductions     | Presentaciones en video   |
| Life Outside Code       | Mi vida fuera del código  |
| Contact                 | Contacto                  |

---

## 6. Identidad visual y referencias de diseño

### 6.1. Referencia principal

La referencia visual principal es Airfolio.

Se utilizaron como referencia los archivos:

- `style_guide`
- `01`
- `02`
- `03`
- `04`
- `05`
- `06`

Las referencias disponibles corresponden a diseños de escritorio. No deben interpretarse como especificaciones de diseño móvil.

La implementación debe adaptar el lenguaje visual a dispositivos móviles sin asumir que las composiciones de escritorio se pueden trasladar directamente.

### 6.2. Tipografía

**Inter** es la tipografía definida para el sitio.

### 6.3. Paleta de colores

| Uso                   | Color     |
| --------------------- | --------- |
| Fondo claro principal | `#F5F8FF` |
| Azul oscuro principal | `#1C1C58` |
| Azul secundario       | `#3E3E70` |
| Azul de acento        | `#255BF8` |
| Verde de acento       | `#088D84` |
| Magenta de acento     | `#AA29A0` |
| Fondo alternativo     | `#F0F9F8` |

La paleta debe utilizarse de forma coherente, manteniendo contraste suficiente entre texto, fondos, elementos interactivos y estados.

### 6.4. Composición visual

Se pueden utilizar:

- Secciones con composiciones diagonales.
- Alternancia entre imágenes y contenido textual.
- Tarjetas con jerarquía visual clara.
- Espacios amplios entre secciones.
- Elementos visuales que ayuden a diferenciar cada bloque sin sobrecargar la interfaz.

La composición debe priorizar legibilidad, claridad y consistencia.

### 6.5. Diseño responsive

El Home debe funcionar correctamente en escritorio, tablet y dispositivos móviles.

En móvil:

- La navegación principal debe convertirse en un menú hamburguesa.
- El menú debe disponer de un control claro para abrir y cerrar.
- El selector de idioma debe estar disponible dentro del menú.
- Las tarjetas y composiciones de varias columnas deben adaptarse a una disposición vertical.
- Las imágenes deben conservar sus proporciones y utilizar un recorte apropiado cuando sea necesario.
- Los textos deben mantener una jerarquía legible.
- No debe existir scroll horizontal no intencional.

---

## 7. Hero

### 7.1. Objetivo

Presentar de forma directa el perfil profesional de Waldir, destacando su experiencia como desarrollador frontend y su capacidad de adaptación y aprendizaje.

### 7.2. Composición

- Texto en el lado izquierdo.
- Fotografía personal en el lado derecho.
- Título profesional claramente visible.
- Descripción introductoria.
- GitHub social link: icon plus visible text shown as a secondary pill treatment.

No se debe duplicar el enlace de Contact en el Hero.

### 7.3. Título

**English:**

Frontend Developer

**Español:**

Desarrollador Frontend

### 7.4. Descripción aprobada

**English:**

I'm a frontend developer with over 12 years of experience building web applications and turning ideas into practical digital solutions.

I'm a persistent and adaptable person who enjoys learning and taking on new challenges. I learn quickly, feel comfortable exploring new technologies, and enjoy finding better ways to solve problems. I strive to build robust and scalable products, following good development practices that support their long-term maintenance and evolution. Throughout my career, I've worked with different technologies, teams, and projects, which has helped me adapt to new environments and continue growing as a developer.

**Español:**

Soy desarrollador frontend con más de 12 años de experiencia construyendo aplicaciones web y transformando ideas en soluciones digitales prácticas.

Me considero una persona perseverante y adaptable, a la que le gusta aprender y asumir nuevos retos. Aprendo rápido, me siento cómodo explorando nuevas tecnologías y disfruto encontrar mejores formas de resolver problemas. Busco desarrollar productos sólidos y escalables, aplicando buenas prácticas que faciliten su mantenimiento y evolución. A lo largo de mi carrera he trabajado con diferentes tecnologías, equipos y proyectos, lo que me ha permitido adaptarme a nuevos entornos y seguir creciendo como desarrollador.

### 7.5. Imagen

Ruta:

`public/images/home/hero-portrait.jpeg`

La imagen debe conservar su proporción original. Se pueden ajustar `object-fit` y `object-position` para conseguir una composición adecuada sin deformarla.

El texto alternativo debe describir la fotografía de forma apropiada.

---

## 8. Skills & Capabilities

### 8.1. Objetivo

Mostrar las principales áreas de conocimiento y capacidades profesionales de Waldir, destacando su experiencia frontend y su evolución hacia una comprensión más amplia del desarrollo de software.

### 8.2. Diseño

La sección debe utilizar tarjetas con:

- Icono conceptual.
- Nombre de la habilidad.
- Descripción breve.
- Tecnologías o conceptos relacionados.

No se deben utilizar porcentajes, barras de progreso ni niveles numéricos para representar habilidades.

### 8.3. Habilidades principales

#### 1. Frontend Development

**Icono:** `code-2`

**English:**

Building responsive and user-friendly web applications using modern frontend technologies, with a focus on clean code, reusable components, and maintainable solutions.

**Español:**

Desarrollo de aplicaciones web responsivas y fáciles de usar con tecnologías frontend modernas, enfocándome en código limpio, componentes reutilizables y soluciones fáciles de mantener.

**Tags:**

- React
- TypeScript
- JavaScript
- Angular

#### 2. Frontend Architecture

**Icono:** `blocks`

**English:**

Structuring frontend applications with reusable components and maintainable architectures, choosing the right approach based on project requirements, including microfrontends when appropriate.

**Español:**

Estructuración de aplicaciones frontend mediante componentes reutilizables y arquitecturas fáciles de mantener, eligiendo el enfoque adecuado según las necesidades del proyecto, incluyendo microfrontends cuando sea necesario.

**Tags:**

- Component Architecture
- Feature-Sliced Design (FSD)
- Microfrontends
- Single-SPA

**Consideraciones:**

Feature-Sliced Design se ha aprendido y aplicado en proyectos React; no debe presentarse como una metodología utilizada durante toda la trayectoria profesional.

Los microfrontends deben mencionarse como un enfoque que se utiliza cuando las necesidades del proyecto lo justifican.

#### 3. State Management & API Integration

**Icono:** `workflow`

**English:**

Managing application state and integrating APIs to handle data flow, synchronize information, and build reliable interactions between frontend applications and backend services.

**Español:**

Gestión del estado de las aplicaciones e integración de APIs para manejar el flujo de datos, sincronizar información y construir interacciones confiables entre las aplicaciones frontend y los servicios backend.

**Tags:**

- Redux
- Redux-Observable
- RxJS
- REST APIs
- GraphQL

#### 4. Testing & Code Quality

**Icono:** `test-tube`

**English:**

Writing and maintaining tests to validate application behavior, prevent regressions, and improve code reliability. Applying testing practices and coverage goals to build maintainable and dependable solutions.

**Español:**

Desarrollo y mantenimiento de pruebas para validar el comportamiento de las aplicaciones, prevenir regresiones y mejorar la confiabilidad del código. Aplicación de buenas prácticas de testing y objetivos de cobertura para construir soluciones mantenibles y confiables.

**Tags:**

- Vitest
- Jest
- React Testing Library
- MSW
- Jasmine

**Consideraciones:**

La cobertura superior al 90 % corresponde al proyecto de Aeroméxico. No debe generalizarse como una métrica de todos los proyectos.

#### 5. Performance & Optimization

**Icono:** `gauge`

**English:**

Improving application performance through efficient rendering, optimized data handling, and performance analysis to create faster and smoother user experiences.

**Español:**

Mejora del rendimiento de las aplicaciones mediante renderizado eficiente, optimización del manejo de datos y análisis de desempeño para ofrecer experiencias más rápidas y fluidas.

**Tags:**

- Lighthouse
- React Developer Tools
- Browser DevTools
- Web Performance

**Consideraciones:**

TanStack Virtual corresponde a la experiencia en Royal Caribbean y no debe presentarse como una tecnología utilizada de forma general en todos los proyectos.

#### 6. Full-Stack Development

**Icono:** `layers`

Esta tarjeta representa un área de aprendizaje y crecimiento, no una especialidad profesional consolidada.

**English:**

Expanding my knowledge beyond frontend development, exploring backend technologies, APIs, and databases to build a more complete understanding of full-stack applications.

**Español:**

Ampliando mis conocimientos más allá del frontend, explorando tecnologías backend, APIs y bases de datos para desarrollar una comprensión más completa de las aplicaciones Full Stack.

**Tags:**

- Node.js
- PostgreSQL
- Backend Fundamentals

**Consideraciones:**

Node.js debe presentarse como una tecnología que Waldir está explorando y aprendiendo, no como una especialidad backend consolidada.

### 8.4. Development Tools & Practices

Esta área se presenta como un complemento discreto a las seis tarjetas principales, no como una séptima habilidad equivalente.

**English — propuesta:**

Tools and practices that support a structured and efficient software development workflow.

**Español — propuesta:**

Herramientas y prácticas que contribuyen a un flujo de desarrollo de software estructurado y eficiente.

**Tags:**

- Kiro Specs
- Spec-Driven Development (SDD)

**Consideraciones:**

Kiro Specs es una herramienta. Spec-Driven Development (SDD) es un enfoque de desarrollo. No deben tratarse como si fueran lo mismo.

---

## 9. About Me

### 9.1. Objetivo

Presentar una dimensión más personal de Waldir como desarrollador, explicando su motivación por aprender, resolver problemas, colaborar y seguir creciendo profesionalmente.

### 9.2. Composición

- Fotografía en el lado izquierdo.
- Texto en el lado derecho.
- Diseño coherente con la identidad visual general.
- Adaptación vertical en dispositivos móviles.

### 9.3. Contenido aprobado

**English:**

I'm someone who enjoys learning, solving problems, and taking on new challenges. Over the years, frontend development has become a big part of who I am as a developer, and I genuinely enjoy creating web experiences and finding better ways to solve problems.

I want to keep growing in frontend while exploring new areas of software development, especially backend technologies and full-stack engineering. I'm curious about how things work beyond the user interface, and I enjoy learning new technologies that help me see the bigger picture of building a product.

I consider myself a dedicated, persistent, and adaptable person. I don't give up easily when facing a challenge, and I believe there's always something new to learn. I also really enjoy working with others, learning from their experiences, and sharing what I know whenever I can.

For me, being a developer is not just about writing code. It's also about staying curious, working together, and finding ways to keep getting better, both professionally and personally.

**Español:**

Soy una persona a la que le gusta aprender, resolver problemas y asumir nuevos retos. A lo largo de los años, el desarrollo frontend se ha convertido en una parte importante de quien soy como desarrollador, y realmente disfruto crear experiencias web y encontrar mejores formas de resolver problemas.

Quiero seguir creciendo en frontend mientras exploro otras áreas del desarrollo de software, especialmente las tecnologías backend y el desarrollo Full Stack. Me da curiosidad entender cómo funcionan las cosas más allá de la interfaz y disfruto aprender nuevas tecnologías que me permitan tener una visión más completa de cómo se construye un producto.

Me considero una persona dedicada, perseverante y adaptable. No me rindo fácilmente ante los retos y creo que siempre hay algo nuevo por aprender. También disfruto mucho trabajar con otras personas, aprender de sus experiencias y compartir lo que sé cuando tengo la oportunidad.

Para mí, ser desarrollador no se trata solamente de escribir código. También significa mantener la curiosidad, trabajar en equipo y encontrar nuevas formas de seguir mejorando, tanto profesional como personalmente.

### 9.4. Imagen

Ruta:

`public/images/home/about-me.jpeg`

La fotografía debe conservar sus proporciones originales y adaptarse a la composición responsive.

---

## 10. Professional Experience

### 10.1. Objetivo

Mostrar la trayectoria profesional de Waldir, destacando las empresas, proyectos, responsabilidades y tecnologías con las que ha trabajado.

La sección debe comunicar experiencia real y participación efectiva, sin exagerar responsabilidades ni atribuirse logros colectivos como individuales.

### 10.2. Diseño y organización

- La sección debe aprovechar todo el ancho horizontal disponible.
- No debe incluir una imagen lateral.
- Las experiencias deben organizarse por empresa.
- Globant debe ser la experiencia principal y contener los proyectos de sus diferentes clientes.
- Los proyectos de Globant deben mostrarse como elementos anidados dentro de la experiencia de la empresa.
- Las tarjetas pueden tener alturas variables de acuerdo con su contenido.
- Debe conservarse una jerarquía visual clara entre empresa, cargo, fechas, ubicación, proyectos, descripciones y tecnologías.
- No se debe forzar que todas las tarjetas tengan la misma altura si esto perjudica la legibilidad.
- Collapsed Globant client disclosures use reduced bottom spacing so the nested list stays compact without compressing expanded content.

### 10.3. Criterio de redacción

Todas las descripciones deben mantener una voz narrativa consistente:

- **Inglés:** primera persona implícita, sin necesidad de repetir el pronombre “I”. Ejemplos: _Worked, Developed, Contributed, Led, Participated_.
- **Español:** primera persona explícita. Ejemplos: _Trabajé, Desarrollé, Contribuí, Lideré, Participé_.

No utilizar tercera persona para describir las actividades de Waldir. Evitar expresiones como _Trabajó, Desarrolló, Asumió_ o _Participó_ cuando el sujeto es Waldir.

Se deben conservar los matices de participación. Por ejemplo, _Contributed_ no debe convertirse en _Led_ si no hubo liderazgo efectivo.

### 10.4. Globant

**Cargo:** Senior Web UI Developer  
**Ubicación:** Bogotá, Colombia  
**Periodo:** July 2020 – October 2026

**English:**

Worked as a Senior Web UI Developer on projects for international clients across different industries, including entertainment, tourism, aviation, and sports. Contributed to the development and evolution of web applications, collaborating with distributed and cross-functional teams, including teams where English was the primary language of communication. Adapted to different products, technical requirements, and development environments while contributing to frontend solutions tailored to each client's needs.

**Español:**

Trabajé como Senior Web UI Developer en proyectos para clientes internacionales de diferentes industrias, incluyendo entretenimiento, turismo, aviación y deportes. Contribuí al desarrollo y evolución de aplicaciones web, colaborando con equipos distribuidos y multidisciplinarios, incluidos equipos donde el inglés era el idioma principal de comunicación. Me adapté a diferentes productos, requerimientos técnicos y entornos de desarrollo, aportando soluciones frontend ajustadas a las necesidades de cada cliente.

**Tecnologías generales:**

- React
- TypeScript
- JavaScript
- Angular
- AngularJS
- Redux
- Kiro Specs
- Spec-Driven Development (SDD)

Node.js no debe incluirse como tecnología general de Globant, ya que corresponde a formación y aprendizaje, no a una responsabilidad profesional general durante esta experiencia.

### 10.5. Proyectos dentro de Globant

#### Pluto TV

**English:**

Developed and maintained frontend features for the official Pluto TV application using React and Redux. Migrated the ad-view tracking module from Redux-Saga to Redux-Observable over approximately three months, with no errors reported after deployment to TVs and set-top box devices.

**Español:**

Desarrollé y mantuve funcionalidades frontend para la aplicación oficial de Pluto TV utilizando React y Redux. Migré el módulo de seguimiento de visualizaciones de anuncios de Redux-Saga a Redux-Observable durante aproximadamente tres meses, sin errores reportados después del despliegue en televisores y dispositivos set-top box.

**Tecnologías:**

- React
- Redux
- Redux-Saga
- Redux-Observable

#### Aeroméxico

**English:**

Developed frontend features for a React 19 SPA focused on managing DRL, DMN, and CSV business rules. Built a custom CSV editor and implemented the DMN editor using `@kie-tools/dmn-editor-standalone`. Contributed to resolving issues in the DRL editor, implemented validations with Zod and React Hook Form, and maintained a test suite with more than 90% coverage. Used Kiro Specs as part of a Spec-Driven Development workflow.

**Español:**

Desarrollé funcionalidades frontend para una SPA con React 19 enfocada en la gestión de reglas de negocio DRL, DMN y CSV. Construí un editor CSV personalizado e implementé el editor DMN con `@kie-tools/dmn-editor-standalone`. Contribuí a la solución de issues del editor DRL, implementé validaciones con Zod y React Hook Form, y mantuve una suite de pruebas con más del 90 % de cobertura. Utilicé Kiro Specs dentro de un flujo de Spec-Driven Development.

**Tecnologías:**

- React 19
- TypeScript
- Vite
- Tailwind CSS
- AG Grid
- DMN Editor
- Zod
- React Hook Form
- Vitest
- React Testing Library
- MSW
- Kiro Specs

#### Royal Caribbean

**English:**

Contributed to the development and maintenance of a web application for managing onboard cruise operations, including activity scheduling and menu configuration. Played an important role in building a notification feature from scratch, integrating notification designs with API data, and contributing to the virtualization of the notification list using TanStack Virtual. Also contributed to improvements, issue resolution, and new features.

**Español:**

Contribuí al desarrollo y mantenimiento de una aplicación web para gestionar operaciones a bordo de cruceros, incluyendo la programación de actividades y la configuración de menús. Tuve una participación importante en la construcción de una funcionalidad de notificaciones desde cero, integrando los diseños de notificaciones con datos del API y colaborando en la virtualización del listado mediante TanStack Virtual. También contribuí a mejoras, solución de issues y nuevas funcionalidades.

**Tecnologías:**

- React
- TypeScript
- TanStack Virtual

#### Disney Parks

**English:**

Contributed to two projects using Angular and AngularJS, developing frontend features and integrating applications with ServiceNow APIs. Took responsibility for the frontend development and maintenance of an existing AngularJS application, participating in technical decisions and defining implementation approaches.

**Español:**

Contribuí en dos proyectos con Angular y AngularJS, desarrollando funcionalidades frontend e integrando aplicaciones con APIs de ServiceNow. Asumí la responsabilidad del desarrollo y mantenimiento frontend de una aplicación existente con AngularJS, participando en decisiones técnicas y definiendo enfoques de implementación.

**Tecnologías:**

- Angular
- AngularJS
- JavaScript
- ServiceNow APIs

#### Sportian

**English:**

Developed frontend components and features for a React application that integrated Power BI Embedded dashboards. Participated in technical decisions related to the application and dashboard integration, collaborating with the Power BI specialist to ensure their correct implementation.

**Español:**

Desarrollé componentes y funcionalidades frontend para una aplicación React que integraba dashboards de Power BI Embedded. Participé en decisiones técnicas relacionadas con la aplicación y la integración de dashboards, colaborando con el especialista de Power BI para garantizar su correcta implementación.

**Tecnologías:**

- React
- Power BI Embedded

### 10.6. Scotiabank Colpatria

**Cargo:** Frontend Developer  
**Ubicación:** Bogotá, Colombia  
**Periodo:** September 2018 – July 2020

**English:**

Led the frontend development of the first version of the Pagos PSE Personas application using Angular, from its initial implementation through production release. Developed a reusable validation module using OTP and card PIN verification to confirm transactions, which was later used by other teams.

Contributed to the development and maintenance of the Virtual Banking application, built with Angular and based on a microfrontend architecture using Single-SPA. Implemented features such as credit card activation and played an important role in developing the first version of an independent authentication application that supported the platform.

Developed and maintained reusable visual components in a shared React repository. Participated in technical decisions, Pull Request reviews, and quality assessments using Lighthouse.

**Español:**

Lideré el desarrollo frontend de la primera versión de la aplicación Pagos PSE Personas con Angular, desde su implementación inicial hasta su salida a producción. Desarrollé un módulo reutilizable de validación mediante OTP y PIN de tarjetas para confirmar transacciones, posteriormente utilizado por otros equipos.

Participé en el desarrollo y mantenimiento de la aplicación de Banca Virtual, construida con Angular y basada en microfrontends con Single-SPA. Implementé funcionalidades como la activación de tarjetas de crédito y tuve un papel importante en el desarrollo de la primera versión de una aplicación de autenticación independiente que daba soporte a la plataforma.

Desarrollé y mantuve componentes visuales reutilizables en un repositorio compartido de React. Participé en decisiones técnicas, revisiones de Pull Requests y evaluaciones de calidad mediante Lighthouse.

**Tecnologías:**

- Angular
- React
- TypeScript
- JavaScript
- Single-SPA
- Microfrontends
- RxJS
- Sass
- Jasmine
- Lighthouse
- Google Analytics

### 10.7. Domicilios.com (ClickDelivery)

**Cargo:** Frontend Developer  
**Ubicación:** Bogotá, Colombia  
**Periodo:** March 2016 – September 2018

**English:**

Worked on two applications within the Domicilios.com ecosystem. Contributed to the development and maintenance of the internal operations Backoffice using AngularJS, implementing new features, improving existing ones, and fixing issues.

Also participated in building a new restaurant application with Angular, from its initial development through its first release, allowing restaurants to manage menus, products, and orders.

Developed the frontend interface and integrated Socket.IO to implement an internal real-time chat. Participated in technical decisions across the projects.

**Español:**

Trabajé en dos aplicaciones del ecosistema Domicilios.com. Contribuí al desarrollo y mantenimiento del Backoffice interno de operaciones con AngularJS, implementando nuevas funcionalidades, mejorando las existentes y solucionando errores.

También participé en la construcción de una nueva aplicación para restaurantes con Angular, desde su desarrollo inicial hasta su primera versión, permitiendo administrar menús, productos y pedidos.

Desarrollé la interfaz frontend e integré Socket.IO para implementar un chat interno en tiempo real. Participé en decisiones técnicas de los proyectos.

**Tecnologías:**

- AngularJS
- Angular
- JavaScript
- HTML
- Sass
- Bootstrap
- Socket.IO
- Jasmine

### 10.8. Joonik S.A.S.

**Cargo:** Backend Developer  
**Ubicación:** Barranquilla, Colombia  
**Periodo:** June 2014 – February 2016

**English:**

Worked on internal products and projects for external clients, contributing to both backend and frontend development.

Took responsibility for Elemaint, an internal task management application built with Ruby on Rails, Spine.js, and CoffeeScript. Worked on new features, maintenance, issue resolution, and technical decisions.

Contributed to Contratosmart, a contract generation application based on templates and built with Laravel and AngularJS, and occasionally collaborated on Customela, a payroll management application built with Laravel and Backbone.js.

For external projects, maintained an API built with Node.js and participated in the full-stack development of another project using CakePHP and Knockout.js.

**Español:**

Trabajé en productos internos y proyectos para clientes externos, participando tanto en el desarrollo backend como frontend.

Asumí la responsabilidad de Elemaint, una aplicación interna de gestión de tareas desarrollada con Ruby on Rails, Spine.js y CoffeeScript. Me encargué de implementar nuevas funcionalidades, realizar mantenimiento, solucionar errores y participar en decisiones técnicas.

Contribuí en Contratosmart, una aplicación de generación de contratos mediante plantillas desarrollada con Laravel y AngularJS, y colaboré ocasionalmente en Customela, una aplicación de gestión de nómina construida con Laravel y Backbone.js.

En proyectos externos, realicé mantenimiento de una API con Node.js y participé en el desarrollo Full Stack de otro proyecto con CakePHP y Knockout.js.

**Tecnologías:**

- Ruby on Rails
- Spine.js
- CoffeeScript
- Laravel
- PHP
- AngularJS
- Backbone.js
- Node.js
- CakePHP
- Knockout.js

---

## 11. Wal Ecosystem

### 11.1. Objetivo

Presentar los productos personales que Waldir ha construido y que forman parte del ecosistema Wal.

Esta sección debe mostrar la capacidad de llevar ideas a productos funcionales, incluyendo definición, diseño, desarrollo y validación.

### 11.2. Orden

El orden aprobado es:

1. Walplay
2. Walday

Walfolio no debe presentarse como un tercer producto dentro de esta sección, ya que es el sitio personal que presenta el ecosistema.

### 11.3. Tarjetas de productos

Cada tarjeta debe incluir:

- Nombre del producto.
- Descripción breve.
- Estado real del producto.
- Una captura de pantalla real.
- Enlace a la página de detalle correspondiente.

No se deben utilizar imágenes generadas, imágenes de stock ni capturas ficticias.

Cada producto debe tener una imagen que represente adecuadamente su interfaz y propósito. No se deben utilizar collages en la tarjeta principal.

Se puede utilizar un marco visual de navegador o dispositivo cuando ayude a presentar la captura.

### 11.4. Estados

Los estados deben estar localizados de la siguiente manera:

| English              | Español             |
| -------------------- | ------------------- |
| In development       | En desarrollo       |
| Functional prototype | Prototipo funcional |
| Available            | Disponible          |

El estado mostrado debe corresponder a la situación real del producto. No se debe presentar una funcionalidad planificada como si ya estuviera implementada.

### 11.5. Walplay

Los textos de Walplay deben obtenerse de los documentos canónicos:

- `docs/content/walplay-content-en-v1.md`
- `docs/content/walplay-content-es-v1.md`

No se deben crear descripciones alternativas sin revisar y respetar esos documentos.

La imagen de la tarjeta debe representar el producto como una plataforma audiovisual.

La página de detalle debe conservar la galería de capturas aprobada y las decisiones visuales ya definidas.

### 11.6. Walday

Los textos de Walday deben obtenerse de sus documentos de contenido canónicos cuando estén disponibles.

La imagen de la tarjeta debe representar el dashboard o la agenda del producto.

La página de detalle debe describir únicamente las funcionalidades implementadas y respetar el estado real del producto.

---

## 12. Video Introductions

### 12.1. Objetivo

Ofrecer una presentación audiovisual de Waldir para quienes prefieran conocerlo a través de un video.

### 12.2. Comportamiento

La sección solo debe mostrarse cuando exista al menos un video aprobado.

No se deben crear tarjetas vacías ni utilizar videos de ejemplo o placeholders.

La ausencia de videos no debe bloquear el lanzamiento del Home.

### 12.3. Título

**English:** Video Introductions

**Español:** Presentaciones en video

Los títulos, descripciones, controles y textos accesibles asociados a los videos deben estar localizados.

---

## 13. Life Outside Code

### 13.1. Objetivo

Mostrar una dimensión personal de Waldir fuera del desarrollo de software.

Esta sección se centra actualmente en Zelda, su primera mascota desde que comenzó a vivir solo.

### 13.2. Estado y restricciones

La sección ya está implementada y su contenido está aprobado.

Debe conservarse. No se debe reconstruir ni rediseñar innecesariamente como parte de la implementación del Home.

No se debe agregar un caption a la fotografía ni un CTA.

No se debe mencionar el desempleo ni presentar a Zelda como la única compañía de Waldir.

### 13.3. Título

**English:** Life Outside Code

**Español:** Mi vida fuera del código

### 13.4. Contenido aprobado

**English:**

Outside of development, one of the most meaningful parts of my life is Zelda, my first pet since I started living on my own.

I adopted her on September 19, 2026, when she was just three months old. Since then, having her around has brought a new kind of companionship into my daily life, along with the responsibility of caring for another living being.

I've also enjoyed learning about cat behavior and how to give her a comfortable, safe, and happy home. It's been a new experience that has changed my routine in unexpected ways.

**Español:**

Fuera del desarrollo, una de las partes más especiales de mi vida es Zelda, mi primera mascota desde que comencé a vivir solo.

La adopté el 19 de septiembre de 2026, cuando tenía apenas tres meses. Desde entonces, su compañía ha traído algo nuevo a mi día a día, junto con la responsabilidad de cuidar de otro ser vivo.

También he disfrutado aprender sobre el comportamiento de los gatos y descubrir cómo ofrecerle un hogar cómodo, seguro y feliz. Ha sido una experiencia nueva que ha cambiado mi rutina de maneras inesperadas.

### 13.5. Imagen

Ruta:

`public/images/home/life-outside-code.jpeg`

La fotografía debe conservar su proporción y composición original. No debe deformarse para ajustarse a un contenedor.

---

## 14. Contact

### 14.1. Objetivo

Facilitar que reclutadores, empresas, clientes potenciales y otros profesionales puedan contactar directamente a Waldir.

### 14.2. Título

**English:** Contact

**Español:** Contacto

### 14.3. Descripción aprobada

**English:**

Have a project in mind, want to discuss an opportunity, or simply want to connect? Feel free to reach out.

**Español:**

¿Tienes un proyecto en mente, quieres conversar sobre una oportunidad o simplemente conectar? No dudes en escribirme.

### 14.4. Canales de contacto

**Email**

`waldir04@gmail.com`

Enlace:

`mailto:waldir04@gmail.com`

**LinkedIn**

`https://www.linkedin.com/in/waldirmartinez`

**GitHub**

`https://github.com/waldir04`

### 14.5. Jerarquía

- Email y LinkedIn son los canales principales.
- GitHub es un enlace secundario.
- El contacto debe realizarse mediante enlaces directos.
- No se debe implementar un formulario de contacto.
- No se requiere backend para esta sección.

---

## 15. Footer

El footer debe cerrar el sitio de forma coherente con la identidad personal de Waldir.

Debe incluir:

- Identidad o nombre Waldir.
- Navegación hacia las secciones principales del Home.
- Enlaces a GitHub, LinkedIn y correo electrónico.
- Año dinámico de copyright.

### 15.1. Navegación localizada

| English                 | Español                   |
| ----------------------- | ------------------------- |
| Home                    | Inicio                    |
| Skills & Capabilities   | Habilidades y capacidades |
| About Me                | Sobre mí                  |
| Professional Experience | Experiencia profesional   |
| Wal Ecosystem           | Ecosistema Wal            |
| Video Introductions     | Presentaciones en video   |
| Life Outside Code       | Mi vida fuera del código  |
| Contact                 | Contacto                  |

Los enlaces deben dirigir a las secciones correspondientes del Home.

---

## 16. Accesibilidad y calidad

WCAG 2.2 AA es el objetivo interno de calidad para la implementación. No debe presentarse como una certificación o cumplimiento verificado públicamente sin una evaluación independiente.

Se deben considerar, entre otros aspectos:

- Uso semántico de HTML.
- Navegación mediante teclado.
- Estados de foco visibles.
- Contraste adecuado.
- Textos alternativos para imágenes informativas.
- Etiquetas accesibles para controles e iconos.
- Jerarquía correcta de encabezados.
- Comportamiento adecuado del menú móvil.
- Respeto por `prefers-reduced-motion`.
- Ausencia de contenido inaccesible por depender exclusivamente del color.
- Legibilidad y funcionamiento con zoom.
- Comportamiento adecuado en diferentes tamaños de pantalla.

Las imágenes decorativas deben tratarse como tales. Las imágenes informativas deben tener textos alternativos que describan su propósito.

Los controles que utilicen iconos deben disponer de nombres accesibles. Los tooltips pueden complementar la experiencia, pero no deben sustituir las etiquetas accesibles.

La validación manual de accesibilidad sigue siendo necesaria.

---

## 17. Imágenes y recursos

Las fotografías personales ya se encuentran en el proyecto:

| Sección           | Ruta                                        |
| ----------------- | ------------------------------------------- |
| Hero              | `public/images/home/hero-portrait.jpeg`     |
| About Me          | `public/images/home/about-me.jpeg`          |
| Life Outside Code | `public/images/home/life-outside-code.jpeg` |

Consideraciones:

- No sustituir las fotografías por imágenes generadas o de stock.
- No inventar fotografías ni capturas de productos.
- Conservar las proporciones originales.
- Utilizar `object-fit` y `object-position` únicamente para adaptar la composición.
- Revisar el comportamiento responsive.
- Incorporar textos alternativos apropiados.
- No asumir que las fotografías ya fueron visualmente validadas.

Las capturas de Walplay y Walday deben corresponder a los recursos reales de cada producto.

---

## 18. Restricciones del alcance

El sitio es un portafolio personal y no necesita funcionalidades de una plataforma comercial.

No implementar:

- Backend.
- CMS.
- Formulario de contacto.
- Analytics.
- Blog.
- E-commerce.
- Newsletter.
- Sistemas de autenticación para visitantes.
- Funcionalidades adicionales que no estén definidas en las especificaciones aprobadas.

El objetivo es mantener un sitio ligero, fácil de mantener y enfocado en presentar el perfil y los proyectos.

---

## 19. Consideraciones para implementación

Antes de implementar cualquier cambio, el agente debe inspeccionar el repositorio y comprender la estructura existente.

### 19.1. Principios de implementación

- Reutilizar componentes y funcionalidades existentes.
- No reconstruir secciones que ya están implementadas y aprobadas.
- No modificar contenido aprobado sin justificación.
- No introducir información ficticia.
- No generar imágenes de demostración.
- No realizar refactors ajenos al alcance.
- Mantener la identidad visual del sitio.
- Respetar las versiones en inglés y español.
- Mantener la navegación responsive.
- Conservar los enlaces reales.
- Utilizar los recursos existentes del proyecto.

### 19.2. Secciones que requieren especial cuidado

**Life Outside Code**

Está implementada y aprobada. No debe reconstruirse ni rediseñarse innecesariamente.

**Skills & Capabilities**

Las seis tarjetas principales, sus iconos, descripciones y tags tienen decisiones aprobadas. No se deben sustituir por nuevas categorías ni introducir porcentajes o barras de progreso.

**Professional Experience**

Debe respetar la organización por empresa y la jerarquía de proyectos anidados dentro de Globant. Las descripciones deben conservar los hechos y utilizar la voz narrativa definida en este documento.

**Wal Ecosystem**

Debe utilizar capturas reales y estados fieles al estado de implementación de cada producto.

**Video Introductions**

Debe mostrarse únicamente cuando exista al menos un video aprobado.

### 19.3. Paridad bilingüe

El agente debe comprobar que:

- Todas las secciones visibles tengan contenido en ambos idiomas.
- Los títulos y subtítulos estén traducidos.
- Las descripciones tengan el mismo significado.
- Los estados de los productos estén localizados.
- Los enlaces y controles tengan etiquetas apropiadas.
- Los textos accesibles estén localizados.
- No existan textos residuales en un idioma cuando se cambia al otro.
- Las traducciones no alteren hechos ni responsabilidades.

En Professional Experience, también debe comprobarse que todas las descripciones mantengan el criterio de primera persona implícita en inglés y primera persona explícita en español.

---

## 20. Pendientes y validaciones

Los siguientes aspectos deben considerarse pendientes hasta que se revisen y aprueben:

1. Validación visual de las fotografías personales dentro de las composiciones finales.
2. Revisión de las composiciones responsive en diferentes dispositivos.
3. Aprobación de los videos, si se decide incorporar alguno.
4. Validación manual de accesibilidad con teclado y lector de pantalla.
5. Revisión de contraste, zoom y legibilidad.
6. Revisión de rendimiento y comportamiento en dispositivos reales.
7. Verificación de enlaces y navegación en ambos idiomas.
8. Confirmación de que las capturas utilizadas para Walplay y Walday sean las definitivas.

La existencia de estos pendientes no significa que las secciones o decisiones ya aprobadas deban replantearse.

---

## 21. Instrucciones generales para agentes y futuras conversaciones

Este documento es la fuente de referencia para el contenido y las decisiones del Home de Walfolio.

Al trabajar sobre el Home:

1. Leer este documento antes de proponer cambios.
2. Revisar el estado actual del repositorio.
3. Identificar qué está implementado, qué está pendiente y qué ya fue aprobado.
4. Respetar el orden de las secciones.
5. Conservar el contenido aprobado.
6. No inventar experiencia, responsabilidades, resultados, métricas ni tecnologías.
7. No presentar áreas de aprendizaje como experiencia profesional consolidada.
8. Mantener paridad real entre inglés y español.
9. Mantener la voz narrativa definida para Professional Experience.
10. No reconstruir componentes existentes sin una razón técnica o funcional.
11. No introducir funcionalidades fuera del alcance.
12. Informar claramente las diferencias entre el estado actual y el estado esperado.
13. No marcar como implementado algo que únicamente esté planificado.
14. Solicitar aprobación antes de realizar cambios de contenido o diseño que alteren decisiones aprobadas.

### Regla de fidelidad del contenido

Cuando exista una diferencia entre una propuesta del agente y este documento, debe prevalecer el contenido aprobado aquí, salvo que Waldir apruebe explícitamente una modificación.

Cualquier propuesta de cambio debe explicar qué se modifica y por qué, sin reemplazar silenciosamente contenido aprobado.

---

## 22. Estado del documento

Este documento consolida las decisiones y el contenido del Home de Walfolio, incluyendo las versiones en inglés y español.

La revisión del 9 de diciembre de 2026 incorpora la corrección de la voz narrativa de Professional Experience para mantener un criterio consistente en ambos idiomas.

**Criterio definitivo de redacción:**

- Inglés: primera persona implícita.
- Español: primera persona explícita.
- Sin tercera persona para describir la experiencia de Waldir.

Este documento debe utilizarse como referencia para actualizar `docs/content/home-content-v1.md` antes de continuar con las especificaciones e implementación correspondientes.

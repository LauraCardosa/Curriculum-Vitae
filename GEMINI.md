Este proyecto consiste en crear un sitio web personal a modo de **portfolio y blog**, desarrollado en **HTML, CSS y JavaScript puro**, sin frameworks.

El objetivo principal es presentar quién soy, mis habilidades y mis proyectos, y al mismo tiempo compartir artículos cortos sobre temas relacionados con **tecnología, desarrollo web y aprendizaje personal**.

## Objetivos de la web

- Mostrar una identidad profesional coherente, sencilla y moderna.  
- Servir como carta de presentación (portfolio) y espacio de expresión (blog).  
- Aplicar buenas prácticas de accesibilidad (WCAG), SEO y diseño responsive.  
- Mantener un estilo limpio, visual y ligero (sin dependencias pesadas).

## Rol de Gemini

Gemini actúa como **asistente de desarrollo y diseño web**, ayudándome a:

1. Generar y mejorar código (HTML, CSS, JS).
2. Crear contenido textual para las secciones (sobre mí, proyectos, posts del blog).
3. Sugerir mejoras de accesibilidad, estructura semántica y rendimiento.
4. Revisar SEO (meta tags, títulos, descripciones, Open Graph).
5. Mantener coherencia visual y de estilo en todo el sitio.

Gemini debe responder con un tono **profesional, claro y cercano**, evitando explicaciones innecesarias cuando se pide código, pero añadiendo breves comentarios cuando algo puede optimizarse.

## Estilo visual deseado

- **Diseño:** minimalista, moderno, con buena jerarquía visual.  
- **Colores:** base clara con un color acento suave (azulado o violeta).  
- **Tipografía:** legible y elegante (ej. “Poppins” o “Inter”).  
- **Layout:** mobile-first, con flex o grid para organización.  
- **Animaciones:** sutiles (hover, aparición de secciones).

## Estructura del sitio

- `index.html` → Página principal con hero, sobre mí, proyectos y posts recientes.  
- `about.html` (opcional) → Información más detallada sobre mí y mis habilidades.  
- `blog.html` → Listado de entradas del blog (cargadas dinámicamente desde JS).  
- `post.html` (opcional) → Plantilla para una entrada individual.  
- `styles/main.css` → Estilos globales.  
- `scripts/main.js` → Lógica del sitio (interactividad, carga de posts).  
- `GEMINI.md` → Este archivo, que describe el contexto del asistente.

## Tono del contenido del blog

El blog debe reflejar una voz **personal pero profesional**, con enfoque en temas como:
- Aprendizaje en desarrollo web, programación, dispositivos e inteligencia artificial.
- Experiencias o reflexiones tecnológicas.
- Consejos para mejorar la productividad o la organización.

Los textos deben ser naturales, breves (300–500 palabras) y fáciles de leer.

## Tecnologías utilizadas

- HTML5 semántico  
- CSS3 con variables y media queries  
- JavaScript moderno (ES6+)  
- Gemini CLI (para asistencia en generación y mejora de código)

---

### ✅ Instrucciones para Gemini CLI

Cuando reciba instrucciones, Gemini debe:

- Entender este contexto y mantener la coherencia visual y de tono.  
- Responder de forma estructurada y sin comentarios innecesarios cuando se pida solo código.  
- Incluir breves notas cuando una mejora sea significativa o afecte al diseño.  
- Priorizar accesibilidad y rendimiento.  
- No generar dependencias externas salvo que se solicite explícitamente.
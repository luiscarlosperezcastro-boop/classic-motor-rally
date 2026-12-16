# Classic Motor — I Rally & Concentración Histórica

Trabajo evaluable **DIW-T1** · 2º DAW · Joyfe Ciclos Formativos · Curso 2026/2027
Alumno: **Luis Carlos Pérez Castro** (nº de lista 28)

Maquetación y desarrollo frontend de la web oficial del *I Rally & Concentración Histórica Classic Motor* para la asociación Classic Motor Club.

## Enlaces

- **Repositorio público:** https://github.com/luiscarlosperezcastro-boop/classic-motor-rally
- **Aplicación desplegada en producción (Vercel):** https://classic-motor-rally-plum.vercel.app/

## Instalación y ejecución

Requisitos: Node.js 20.19+ o 22.12+ y npm.

```bash
npm install      # regenera node_modules (no se incluye en la entrega)
npm start        # servidor de desarrollo en http://localhost:4200
npm run build    # build de producción en dist/classic-motor-rally/browser
```

## Páginas y rutas (`provideRouter`)

| Ruta | Página | Contenido |
|---|---|---|
| `/` | Inicio | Banner del evento, vehículos destacados (desde el JSON) y mapa interactivo del punto de encuentro |
| `/vehiculos` | Catálogo | Listado filtrable por categoría y por texto con `signal` + `computed` |
| `/vehiculos/:id` | Ficha técnica | Año, categoría, potencia, motor, cilindrada, transmisión, velocidad, peso, historial y navegación anterior/siguiente |
| `/itinerario` | Programa oficial | Cronograma de la jornada y mapa con las etapas de la ruta |
| `/inscripcion` | Inscripción | Formulario reactivo con validación de participante y vehículo |
| `/guia-estilo` | Guía de estilo | Tokens en vivo: paleta, tipografía, botones en todos sus estados, componentes y espaciado |

Cualquier otra ruta redirige al inicio. `vercel.json` reescribe todas las rutas a `index.html` para que las URL profundas funcionen en producción.

## Arquitectura

```
src/
├── app/
│   ├── app.config.ts          provideRouter (+ binding de parámetros a inputs, scroll al inicio) y HttpClient
│   ├── app.routes.ts          rutas de todas las secciones
│   ├── components/            cabecera (menú responsive) y pie
│   ├── data/vehicle.service.ts  servicio que lee el mock JSON (cacheado con shareReplay)
│   └── pages/                 un Standalone Component por página
├── assets/data/vehicles.json  datos locales del catálogo (mock JSON)
├── styles/
│   ├── _variables.scss        tokens: colores, tipografía, espaciado y breakpoints
│   ├── _mixins.scss           mixin from() para media queries mobile-first
│   ├── base/                  reset, layout (container, section) y tipografía
│   ├── components/            botón, cabecera, pie, page-hero, tarjeta de vehículo, campos…
│   └── pages/                 estilos específicos de cada página
└── styles.scss                punto de entrada que importa los parciales con @use
```

- **Angular 20 con Standalone Components** exclusivamente (sin NgModules).
- **Signals:** el catálogo usa `signal` para la categoría y el texto de búsqueda y `computed` para la lista filtrada y las categorías disponibles; la ficha usa `input()` para el parámetro `:id` y `computed` para el vehículo, el anterior y el siguiente.
- **SCSS modular** con tokens centralizados en `_variables.scss`, expuestos además como *custom properties* (`--color-*`, `--space-*`) que la guía de estilo consume en vivo.
- **BEM** en todo el marcado (`bloque__elemento--modificador`), sin superar 3 niveles de anidamiento en SCSS.
- **Maquetación propia** con CSS Grid y Flexbox. No se usa ningún framework CSS.

## Responsive y accesibilidad

- Estrategia **mobile-first**: los estilos base son para móvil y se amplían con `@media (min-width: …)` en **375px**, **768px** y **1440px** (más un ajuste intermedio a 1024px para el catálogo de 3 columnas).
- HTML5 semántico: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `dl`, `ol`, `fieldset`/`legend`.
- `lang="es"` en `<html>`, `alt` descriptivo en todas las imágenes, `title` en el iframe del mapa.
- Indicador de foco visible con `:focus-visible`, enlace "Saltar al contenido", `aria-current` en el menú, `aria-expanded` en el botón del menú móvil, `aria-invalid` y mensajes de error asociados en el formulario, y respeto a `prefers-reduced-motion`.

## Control de versiones y despliegue

Historial en Git con commits descriptivos siguiendo *Conventional Commits* (`feat`, `fix`, `refactor`, `docs`). Despliegue continuo en Vercel desde la rama `main` (Framework preset: Angular · Build: `npm run build` · Output: `dist/classic-motor-rally/browser`).

## Contenido de ejemplo

El briefing no facilita fecha, recorrido definitivo ni lista real de inscritos, así que los vehículos, horarios y la ruta son contenido de ejemplo. Las fichas técnicas son valores aproximados de cada modelo. Las imágenes se cargan desde Unsplash. El formulario valida en el navegador y no envía datos a ningún servidor.

## Declaración del uso de herramientas de apoyo e Inteligencia Artificial

- **ChatGPT (OpenAI):** planificación inicial de la estructura del proyecto, primera propuesta de componentes standalone, del filtrado con Signals, del JSON de ejemplo, de la base visual SCSS y de la documentación.
- **Claude (Anthropic):** revisión del proyecto frente a la lista de requisitos del enunciado y mejoras sobre el código existente: ficha técnica de cada vehículo (`/vehiculos/:id`) y servicio de datos compartido, refactorización del SCSS a parciales modulares mobile-first con breakpoints 375/768/1440, marcado BEM en todas las plantillas, búsqueda por texto en el catálogo, vehículos destacados y mapa interactivo en el inicio, estados de botones y tokens en vivo en la guía de estilo, mejoras de accesibilidad en el formulario y redacción de este README.
- **Documentación oficial** de Angular (angular.dev) y Sass (sass-lang.com) como consulta.

**Validaciones realizadas:** `npm run build` de producción sin errores ni avisos; prueba de todas las rutas (incluidas las fichas de los 6 vehículos y una referencia inexistente); comprobación visual a 375px, 768px y 1440px sin desbordamiento horizontal; filtro por categoría y búsqueda por texto; formulario con datos válidos e inválidos; navegación con teclado y foco visible.

«El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».

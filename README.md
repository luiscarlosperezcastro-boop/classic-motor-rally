# Classic Motor — I Rally & Concentración Histórica

Proyecto frontend académico para DIW-T1 (DAW). Aplicación Angular con componentes standalone, rutas, Signals, catálogo JSON local y estilos SCSS con metodología BEM.

## Requisitos
- Node.js 20.19+ o 22.12+
- npm
- Visual Studio Code (recomendado)

## Instalación y ejecución
```bash
npm install
npm start
```
Abre `http://localhost:4200`.

## Compilar
```bash
npm run build
```
El resultado de producción se genera en `dist/classic-motor-rally/browser`.

## Estructura
- `src/app/pages/`: páginas Inicio, Vehículos, Itinerario, Inscripción y Guía de estilo.
- `src/app/components/`: cabecera y pie reutilizables.
- `src/app/app.routes.ts`: rutas con `provideRouter`.
- `src/assets/data/vehicles.json`: datos locales del catálogo.
- `src/styles/_variables.scss`: tokens de color, tipografía y espaciado.
- `src/styles.scss`: estilos globales, BEM y breakpoints responsive.

## Rutas
- `/` Inicio
- `/vehiculos` Catálogo filtrable
- `/itinerario` Programa y ruta esquemática
- `/inscripcion` Formulario validado
- `/guia-estilo` Guía de estilo interactiva

## Datos de demostración que debes confirmar

El briefing no facilita fecha, ubicación exacta, recorrido definitivo ni lista real de inscritos. Por ello, los vehículos, horarios y el punto de encuentro que aparecen en la maqueta son contenido de ejemplo y deben sustituirse/confirmarse con los datos oficiales antes de presentar la web como información real del evento. El formulario solo valida en el navegador; no guarda ni envía inscripciones.

## Publicación
1. Crea un repositorio público en GitHub y sube esta carpeta.
2. En Vercel, importa el repositorio.
3. Framework Preset: Angular. Build command: `npm run build`.
4. Output directory: `dist/classic-motor-rally/browser`.
5. Si utilizas rutas profundas, configura fallback a `index.html` (Vercel suele resolverlo automáticamente para proyectos SPA; si no, añade `vercel.json` con rewrites).

**Repositorio público:** https://github.com/luiscarlosperezcastro-boop/classic-motor-rally

**Aplicación desplegada:** https://classic-motor-rally-plum.vercel.app/

## Lista de comprobación de auditoría
- [x] Angular con componentes standalone.
- [x] Enrutado con `provideRouter` para las cinco secciones.
- [x] Filtrado reactivo con `signal` y `computed`.
- [x] Datos de catálogo en JSON local.
- [x] Tokens SCSS centralizados en `_variables.scss`.
- [x] Maquetación con Grid y Flexbox.
- [x] Indicador `:focus-visible` y enlace para saltar al contenido.
- [x] Breakpoints específicos para móvil, tablet y escritorio.
- [ ] Prueba visual real en 375px, 768px y 1440px en navegador.
- [ ] Build de producción final después de instalar dependencias.
- [ ] Repositorio GitHub público y despliegue Vercel comprobados.

## Control de versiones
El repositorio contiene el commit inicial de creación y los commits de mejora añadidos durante la revisión. Continúa el historial con commits descriptivos:
```bash
git add .
git commit -m "feat: añadir catálogo de vehículos"
```

## Declaración de herramientas de apoyo e Inteligencia Artificial
Se ha utilizado ChatGPT como herramienta de apoyo para planificar la estructura del proyecto, generar una primera propuesta de componentes Angular standalone, plantear el filtrado reactivo con Signals, preparar el JSON de ejemplo y desarrollar la base visual SCSS y la documentación. El alumno debe revisar, probar y comprender el código, adaptar los contenidos del evento y verificar el funcionamiento en su entorno. Las imágenes se cargan desde URLs externas de Unsplash. El formulario valida los datos en el navegador y no realiza envíos a un backend.

Validaciones recomendadas antes de entregar:
- Ejecutar `npm install` y `npm run build`.
- Probar todas las rutas y el filtrado de categorías.
- Probar el formulario con datos válidos e inválidos.
- Comprobar la vista a 375px (regla específica `max-width: 375px`), 768px (tablet `min-width: 768px`), y 1440px (`min-width: 1440px`).
- Revisar navegación por teclado y atributos alt.
- Confirmar el despliegue público y los enlaces de este README.

«El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».

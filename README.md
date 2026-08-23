# Portafolio — Oscar Medina

Sitio personal de portafolio construido con Angular 19 y Tailwind CSS. Presenta perfil profesional, experiencia, proyectos y contacto, con soporte de modo claro/oscuro y despliegue estático en GitHub Pages.

**Demo:** https://oscarin12.github.io/portafoliov2/

## Stack técnico

- **Angular 19** (standalone components, sin routing — navegación por anclas con scroll suave)
- **Tailwind CSS 3** (compilado en build time, sin CDN)
- **Font Awesome 6** para iconografía
- **Google Fonts** (Plus Jakarta Sans / Inter)
- **jsPDF / html2canvas** (utilitarios de generación de PDF)

## Estructura del proyecto

```
src/app/
├── menu/            Navbar fija con menú responsive y toggle de tema
├── home/             Hero principal
├── quien-soy/        Sección "Sobre mí" + educación
├── experiencias/      Timeline de experiencia laboral
├── proyectos/         Grid de proyectos destacados
├── habilidades/       Stack técnico por categorías
├── contacto/          Información de contacto y redes
├── pie-de-pagina/      Footer
└── services/
    └── theme.service.ts   Modo claro/oscuro persistente (localStorage)
```

Cada sección es un componente standalone independiente, ensamblado en `app.component.html`.

## Desarrollo

Instalar dependencias:

```bash
npm install
```

Levantar el servidor de desarrollo:

```bash
npm start
```

Abre `http://localhost:4200/`. La app recarga automáticamente (HMR) al modificar el código fuente.

## Build de producción

Build estándar (salida en `dist/`):

```bash
npm run build
```

## Despliegue a GitHub Pages

El sitio se publica desde la carpeta `docs/` en la rama `main` (configuración de GitHub Pages: *Deploy from branch* → `main` / `docs`).

Para generar el build de producción directamente en `docs/`, con el `base-href` correcto y la carpeta ya aplanada (Angular anida el output en `docs/browser/` por defecto, lo cual no sirve para GitHub Pages):

```bash
npm run build:docs
```

Este comando:
1. Compila la app en modo producción con `--base-href /portafoliov2/`.
2. Mueve el contenido de `docs/browser/` a la raíz de `docs/`.
3. Elimina archivos de build innecesarios (`3rdpartylicenses.txt`, `prerendered-routes.json`).

> ⚠️ En Windows, si corres el build manualmente desde Git Bash en vez de `npm run build:docs`, ten cuidado con el flag `--base-href /portafoliov2/`: Git Bash puede reescribirlo como una ruta de Windows (MSYS path conversion). Usa PowerShell o el script `npm run build:docs`, que evita el problema.

Después de generar el build, commitea y pushea los cambios en `docs/` para publicar.

## Actualizar el CV

El botón "Descargar CV" sirve el archivo estático en `src/assets/cv/cv_oscar_medina.pdf`. Al reemplazarlo, corre `npm run build:docs` para que el archivo publicado en `docs/` quede sincronizado.

## Tests

```bash
npm test
```

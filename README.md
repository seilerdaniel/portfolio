# Daniel Seiler — Portfolio

Portfolio personal construido con **Astro 5** + **TypeScript**.

## Stack

- [Astro 5](https://astro.build) — framework principal
- TypeScript — tipado estricto en todo el proyecto
- CSS nativo — sin frameworks de CSS, tokens en custom properties
- Google Fonts — Barlow Condensed (display) + Inter (body)

## Setup

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:4321)
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

## Estructura

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Hero.astro
│   │   └── Projects.astro
│   ├── content/
│   │   └── data.ts          ← fuente única de verdad para proyectos y stack
│   ├── layouts/
│   │   └── BaseLayout.astro ← layout base con nav, footer y cursor
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css       ← design tokens y estilos base
├── astro.config.mjs
└── tsconfig.json
```

## Personalización

Todo el contenido está centralizado en `src/content/data.ts`:
- `projects` — lista de proyectos con título, descripción, tags y URLs
- `stack` — tecnologías con categoría y nivel
- `personal` — nombre, bio, links y disponibilidad

Los colores y tipografía se controlan desde `src/styles/global.css` en la sección `:root`.

## Deploy en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Astro genera un sitio estático (`output: 'static'`) compatible con Vercel sin configuración adicional.

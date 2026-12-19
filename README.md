# Mi Portafolio — Guillermo David Rojas Jimenez

Portafolio frontend construido con **React 19, TypeScript y Vite**, adoptando la estética editorial de cuaderno técnico de [`pedagogiaparma.it/en/`](https://pedagogiaparma.it/en/) (en un formato más ágil y conciso) junto con patrones de componentes referenciados desde **Figma Simple Design System**.

## Características principales

- **Estética Editorial Notebook:** Fondo cuadriculado (`48px`), paleta cálida de papel (`#F7F3EC`, `#FFFDF8`), tinta azul noche (`#1E2747`), acentos coral (`#E2553F` / `#B5371F`) y tipografía `Figtree` + `Fraunces` italic + `Caveat`.
- **Componentes adaptados de `pedagogiaparma.it/en/`:**
  - Preloader cuadriculado con contador tabular (se omite con `prefers-reduced-motion`).
  - Cabecera flotante con píldoras de accesibilidad (`Pausar` animaciones, `A+` texto ampliado) y botón `Menú` de dos puntos que muta en `X`.
  - Menú cortina a pantalla completa con cuadrícula de `28px` y animación `clip-path`.
  - Hero editorial dividido con punto de disponibilidad pulsante, palabra destacada con brillo dorado y retrato Polaroid con cinta washi.
  - Grilla 2×2 de proyectos destacados con marcos pastel radiales, flecha expandible al hover, filtros por origen y modal de caso de estudio.
  - Marquesina tipográfica con separadores circulares rayados.
  - Grilla escalonada de laboratorio en formato Polaroid con buscador, filtros y evidencias reales.
  - Tarjetas de método en 4 pasos, acordeón interactivo y testimonios en hojas rayadas de cuaderno.
  - Footer redondeado en azul noche con enlaces organizados en 3 columnas.
- **Referencias desde Figma:** Archivo conectado [`Mi Portafolio - Referencias UI`](https://www.figma.com/design/dVwjfspPz0rtmm5GEbVxwm) con componentes de *Simple Design System* (`Stats Card`, `Card Grid Image`, `Accordion`, `Testimonial Card`, `Header` y escala de espaciado).
- **Datos reales + casos extendidos:** Integra los proyectos, prácticas y evidencias originales de [`Portafolios-profesionales-web`](https://github.com/davidrj123/Portafolios-profesionales-web) junto a casos de estudio y testimonios adicionales.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilación de producción

```bash
npm run build
npm run preview
```

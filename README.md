# Aerocosmo Films

Portafolio editorial de **Aerocosmo Films**: cinematografía aérea 4K y fotografía editorial de alta resolución para arquitectura, territorio y marcas.

Sitio de una sola página construido con React 19, Vite 8, Tailwind CSS v4 y oxlint (con React Compiler).

## Requisitos

- Node.js 22.12+ (o 20.19+)
- npm

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm install` | Instala las dependencias |
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run lint` | Analiza el código con oxlint |
| `npm run build` | Genera el build de producción en `dist/` |
| `npm run preview` | Sirve localmente el build de producción |

## Estructura

```text
public/              Recursos estáticos (logo, favicon)
src/
  components/
    layout/          Header (hero), Navbar, Footer
    sections/        Portfolio, Videos, Fotografía, Nosotros, Contacto
  data/site.js       Textos, enlaces y catálogo de obras
  ui/                Componentes reutilizables (Button, Card, Icon, modales, etc.)
  App.jsx            Composición de la página y estado de filtros y modales
  index.css          Tokens de diseño y estilos base (Tailwind v4)
```

## Notas

- Todo el contenido editable (textos, videos, fotos y redes sociales) vive en `src/data/site.js`.
- Los colores, tipografías y espaciados se definen como tokens en `src/index.css` (`@theme`).
- Cada push a `main` y cada pull request ejecutan `lint` y `build` mediante GitHub Actions (`.github/workflows/ci.yml`).

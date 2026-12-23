<div align="center">

# Luis Ares · Portfolio

**Desarrollador Web Full Stack · Técnico Informático · Administrador de Sistemas**

[![Web](https://img.shields.io/badge/web-luisaap.es-0e0c0b?logo=vercel&logoColor=white)](https://www.luisaap.es/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![i18n](https://img.shields.io/badge/idiomas-ES_·_EN_·_GL-2ed3ae)](#idiomas-y-rutas)

**[Ver la web en vivo → www.luisaap.es](https://www.luisaap.es/)**

</div>

---

Portfolio profesional en tres idiomas: proyectos publicados, experiencia, formación, contacto y una guía de soporte remoto. Es una SPA ligera, sin backend, con todo el contenido tipado en un único archivo de datos y desplegada en Vercel.

## Índice

1. [Características](#características)
2. [Stack](#stack)
3. [Puesta en marcha](#puesta-en-marcha)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [Editar el contenido](#editar-el-contenido)
6. [Idiomas y rutas](#idiomas-y-rutas)
7. [SEO y rendimiento](#seo-y-rendimiento)
8. [Despliegue](#despliegue)
9. [Contacto](#contacto)

## Características

- **Tres idiomas** (español, inglés y gallego) con **rutas traducidas**: `/proyectos`, `/projects` y `/proxectos` llevan a la misma página en el idioma que corresponde.
- **Contenido como datos:** perfil, proyectos, experiencia, formación y habilidades viven en [`src/data/profile.ts`](src/data/profile.ts), tipados con interfaces de TypeScript. Añadir un proyecto es añadir un objeto.
- **TypeScript en modo `strict`** y ESLint con reglas para React y hooks.
- **Sin dependencias pesadas:** React, React Router e i18next. Las fuentes (Anton, Manrope y JetBrains Mono) se sirven desde el propio dominio, sin peticiones a terceros.
- **SEO cuidado:** metadatos Open Graph y Twitter, datos estructurados schema.org (`Person`), `sitemap.xml` y `robots.txt`.
- **Accesible:** HTML semántico, jerarquía de títulos correcta y navegación por teclado.
- **CV descargable** en PDF desde la cabecera, la portada y la página de contacto.

## Stack

| Área | Tecnología |
|---|---|
| Interfaz | React 18 + TypeScript 5.9 (`strict`) |
| Build | Vite 6 |
| Estilos | Tailwind CSS 3 + PostCSS + Autoprefixer |
| Enrutado | React Router 7 con rutas traducidas |
| Internacionalización | i18next 27 + react-i18next 18 |
| Calidad | ESLint 9 + typescript-eslint |
| Despliegue | Vercel |

## Puesta en marcha

Requisitos: **Node.js 20 o superior** y npm.

```bash
git clone https://github.com/luisaap-dev/APP.Porfolio.git
cd APP.Porfolio
npm install
npm run dev
```

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run typecheck` | Comprobación de tipos |
| `npm run lint` | ESLint sobre todo el proyecto |
| `npm run build` | Comprobación de tipos + build de producción en `dist/` |
| `npm run preview` | Sirve el build de `dist/` en local |
| `npm run cv` | Regenera `public/cv.pdf` a partir de `cv/cv.html` con Chrome en modo headless |

## Estructura del proyecto

```
cv/                      fuente del CV (cv.html y foto)
scripts/build-cv.mjs     genera public/cv.pdf desde cv/cv.html
public/                  CV, favicon, imagen para redes, fuentes, robots.txt y sitemap.xml
src/
  components/            cabecera, pie, filas de proyecto y experiencia, llamadas a la acción
  pages/                 Home, Projects, Experience, Education, Contact, RemoteSupport, NotFound
  data/profile.ts        todo el contenido del portfolio, en los tres idiomas
  types/portfolio.ts     interfaces de esos datos
  utils/routes.ts        rutas de cada sección por idioma
  utils/sections.ts      numeración de las secciones
  i18n.ts                textos de la interfaz (menú, botones, títulos)
  App.tsx                definición de rutas
index.html               título, metadatos, Open Graph y JSON-LD
vercel.json              build y reescritura de rutas para la SPA
```

## Editar el contenido

| Quiero cambiar… | Archivo |
|---|---|
| Perfil, proyectos, experiencia, formación o habilidades | [`src/data/profile.ts`](src/data/profile.ts) |
| La forma de esos datos | [`src/types/portfolio.ts`](src/types/portfolio.ts) |
| Textos de la interfaz (menú, botones, títulos de sección) | [`src/i18n.ts`](src/i18n.ts) |
| La URL de una sección en algún idioma | [`src/utils/routes.ts`](src/utils/routes.ts) |
| Título, descripción, Open Graph o datos estructurados | [`index.html`](index.html) |
| El CV | [`cv/cv.html`](cv/cv.html) y después `npm run cv` |
| Favicon, imagen para redes o sitemap | [`public/`](public/) |

Los textos traducibles usan el tipo `LocalizedText` (`{ es, en, gl }`). Los nombres propios y tecnologías pueden ser un `string` simple.

Ejemplo de proyecto:

```ts
{
  title: 'Mi proyecto',
  label: { es: 'Web corporativa', en: 'Corporate website', gl: 'Web corporativa' },
  summary: { es: '…', en: '…', gl: '…' },
  stack: ['Next.js', 'TypeScript'],
  liveUrl: 'https://…',   // opcional
  repoUrl: 'https://…',   // opcional
}
```

## Idiomas y rutas

| Sección | Español | Inglés | Gallego |
|---|---|---|---|
| Inicio | `/` | `/` | `/` |
| Proyectos | `/proyectos` | `/projects` | `/proxectos` |
| Experiencia | `/experiencia` | `/experience` | `/experiencia` |
| Formación | `/formacion` | `/education` | `/formacion` |
| Contacto | `/contacto` | `/contact` | `/contacto` |
| Soporte remoto | `/soporte-remoto` | `/remote-support` | `/soporte-remoto` |

Si se añade una ruta nueva, hay que añadirla también a [`public/sitemap.xml`](public/sitemap.xml).

## SEO y rendimiento

- Metadatos y datos estructurados en [`index.html`](index.html): `Person` con puesto, ubicación, perfiles, conocimientos y titulaciones.
- Imagen Open Graph de 1200 × 630 para LinkedIn, X y WhatsApp.
- Fuentes `woff2` propias precargadas, sin Google Fonts.
- Bundle de producción de unos 92 kB comprimido con gzip.

## Despliegue

Cada push a `main` se despliega automáticamente en **Vercel**. [`vercel.json`](vercel.json) define el build (`npm run build`, salida en `dist/`) y reescribe todas las rutas a `index.html`, de modo que cualquier URL funciona al abrirla directamente o al recargar.

## Contacto

- Web: [www.luisaap.es](https://www.luisaap.es/)
- LinkedIn: [Luis Ares](https://www.linkedin.com/in/luis-ares-302260184/)
- GitHub: [@luisaap-dev](https://github.com/luisaap-dev)
- Email: [luisaap.dev@gmail.com](mailto:luisaap.dev@gmail.com)

---

<div align="center">
<sub>© Luis Ares. El código está disponible como referencia; los textos, el CV y las imágenes son contenido personal.</sub>
</div>

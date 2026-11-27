# Anatomía del proyecto

- `src/pages/`: rutas Astro; páginas principales en inglés y rutas `/es/` en español, incluyendo inicio, proyectos, CV y microblog.
- `src/components/`: componentes visuales compartidos (`Hero`, `ProjectCard`, `DataVizChart`, navegación, bio y footer); las tarjetas admiten imagen opcional, métricas, tecnologías e hitos.
- `src/data/`: contenido tipado bilingüe de proyectos (categorías, hitos y capturas opcionales), aprendizaje y publicaciones.
- `src/i18n/ui.ts`: textos de interfaz y categorías localizados en inglés y español.
- `src/pages/proyectos.astro` y `src/pages/es/proyectos.astro`: catálogos completos de proyectos con filtros accesibles renderizados estáticamente y mejora progresiva con JavaScript.
- `src/styles/global.css` y Tailwind: estilos compartidos y tokens visuales.
- `public/`: recursos estáticos, CV, favicon, 404, robots, sitemap y cabeceras de Cloudflare Pages.
- `astro.config.mjs`, `package.json`, `.nvmrc`: configuración de Astro, dominio canónico y runtime/build.
- Flujo principal: páginas Astro seleccionan idioma y datos, componentes renderizan HTML estático; Cloudflare Pages publica `dist/` sin backend ni funciones.

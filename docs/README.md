# Docs — Portfolio v2

Fuente de verdad del proyecto: reglas, convenciones, seguridad y patrones de diseño.
Si algo en el código contradice estos documentos, se corrige el código **o** se actualiza el documento en el mismo cambio — nunca se deja la contradicción.

| Documento | Qué responde |
|---|---|
| [design-system.md](design-system.md) | Paleta monocroma, contraste, tipografía, escala y catálogo de movimientos |
| [landing.md](landing.md) | Estructura del landing: menú, secciones, IDs, contenido de cada una |
| [conventions.md](conventions.md) | Nombres, estructura de carpetas, CSS/JS/HTML, commits, idioma |
| [security.md](security.md) | Reglas de seguridad de un sitio solo frontend: enlaces, CSP, secretos, dependencias, contacto |
| [design-patterns.md](design-patterns.md) | Patrones de diseño de software y de UI que se usan (y los que no) |
| [migration-plan.md](migration-plan.md) | Plan de migración a React por fases, con los commits de cada una |
| [commits-fase-0.md](commits-fase-0.md) | Los 7 commits de la Fase 0, listos para copiar |
| [commits-fase-1.md](commits-fase-1.md) | Los 4 commits de la Fase 1, listos para copiar |
| [commits-fase-2.md](commits-fase-2.md) | Los 2 commits de la Fase 2, listos para copiar |
| [commits-fase-3.md](commits-fase-3.md) | Los 3 commits de la Fase 3, listos para copiar |
| [commits-fase-4.md](commits-fase-4.md) | Los 8 commits de la Fase 4, listos para copiar |
| [commits-fase-5.md](commits-fase-5.md) | Los 7 commits de la Fase 5, listos para copiar |
| [commits-fase-6.md](commits-fase-6.md) | Los commits de la Fase 6 (GSAP), el cambio a pnpm y la Fase 7 (rediseño), listos para copiar |

## Stack

| | |
|---|---|
| Paquetes | pnpm, con su versión fijada en `packageManager`, npm bloqueado con `devEngines` y `pnpm-lock.yaml` versionado |
| Build | Vite 8 con `@vitejs/plugin-react` |
| Estilos | Tailwind v4 (`@theme`) |
| Lógica | React 19 + TypeScript en modo estricto, con oxlint |
| Datos | Archivos tipados en `src/content/` (sin base de datos) |
| Animación | GSAP (ScrollTrigger y SplitText) con `@gsap/react`, y Lenis para el scroll suave |
| Servidor | Ninguno: sitio estático (`vite build`) servido por GitHub Pages |

## Reglas de oro

1. **Una sola fuente de tokens.** Los colores, radios y fuentes viven en `@theme` (`src/styles/globals.css`). Prohibido hardcodear un `#hex` o `rgb()` en HTML, JS o en reglas de componentes. Ver [design-system.md](design-system.md).
2. **Monocromo: ningún color de marca.** La paleta son seis grises. El único color de la página es el de las imágenes (íconos y retrato), que solo aparece como respuesta del usuario (hover o foco). No se agregan colores sin actualizar la tabla.
3. **Todo texto cumple contraste AA.** El texto es `ink` o `muted` sobre `canvas`/`paper`, o `canvas`/`on-ink-muted` sobre `ink`; `line` es solo decorativo. Ver la tabla de contraste en [design-system.md](design-system.md#contraste).
4. **El menú navega, no esconde.** El landing es una sola página con secciones ancladas. El menú son enlaces (`<a href="#...">`), no botones que cambian paneles.
5. **Sin JS inline.** Ni `<script>` incrustado ni `onclick="..."` en el HTML, ni `window.algo = ...`: `index.html` solo carga el módulo de `src/main.tsx` y los manejadores viven en los componentes. Esto es lo que permite una CSP estricta. Ver [security.md](security.md).
6. **Accesible por defecto.** Teclado, foco visible, `prefers-reduced-motion` respetado, `alt` real en imágenes con significado.
7. **Presupuesto de carga.** La meta original era menos de ~10 archivos por carga; hoy son 19 y se propone medir peso y LCP en su lugar: 267 KB (cumple, límite 300 KB) y un LCP móvil de laboratorio de 2,3–2,8 s (límite 2,5 s: **no es estable**; ver la [Fase 7](migration-plan.md#fase-7--rediseño-del-sitio)). Cada fuente, imagen o librería nueva se justifica contra el presupuesto.
8. **No inventar contenido.** Textos, métricas y proyectos los aporta el dueño del portafolio. Un hueco se deja como estado vacío explícito, no se rellena con texto de relleno.
9. **Cero terceros al cargar.** La página no hace peticiones a otros orígenes: fuentes e imágenes locales, sin CDN ni analítica. Cada petición a un proveedor le entrega la IP del visitante. Ver [security.md](security.md#privacidad-cero-terceros-al-cargar).

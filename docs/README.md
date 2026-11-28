# Docs — Portfolio v2

Fuente de verdad del proyecto: reglas, convenciones, seguridad y patrones de diseño.
Si algo en el código contradice estos documentos, se corrige el código **o** se actualiza el documento en el mismo cambio — nunca se deja la contradicción.

| Documento | Qué responde |
|---|---|
| [design-system.md](design-system.md) | Paleta, tokens, tipografía, sombras, contraste y uso de color |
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

## Stack

| | Hoy | Destino (ver [migration-plan.md](migration-plan.md)) |
|---|---|---|
| Build | Vite 8 | Vite 8 (igual) + `@vitejs/plugin-react` |
| Estilos | Tailwind v4 (`@theme`) | Tailwind v4 (igual) |
| Lógica | JS vanilla (módulos ES) | React 19 + TypeScript |
| Datos | Contenido en el HTML | Archivos tipados en `src/content/` (sin base de datos) |
| Servidor | Ninguno | Ninguno: sitio estático (`vite build`) servido por GitHub Pages |

Las reglas de estos docs están escritas para que valgan en **ambas** etapas. Lo que sea específico de una etapa lo dice explícitamente.

## Reglas de oro

1. **Una sola fuente de tokens.** Los colores, radios, sombras y fuentes viven en `@theme` (`src/styles/globals.css`). Prohibido hardcodear un `#hex` o `rgb()` en HTML, JS o en reglas de componentes. Ver [design-system.md](design-system.md).
2. **Rojo = acción importante, y solo eso.** `#D91013` se reserva para CTAs (ver el CV, abrir un proyecto, escribir por LinkedIn). No se usa como decoración.
3. **Todo texto cumple contraste AA.** Texto blanco solo sobre fondos oscuros; sobre `#D9D9D9` se usa texto oscuro. Ver la tabla de contraste en [design-system.md](design-system.md#contraste).
4. **El menú navega, no esconde.** El landing es una sola página con secciones ancladas. El menú son enlaces (`<a href="#...">`), no botones que cambian paneles.
5. **Sin JS inline ni handlers en el HTML.** Nada de `onclick="..."` ni `window.algo = ...`. Todo comportamiento se enlaza desde módulos. Esto es lo que permite una CSP estricta. Ver [security.md](security.md).
6. **Accesible por defecto.** Teclado, foco visible, `prefers-reduced-motion` respetado, `alt` real en imágenes con significado.
7. **Presupuesto de carga.** Meta: menos de ~10 archivos por carga de página. Cada fuente, imagen o librería nueva se justifica contra esa meta.
8. **No inventar contenido.** Textos, métricas y proyectos los aporta el dueño del portafolio. Un hueco se deja como estado vacío explícito, no se rellena con texto de relleno.
9. **Cero terceros al cargar.** La página no hace peticiones a otros orígenes: fuentes e imágenes locales, sin CDN ni analítica. Cada petición a un proveedor le entrega la IP del visitante. Ver [security.md](security.md#privacidad-cero-terceros-al-cargar).

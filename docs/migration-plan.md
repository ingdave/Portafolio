# Plan de migración a React

Paso el portafolio de **JavaScript vanilla a React**, sobre el mismo **Vite** que ya uso, fase por fase. Cada fase termina con el sitio funcionando y con sus commits listos para copiar.

**Alcance: React + Vite, solo frontend.** Sin Next.js (para un landing de una página sería sobreingeniería), sin router, sin estado global, sin base de datos, sin login y sin API propia. Los proyectos y demás contenido viven en `src/content/` y se editan con código. Los planes anteriores (Next.js y la versión con backend) se descartaron; el de backend quedó archivado en [archive/architecture-fullstack.md](archive/architecture-fullstack.md).

## Estado

- [x] **Fase 0** · Dejar ordenado el punto de partida (vanilla)
- [x] **Fase 1** · Montar React sobre Vite
- [x] **Fase 2** · Consolidar las fuentes
- [x] **Fase 3** · Header y menú anclado
- [x] **Fase 4** · Las cuatro secciones
- [x] **Fase 5** · Paridad, limpieza y documentación
- [x] **Fase 6** · Animaciones con GSAP
- [x] **Extra** · Pasar de npm a pnpm (dentro de los commits de la Fase 6)
- [x] **Fase 7** · Rediseño del sitio: estructura y animaciones de patricktischendorf.de, en monocromo

> Las fases 0 a 6 cuentan lo que se hizo **en su momento** (Poppins, tarjetas azules, `useSectionAnimations`…). La [Fase 7](#fase-7--rediseño-del-sitio) reemplazó toda la capa visual: para el estado actual, mandan la Fase 7 y los demás docs.

## Cómo trabajamos

1. Yo hago una fase completa (código + verificación) y te aviso cuando está lista.
2. Tú abres la fase en este documento, revisas con `git status` y copias sus commits en orden.
3. Marcamos la fase en la lista de arriba y pasamos a la siguiente.

Las rutas de los `git add` son las previstas. Si una fase termina tocando otro archivo, se ajusta el `git add`. Nunca uses `git add .` sin mirar antes `git status`.

## Decisiones y puntos abiertos

| Tema | Estado |
|---|---|
| React 19 + Vite 8 + Tailwind v4 (+ GSAP) | **Decidido.** Sin Next.js. Vite y Tailwind ya están instalados; solo se suma React |
| Sin router, sin estado global, sin backend | **Decidido.** Es una página con anclas; el estado vive en cada componente |
| TypeScript | **Decidido (Fase 1):** TypeScript 7 en modo estricto, como la plantilla oficial `react-ts` de Vite. Ninguna herramienta se quejó de la versión |
| Linter | **Decidido (Fase 1):** oxlint, que es lo que trae hoy la plantilla oficial de Vite, en lugar de ESLint: una sola dependencia, sin plugins, con la regla de hooks como error |
| Estructura | `src/{components,hooks,content,assets,lib,styles}`. Las imágenes se importan desde `src/assets`: Vite les pone nombre con hash y respeta la ruta base. Con `assetsInlineLimit: 0` ninguna se mete en el JavaScript (Fase 7) |
| HTML vacío sin JavaScript | **Aceptado, con mitigación.** Al ser React en el cliente, el HTML llega vacío y se llena con JS. Dejo `<title>`, la descripción y un `<noscript>` estáticos en `index.html`. Si más adelante importan las previsualizaciones en redes o el SEO, se puede prerenderizar en el build (fase aparte, opcional) |
| Fuentes | **Decidido:** autoalojadas. Los `.woff2` viven en el repositorio (`src/assets/fonts/`, con su licencia OFL) y se declaran con `@font-face`: ni Google Fonts ni paquetes ni CDN. **Hoy son 2 archivos (44.6 KB): Inter Tight 400 y 500**, relevo de Artific, que es de pago (Fase 7). Historial: la Fase 2 bajó de 7 archivos (118 KB) a 4 (42 KB: Poppins, Righteous y Genos) y la Fase 7 los reemplazó |
| Terceros | **Decidido:** cero peticiones a otros orígenes al cargar la página (fuentes locales, sin CDN, sin analítica). Cada petición a un proveedor le entrega la IP del visitante. Los enlaces a LinkedIn, GitHub, Drive y proyectos solo se contactan si el visitante hace clic |
| Meta de "menos de 10 archivos por carga" | **Abierto: no se cumple y propongo cambiarla (medida en la Fase 5 y vuelta a medir en la Fase 7).** Hoy son 19 peticiones (HTML, CSS, JS, 2 fuentes, 13 imágenes y el favicon), con 267 KB. Bajar de 10 obliga a pegar los íconos dentro del JavaScript o a quitar el lazy-loading, sin ganancia real. Propuesta: medir **peso y LCP** (menos de 300 KB, que se cumple, y LCP por debajo de 2,5 s en móvil, que **hoy oscila entre 2,3 y 2,8 s**: ver la [Fase 7](#fase-7--rediseño-del-sitio)) |
| ScrollSmoother de GSAP | **Abierto, con recomendación de no usarlo.** Reemplaza el scroll nativo por un contenedor movido con `transform` y choca con el menú fijo, las anclas y el scrollspy. En la Fase 7 el scroll suave lo da **Lenis**, que solo suaviza el scroll nativo y no los reemplaza, así que ScrollSmoother sigue sin hacer falta. Si lo quieres, se evalúa aparte |
| Gestor de paquetes | **Decidido (después de la Fase 5): pnpm, y npm queda fuera del proyecto.** `package.json` fija la versión de pnpm en `packageManager` y bloquea cualquier otro gestor con `devEngines`: `npm install` falla a propósito. El `pnpm-lock.yaml` salió de convertir el bloqueo anterior (mismas versiones) y el build genera los mismos archivos. Va en los commits de la [Fase 6](commits-fase-6.md), porque toca los mismos dos archivos que la instalación de GSAP |
| Dónde se despliega | **Decidido: GitHub Pages**, como sitio estático. **Falta:** la URL final: como proyecto en `ingdave.github.io/Portfolio-v.2/` (con `base`), o en la raíz con un repositorio `IngDave.github.io` o dominio propio (sin `base`) |
| Hablemos | **Decidido:** sin formulario. El pie de la página tiene un solo botón, «Escríbeme por LinkedIn», que abre tu perfil en otra pestaña. LinkedIn no permite enviar a tu bandeja desde una web, y enviar desde un Outlook propio exigiría servidor |
| Rediseño | **Hecho (Fase 7):** la estructura y los efectos de patricktischendorf.de, en monocromo y con Inter Tight como relevo de Artific. Las decisiones y lo que no se copió están en la [Fase 7](#fase-7--rediseño-del-sitio) |
| Prerenderizar el HTML | **Abierto, opcional.** Es lo único que bajaría el LCP móvil de forma estable (hoy el primer pintado depende del JavaScript) y de paso mejoraría las previsualizaciones en redes. Fase aparte si lo quieres |

## Reglas de commits

Aplican a todos los commits del proyecto (también están en [conventions.md](conventions.md#git)).

- **Formato:** `tipo: mensaje`, con tipos en inglés: `feat`, `fix`, `refactor`, `style`, `perf`, `build`, `chore`, `docs`, `test`.
- **Asunto:** en primera persona y en presente (agrego, muevo, quito, arreglo, paso a…), minúscula, sin punto, hasta 72 caracteres.
- **Cuerpo:** en primera persona y con palabras normales. Cuenta **qué cambié y por qué**, en una a tres frases. Nada de listas de archivos; para eso está el diff.
- **Sin marcas de agua:** ningún `Co-Authored-By`, ningún "Generated with", ningún emoji. Los commits son tuyos.
- **Atómicos:** un commit es un cambio con sentido y el proyecto compila después de cada uno.
- **Antes de commitear:** `git status`, `git diff --staged` y, desde la Fase 1, `pnpm lint`, `pnpm typecheck` y `pnpm build` sin errores.
- **Comillas:** los mensajes de abajo no usan comillas dobles, `$`, `!` ni acentos graves, para que se puedan pegar tal cual en Git Bash o PowerShell. Cada `-m` es un párrafo.

| ❌ Evita | ✅ Mejor |
|---|---|
| `update all` | `feat: armo el landing con menú anclado y la nueva paleta` |
| `fix` | `fix: corrijo el foco al cerrar el modal` |
| `feat: Agrega menú.` | `feat: agrego el menú anclado con seguimiento de sección` |

> **Terminal en Windows:** ejecuta los comandos en **Git Bash** o en PowerShell 7. En PowerShell 5.1 los acentos pueden guardarse mal. Revisa el primer commit con `git log -1` antes de seguir.

---

## Fase 0 · Dejar ordenado el punto de partida

**Objetivo:** subir a `master` el estado actual (Vite + JavaScript vanilla, funcionando y con la paleta nueva) con una historia de commits limpia, y recién ahí abrir la rama de la migración. Así la versión vanilla queda recuperable en la historia para comparar.

**Hoy en el árbol:** 34 archivos borrados (versión anterior y `asset/`), 4 modificados (`.gitignore`, `README.md`, `package.json`, `package-lock.json`) y sin versionar: `index.html`, `src/`, `public/`, `vite.config.js`, `docs/`.

Los **7 commits**, con sus comandos listos para copiar, el chequeo previo (terminal, Pages, remoto) y el bloque para sincronizar con el remoto y empujar están en **[commits-fase-0.md](commits-fase-0.md)**. Esta fase la ejecutas tú.

---

## Fase 1 · Montar React sobre Vite

**Estado: hecha en el código.** Los 4 commits y sus comandos están en **[commits-fase-1.md](commits-fase-1.md)**.

**Objetivo:** que la app arranque con React y muestre una página mínima, con TypeScript, oxlint y Tailwind funcionando. Todavía no se migra interfaz.

**Qué se hizo:**
- `react` y `react-dom` 19; en desarrollo: `@vitejs/plugin-react`, `typescript` 7, los tipos de React y Node, y `oxlint`.
- La auditoría de dependencias (`audit fix`): de 4 vulnerabilidades altas (Vite, PostCSS, nanoid y source-map-js, todas de desarrollo) a 0. Vite pasó a 8.4.
- `vite.config.js` → `vite.config.ts` con `react()` y `tailwindcss()`.
- Tres `tsconfig` como la plantilla (raíz, app y node), con `strict` explícito. No hace falta `vite-env.d.ts`: los tipos de Vite entran por `types` en `tsconfig.app.json`.
- `.oxlintrc.json` con la regla de hooks como error. Ignora el JavaScript vanilla (`src/main.js`, `src/scripts/`) hasta que se borre en la Fase 5.
- Scripts: `dev`, `build` (`vite build`), `preview`, `lint` (`oxlint`) y `typecheck` (`tsc -b`).
- `index.html` queda con el `<div id="root">`, el `<noscript>` y el script de `src/main.tsx`; `src/main.tsx` y `src/App.tsx` son mínimos.

**Dos desvíos respecto al plan original, a propósito:**
- **oxlint en lugar de ESLint.** La plantilla oficial de Vite ya no trae ESLint; con oxlint hay una dependencia en vez de cuatro.
- **`build` no revisa tipos.** La plantilla encadena `tsc -b && vite build`, pero así el commit de las dependencias dejaría el build roto (aún no existirían los `tsconfig`). El chequeo de tipos es `pnpm typecheck`.

**Verificación hecha:** lint (con una prueba negativa), typecheck y build sin errores; el HTML construido no tiene scripts en línea; `pnpm audit` en 0; en Chrome real, React monta, los tokens y las fuentes se aplican, 0 peticiones a otros orígenes y 0 errores en consola.

---

## Fase 2 · Consolidar las fuentes

**Estado: hecha en el código.** Los 2 commits y sus comandos están en **[commits-fase-2.md](commits-fase-2.md)**.

**Objetivo:** bajar de 7 a 4 archivos de fuente, de 118 KB a unos 42 KB. Las fuentes ya eran locales desde la Fase 0: aquí no hay nada que instalar ni importar.

**Qué cambia en pantalla** (comparé cada reemplazo con los tamaños reales del sitio antes de elegir):

| Texto | Antes | Ahora | Por qué |
|---|---|---|---|
| Menú | Lexend 700 | Poppins 700 | La misma negrita, un poco más ancha. Cabe igual: en móvil ya pasaba a dos filas |
| Saludo «hola, soy» | Gluten 230 | Genos 400 | Es igual de ligera y deja que el nombre en Righteous siga siendo lo que más pesa. Righteous en el saludo competía con él |
| Título de cada proyecto | Noto Serif 700 | Poppins 700 | Genos se ve demasiado fina a 23 px sobre la tarjeta gris, y Righteous solo existe en peso 400, así que `bolder` le habría inventado una negrita falsa |

Quedan Poppins 400 y 700 (texto base, menú y títulos de tarjeta), Righteous (el nombre) y Genos (títulos de sección, de habilidades y el saludo). Si algún reemplazo no te convence, cambiarlo es una línea de CSS (ver [commits-fase-2.md](commits-fase-2.md#si-no-te-convence-un-reemplazo)).

**Qué se hizo en el CSS (`globals.css`):**
- Fuera los tres `@font-face` de Lexend, Gluten y Noto Serif y sus tokens `--font-navbar`, `--font-noto` y `--font-gluten`.
- `.nav-pills` y `.card-title` usan ahora `--font-base`; el título de tarjeta pasa de `bolder` a `700` explícito, para no depender del peso del contenedor.
- `.fs-cs-4` (el saludo) comparte regla con `.fs-cs-2`: las dos son Genos 400.
- De paso, la alternativa de Genos pasó de `serif` a `sans-serif`, que es lo que es.

**Verificación hecha:** lint, typecheck y build sin errores; el build emite 4 archivos `.woff2` y ya no quedan referencias a las fuentes que se soltaron. En Chrome real, cada texto resuelve la fuente prevista (menú Poppins 700, saludo Genos 400, nombre Righteous, tarjeta Poppins 700), se descargan solo esas 4 fuentes, 0 peticiones a otros orígenes y 0 errores en consola.

---

## Fase 3 · Header y menú anclado

**Estado: hecha en el código.** Los 3 commits y sus comandos están en **[commits-fase-3.md](commits-fase-3.md)**.

**Objetivo:** el menú sticky con scrollspy funcionando en React, sin cambiar su comportamiento ni su aspecto.

**Qué se hizo:**
- `src/hooks/useScrollSpy.ts`: el `IntersectionObserver` de `src/scripts/nav.js` hecho hook. Recibe los `id` de las secciones y devuelve el de la que cruza una franja de 5% en el centro de la pantalla. No mueve el scroll: la navegación sigue siendo nativa (anclas y `scroll-behavior` en CSS).
- `src/content/navigation.ts`: `NAV_ITEMS`, la lista de las cuatro secciones (`id` y texto). Es la única fuente: el menú la usa para los enlaces y, en la Fase 4, cada sección la usará para su `id`.
- `src/components/layout/SiteHeader.tsx`: el menú de siempre (mismas clases, mismo marcado que el vanilla), con `aria-current="location"` en el enlace de la sección actual.
- `src/App.tsx`: el header, un `<h1>` oculto (`sr-only`) y cuatro secciones de relleno con su `<h2>`. La Fase 4 reemplaza el relleno por las secciones reales.

**Un detalle del hook:** compara los `id` por valor y no por referencia. Así, si quien lo usa pasa un arreglo nuevo en cada render, el observador no se desconecta y se vuelve a crear cada vez.

**Verificación hecha:** lint, typecheck y build sin errores. En Chrome real: al cargar, el activo es «Acerca de mí»; al hacer clic en cada enlace la página baja con scroll suave y queda un solo ítem activo (siempre el correcto, también en «Hablemos», cuya sección no llega a quedar arriba del todo); al recorrer la página a mano el ítem cambia en el punto esperado; con un ancla en la URL (`#proyectos`) arranca marcando esa sección; el header queda fijo arriba; en móvil (375 px) el menú pasa a dos filas y no hay scroll horizontal; 0 peticiones a otros orígenes y 0 errores en consola.

---

## Fase 4 · Las cuatro secciones

**Estado: hecha en el código.** Los 8 commits y sus comandos están en **[commits-fase-4.md](commits-fase-4.md)**.

**Objetivo:** paridad visual y de comportamiento con el landing vanilla.

**Qué se hizo:**
- **Imágenes:** `public/projects`, `public/technologies` y `public/social` pasaron a `src/assets/`, y las de proyectos a kebab-case. Las moví con `mv` y no con `git mv` (así no queda nada en el área de preparación sin que lo pidas); el `git add -A` del primer commit las muestra como renombradas. En `public/` quedan el favicon y las banderas.
- **Contenido en `src/content/`**, con tipos y sin texto incrustado en los componentes:
  - `roles.ts`: los roles del typewriter.
  - `social.ts`: las tres URLs (LinkedIn, GitHub, CV), la foto y las redes del hero.
  - `skills.ts`: `TECHNOLOGIES` (una entrada por tecnología, con su ícono, su frase y la descripción del modal) y `SKILL_CATEGORIES` (cómo se agrupan en tarjetas).
  - `projects.ts`: `PROJECTS`. Para agregar uno se suma un objeto a la lista (y un `accent` en CSS si lleva un color nuevo).
  - `navigation.ts`: además de `NAV_ITEMS`, ahora exporta `SECTION_ID`, y cada sección lo usa para su `id`: si cambia, cambia en el menú y en la sección a la vez.
- **Secciones:** `src/components/sections/{About,Skills,Projects,Contact}Section.tsx`, con `SkillCard` y `TechModal` en `components/skills/`, `ProjectCard` en `components/projects/` y, en `components/ui/`, `Typewriter`, `ExternalLink` (todo enlace que sale del sitio lleva `target="_blank"` y `rel="noopener noreferrer"`, en un solo sitio) e `icons`.
- **Typewriter:** el mismo comportamiento del vanilla (escribe, espera, borra solo lo que cambia y sigue con el siguiente) con un bucle más simple. El primer rol es el valor inicial. Si el usuario pidió menos movimiento, un hook (`usePrefersReducedMotion`) lo deja quieto en ese primer rol, también si cambia la preferencia con la página abierta.
- **Un solo modal:** `TechModal` es un `<dialog>` nativo abierto con `showModal()`. El navegador se encarga de dejar inerte el resto de la página, llevar el foco al botón de cierre, devolverlo al botón que lo abrió y cerrar con Escape. Reemplaza los nueve modales copiados del vanilla. Solo se anima la entrada; al cerrar desaparece de inmediato.
- **Imágenes en el marcado:** todas con `alt`, `width` y `height`, y con `loading="lazy"` las que están bajo el pliegue (la foto del hero no).

**Tres cosas que aparecieron en el camino:**
- **El reset de Tailwind rompe el centrado del `<dialog>`.** Pone `margin: 0` a todos los elementos y le quita el `margin: auto` con el que el navegador centra los diálogos modales: quedaba pegado a la esquina superior izquierda. Ni el linter ni los tipos lo ven; lo encontré probando el clic en el fondo. Se arregla con `margin: auto` en `.modal-dialog`.
- **oxlint avisó de un `setState` dentro de un efecto** en el typewriter. Lo resolví separando el componente que anima del que muestra el texto quieto: así el reinicio sale de montar y desmontar, no de un efecto.
- **Las imágenes pesan mucho** y hay archivos sin usar. Ver la [Fase 5](#fase-5--paridad-limpieza-y-documentación).

**Cambios respecto al vanilla, a propósito:**
- Modal con `<dialog>`: se anima solo al abrir.
- Los botones «Play» llevan el nombre del proyecto para los lectores de pantalla («Play CluckSys»), porque los tres decían solo «Play».
- El texto alternativo del primer ícono de cada tarjeta de proyecto es «HTML5» (antes «HTML»), porque sale del mismo dato que usa la sección Habilidades.
- Los íconos de cada tarjeta de habilidades se reparten el ancho a partes iguales; la última fila incompleta (PHP) ocupa todo el ancho, como antes.

**Verificación hecha:**
- `lint`, `typecheck` y `build` sin errores, también en cada estado intermedio de los commits.
- En Chrome real, estructura (4 secciones, un solo `<h1>`, 9 botones, 3 tarjetas, un `<dialog>`), 7 enlaces externos con `rel="noopener noreferrer"`, 22 imágenes con `alt` y medidas y ninguna rota.
- Typewriter: rota los 5 roles; con `prefers-reduced-motion` queda quieto y el scroll deja de ser suave.
- Modal con ratón y teclado: Tab no sale a la página de detrás, cierra con Escape, con el fondo y con el botón, el foco vuelve al disparador y un clic dentro del panel no lo cierra. Las 9 tecnologías muestran su título y su color de marca.
- Scrollspy correcto en las cuatro secciones; móvil (375 px) sin scroll horizontal; 4 fuentes, 0 peticiones a otros orígenes y 0 errores en consola.
- Comparado con el vanilla (`master`) a 1280 y 375 px: misma altura de página y mismo layout en las cuatro secciones.

---

## Fase 5 · Paridad, limpieza y documentación

**Estado: hecha en el código.** Los 7 commits y sus comandos están en **[commits-fase-5.md](commits-fase-5.md)**.

**Objetivo:** quitar lo que sobra, medir y dejar los docs al día.

**Qué se hizo:**
- **Limpieza:** borré el JavaScript vanilla (`src/main.js` y `src/scripts/`) con la excepción que el linter tenía para él, las banderas de `public/flags/` y las 11 imágenes que ninguna sección importa (`social/github.png` y `social/linkedin.png`, porque las redes usan SVG; los tres `…-name.png` de proyectos; y los íconos `aws`, `git`, `java`, `python`, `react` y `spring`). También quité del `.gitignore` la entrada de un archivo que ya no existe. En `public/` queda solo el favicon.
- **Imágenes:** las 13 que se usan pasaron a WebP con transparencia, al tamaño con que se muestran y con margen para pantallas densas: íconos de tecnología a 256 px como máximo, logos de proyecto a 192 px (el de GhostNumber a 120 × 175) y la foto a 640 px. Suman **unos 121 KB en lugar de 877 KB**. Los íconos se nombran por tecnología (`vscode.webp`, no `codevs.png`) y la foto pasó a `src/assets/profile.webp`.
- **Íconos de las tarjetas de proyecto:** los de HTML, CSS y JavaScript se mostraban a 25 × 22 aunque son cuadrados, porque el contenedor les recortaba el alto (Lighthouse lo marcó como «proporción incorrecta»; ya estaba así en el vanilla). Ahora conservan su proporción.
- **Precarga:** un plugin pequeño en `vite.config.ts` agrega al HTML del build la precarga de las 4 fuentes y de la foto del hero, que el navegador solo descubría tarde (las fuentes las pide el CSS; la foto la pone React cuando ya ejecutó el JavaScript). La foto además pide prioridad alta (`fetchPriority="high"`). En desarrollo no hace nada, porque no hay archivos con hash que precargar.

**Medición** (build de producción con `pnpm preview`, perfil limpio de Chrome y caché desactivada; Lighthouse con la configuración de móvil por defecto, con red y CPU limitadas, y con la de escritorio):

| | Antes | Después |
|---|---|---|
| Peso de la página (todo cargado) | 985 KB | **246 KB** |
| Peticiones | 21 | 21 |
| Lighthouse móvil: rendimiento | 89 | **99** |
| LCP móvil | 3,2 s | **2,0–2,1 s** |
| CLS móvil | 0,112 | **0** |
| Lighthouse escritorio: rendimiento | 99 | **100** |
| Accesibilidad / Buenas prácticas | 100 / 96 | 100 / **100** |
| SEO | 92 | 92 |

Qué cambio mueve cada cifra (lo medí quitando el plugin de precarga y la prioridad de la foto, con las imágenes ya optimizadas: rendimiento móvil 95–96, LCP 2,0 s, CLS 0,11–0,12):
- **Las imágenes** bajan el peso de 985 a 246 KB y el LCP de 3,2 a 2,0 s.
- **La precarga** quita el CLS (0,11 → 0): al cambiar la fuente de reserva por Righteous, el título del hero se reacomodaba. No mueve el LCP.
- **El arreglo de proporción** sube las Buenas prácticas de 96 a 100.
- **El SEO se queda en 92 por un falso positivo:** `vite preview` responde con el `index.html` a cualquier ruta, también a `/robots.txt`, y Lighthouse lo lee como un robots.txt inválido. En GitHub Pages esa ruta responde 404, que no penaliza; queda sin confirmar hasta medir una URL pública.
- Lo que queda en rojo (JavaScript sin usar: 37 KB del paquete único, sobre todo React; la solicitud de CSS que bloquea el render, unos 150 ms; el tamaño de los íconos, porque un mismo archivo de 256 px sirve a la tarjeta de 64 px, al modal de 144 px y a pantallas densas) lo dejo así a propósito.

**La meta de «menos de 10 archivos» no se cumple, y propongo cambiarla.** Hay 21 peticiones: 8 base (HTML, CSS, JS, 4 fuentes y favicon) y 13 imágenes. Chrome carga las imágenes `lazy` que están a menos de unos 1 250 px del borde de la pantalla y la página es corta, así que en escritorio casi todas se piden desde el principio (en móvil, 15 al cargar y 20 después de recorrerla). Bajar de 10 obligaría a pegar los íconos dentro del JavaScript o a quitar el lazy-loading, y con 246 KB y un LCP de 2 s no hay ganancia real. Propuesta: medir **peso y LCP** (menos de 300 KB y LCP por debajo de 2,5 s en móvil), que ya se cumplen. Queda como decisión abierta (ver la tabla de arriba).

**Verificación hecha:**
- `lint`, `typecheck` y `build` sin errores, también en cada estado intermedio de los commits.
- En Chrome real sobre el build de producción, el mismo recorrido de la Fase 4: estructura, 7 enlaces externos con `rel="noopener noreferrer"`, 22 imágenes con `alt` y medidas y ninguna rota, modal con ratón y teclado en las 9 tecnologías (Escape, fondo y botón, con el foco de vuelta), typewriter (y quieto con `prefers-reduced-motion`), scrollspy, móvil sin scroll horizontal, 4 fuentes, 0 peticiones a otros orígenes y 0 errores en consola.
- Comparación visual de tarjetas, habilidades, modal y hero: las imágenes en WebP se ven igual de nítidas.

---

## Fase 6 · Animaciones con GSAP

**Estado: hecha en el código.** Los commits están en **[commits-fase-6.md](commits-fase-6.md)**.

> **Nota:** lo de abajo describe lo que se hizo en esta fase. La [Fase 7](#fase-7--rediseño-del-sitio) reemplazó `useSectionAnimations` por un hook por efecto y cambió los números de la medición.

**Objetivo:** animaciones de entrada sin romper accesibilidad ni el scroll por anclas.

**Qué se hizo:**
- **Dependencias:** `gsap` 3.15 y `@gsap/react` 2.1. GSAP se publica con una licencia sin costo e incluye ScrollTrigger y SplitText. `pnpm audit` sigue en 0. El mismo commit pasa el proyecto de npm a pnpm (ver la tabla de decisiones).
- **`src/lib/gsap.ts`:** registro único de `useGSAP`, ScrollTrigger y SplitText. El resto del código importa de ahí y nunca de `gsap` directamente.
- **`src/hooks/useSectionAnimations.ts`**, que se usa desde `App.tsx` y **no toca el marcado de las secciones**:
  - **El nombre del hero** (`<h1>`) entra letra por letra con SplitText (`yPercent` y `opacity`, con escalonado de 0,04 s). Al terminar, `split.revert()` devuelve el texto a su forma normal: queda un nodo de texto, sin divs por letra y sin el `aria-label` que SplitText agrega mientras dura.
  - **El contenido de Habilidades, Proyectos y Hablemos** sube 40 px y se hace visible cuando cada bloque llega al 88 % de la pantalla (un `ScrollTrigger` por bloque, con `once: true`). El `<dialog>` del modal queda fuera.
  - **La foto del hero no se anima**: es la imagen del LCP y animarla lo retrasaría.
- **Movimiento reducido:** todo vive dentro de `gsap.matchMedia` con `(prefers-reduced-motion: no-preference)`. Con `reduce` no se crea nada y la página se ve completa desde el principio. Si el usuario cambia la preferencia con la página abierta, GSAP deshace o vuelve a crear las animaciones solo.
- **Doble montaje de `StrictMode`:** `useGSAP` revierte el contexto al desmontar, así que en desarrollo no quedan letras duplicadas ni ScrollTriggers repetidos.

**Decisiones de diseño:**
- **Solo `opacity` y posición, nunca `visibility`.** Con `visibility: hidden` lo que aún no se reveló desaparece del árbol de accesibilidad, y un lector de pantalla, que no hace scroll, nunca lo encontraría. Con `opacity: 0` el contenido sigue disponible, y si se enfoca con el teclado el navegador hace scroll hasta él y se revela.
- **`clearProps: 'all'` al terminar.** Los estilos en línea de GSAP pisarían el `transform` del hover de las tarjetas (`scale(1.05)`).
- **Animación en `App`, no dentro de cada sección.** Los componentes siguen siendo marcado y datos. Cambiar o quitar las animaciones es tocar un solo hook.
- **Animar los hijos de cada sección, no la sección.** El scrollspy observa las secciones con un `IntersectionObserver`; si se movieran con `transform`, su posición cambiaría mientras animan.

**ScrollSmoother: recomiendo no usarlo.** Reemplaza el scroll nativo por un contenedor movido con `transform`, y eso choca con lo que ya funciona bien: el menú fijo (`position: sticky`), las anclas con `scroll-margin-top`, el scrollspy y el scroll suave por CSS, que ya cubre «animar el salto entre secciones». Además suma peso a un presupuesto que está justo (ver abajo). Queda como decisión abierta en la tabla de arriba.

**Costo medido** (build de producción con `pnpm preview`, perfil limpio de Chrome y caché desactivada; Lighthouse con la configuración de móvil por defecto y la de escritorio):

| | Fase 5 | Con GSAP |
|---|---|---|
| JavaScript (comprimido) | 74 KB | 122 KB |
| Peso de la página (todo cargado) | 246 KB | **292 KB** |
| Peticiones | 21 | 21 |
| Lighthouse móvil: rendimiento | 99 | 98 |
| LCP móvil | 2,1 s | 2,3 s |
| CLS móvil | 0 | 0 |
| Lighthouse escritorio: rendimiento | 100 | 100 |
| Accesibilidad / Buenas prácticas | 100 / 100 | 100 / 100 |

Sigue dentro del presupuesto que se propuso (menos de 300 KB y LCP por debajo de 2,5 s en móvil), pero con poco margen: **quedan unos 8 KB y 0,2 s**. Cualquier librería o imagen nueva obliga a decidir qué se sacrifica.

**Verificación hecha:**
- `lint`, `typecheck` y `build` sin errores, también en cada estado intermedio de los commits, encima de los 7 de la Fase 5.
- En Chrome real, en producción y en desarrollo (con `StrictMode`):
  - **Hero:** el `<h1>` se divide en 11 letras al cargar y, al terminar, vuelve a ser texto normal, sin `aria-label` ni estilos.
  - **Secciones:** sin hacer scroll, los bloques de abajo están ocultos pero **ninguno con `visibility: hidden`**. Al llegar a cada sección se revelan y se limpian sus estilos en línea. El último bloque de Proyectos se revela al seguir bajando.
  - **Hover:** el hover de las tarjetas sigue dando `scale(1.05)`.
  - **Modal:** sigue funcionando, y el `<dialog>` queda sin estilos en línea.
  - **Anclas:** el clic en «Proyectos» baja hasta la sección, la revela y la marca en el menú.
  - **Teclado:** enfocar un botón que aún no se había visto lo revela.
  - **Movimiento reducido** desde el inicio: nada dividido, nada oculto, ningún estilo en línea. Cambiando la preferencia con la página abierta, las animaciones se deshacen y se vuelven a crear.
  - 0 peticiones a otros orígenes y 0 errores en consola.
- **Con la CSP prevista** (`script-src 'self'; style-src 'self'; …`, la de [security.md](security.md#content-security-policy)) puesta como `<meta>`, el mismo recorrido funciona sin ninguna violación. El bundle no contiene `eval` ni `new Function`. Se puede usar tal cual, sin relajarla.

---

## Fase 7 · Rediseño del sitio

**Estado: hecha en el código.** Los commits y sus comandos están en **[commits-fase-6.md](commits-fase-6.md)**, junto con los de la Fase 6 y el cambio a pnpm, porque ninguna de las tres está commiteada todavía y tocan los mismos archivos.

**Objetivo:** rehacer la capa visual con la estructura, la tipografía a gran escala y las animaciones de [patricktischendorf.de](https://www.patricktischendorf.de/), con el contenido de este portafolio y en monocromo. Lo pidió el autor; lo que se reutiliza es la **idea** (qué hace cada efecto y cómo se organiza la página), no el código.

**Qué NO se copió, a propósito:** ningún archivo del sitio de referencia (Webflow, Barba, jQuery, el runtime de Webflow), ni sus imágenes, ni sus textos, ni su analítica (Pirsch), ni su fuente de pago. Cada comportamiento está escrito desde cero con GSAP y React; el texto es del portafolio.

**Qué se hizo:**
- **Estructura nueva:**
  - **Hero:** el título a pantalla completa, en tres líneas escalonadas («Ingeniero / de Software & / Web Developer»), con el botón «Hablemos».
  - **Presentación:** saludo, roles que se escriben, resumen, «Ver currículum» y el retrato en un círculo con parallax.
  - **Habilidades:** cuatro paneles en fila (40 / 20 / 20 / 20 %) que se ensanchan al pasar el cursor, tocar o enfocar con el teclado.
  - **Proyectos:** filas con el número en contorno y el nombre en mayúsculas; una vista previa sigue al cursor.
  - **Pie («Hablemos»):** invitación a escribir por LinkedIn, tres columnas de enlaces y «david tejada.» a todo el ancho.
  - **Menú:** una píldora «menú +» arriba a la derecha que se despliega.
  - **Pantalla de carga:** una pila de tarjetas (logos y foto) que cae y deja subir un telón.
- **Los efectos** (tabla completa con su condición de uso en [design-system.md](design-system.md#movimiento)): título dividido en letras, letras y botones magnéticos, reveals al hacer scroll, parallax, paneles, vista previa de proyectos, punto del cursor, scroll suave y pantalla de carga. Cada uno es un hook en `src/hooks/` y todos respetan `prefers-reduced-motion`.
- **Contenido:** `src/content/about.ts` (titular, saludo y resumen). **El texto del resumen lo escribí yo: revísalo y cámbialo por el tuyo.** `projects.ts`, `skills.ts` y `social.ts` perdieron los campos que solo servían al diseño anterior (`accent`, `iconSize`, `perRow`, `SocialId`).
- **Se borró lo que ya no se usa:** `ContactSection`, `ProjectCard`, `SkillCard`, `ui/icons`, `useSectionAnimations`, todos los colores azules, rojos y de marca, la escala `fs-*` y las fuentes Poppins, Righteous y Genos.
- **Una dependencia nueva:** `lenis` 1.3.30 (licencia MIT, pocos KB) para el scroll suave.
- **Imágenes:** los íconos de tecnologías pasaron de 256 a 160 px (de 73 a 38 KB en total); ninguno se muestra a más de 144 px.
- **`vite.config.ts`:** `assetsInlineLimit: 0`, porque por defecto Vite metía en el JavaScript, como base64, los íconos de menos de 4 KB y engordaba el único archivo que bloquea el primer pintado (130 → 141 KB comprimidos). El plugin de precarga solo precarga las fuentes.

**Decisiones:**

| Tema | Decisión | Por qué |
|---|---|---|
| Colores | Monocromo: seis grises, sin color de marca | Lo pidió el autor («algo minimalista en colores»). Tabla y contrastes en [design-system.md](design-system.md#paleta) |
| Tipografía | **Inter Tight** 400 y 500 como relevo de **Artific** | Artific es de pago (Power Type Foundry): hace falta comprar su licencia web y aportar los `.woff2`. Cambiarla son dos archivos y una variable ([cómo](design-system.md#relevo-de-artific)) |
| Pantalla de carga | Solo en la primera visita de cada sesión (`sessionStorage`, clave `portfolio-intro-played`) y nunca con movimiento reducido | Es un efecto de «presentación»: repetirla en cada recarga cansa. Dura unos 1,2 s |
| Scroll suave | Lenis, no ScrollSmoother | Lenis solo suaviza la posición del scroll nativo: el menú, las anclas y el scrollspy siguen igual. ScrollSmoother lo reemplaza por un contenedor con `transform` (ver la [Fase 6](#fase-6--animaciones-con-gsap)) |
| Contacto | Sigue sin formulario | Mismo motivo de siempre: sin servidor y LinkedIn no permite enviar a su bandeja desde una web |
| Efectos tras el primer pintado | Reveals, parallax, paneles, vista previa, botones magnéticos, Lenis y cursor esperan un fotograma ([`useMotionReady`](../src/hooks/useMotionReady.ts)) | Montar todo antes del primer pintado alarga la tarea que pinta la pantalla de carga y el título. El TBT móvil quedó entre 10 y 60 ms según la corrida (antes de este cambio, 20–30 ms): el TBT varía mucho entre corridas, así que no es una ganancia que pueda prometer |

**Medición** (build de producción con `pnpm preview`, Chrome limpio y sin caché; Lighthouse con la configuración de móvil por defecto, con red y CPU limitadas, y con la de escritorio):

| | Fase 6 | Fase 7 |
|---|---|---|
| JavaScript (comprimido) | 122 KB | 130 KB |
| Peso de la página (todo cargado) | 292 KB | **267 KB** |
| Peticiones | 21 | **19** (HTML, CSS, JS, 2 fuentes, 13 imágenes y el favicon) |
| Lighthouse móvil: rendimiento | 98 | 96–98 |
| LCP móvil | 2,3 s | **2,3–2,8 s, según la corrida** |
| CLS móvil | 0 | 0 |
| Lighthouse escritorio: rendimiento | 100 | 100 (LCP 0,4 s) |
| Accesibilidad / Buenas prácticas | 100 / 100 | 100 / 100 |
| SEO | 92 | 92 (el mismo falso positivo del `robots.txt` de `vite preview`) |

**El LCP móvil ya no cumple de forma estable el presupuesto de 2,5 s.** Lo que averigüé, en orden:
1. En la primera visita el elemento del LCP es la foto de la pantalla de carga, no el título. Como la dibuja React, el navegador solo la descubre después de bajar y ejecutar el JavaScript.
2. Chrome tomaba como candidato a LCP un segundo instante (a los ~800 ms, sin limitar): cuando la tarjeta terminaba de crecer o se movía un píxel, la foto «pasaba a ser más grande». Lighthouse escala ese instante con la red lenta y salían 2,6–2,8 s. **Arreglado:** la foto entra quieta y a su tamaño final, y solo se mueven las demás tarjetas. Ahora hay un único candidato, a los ~150 ms sin limitar.
3. Lo que queda es el piso de esta arquitectura: HTML → JavaScript → React pinta la pantalla de carga → foto. **Quitando GSAP por completo del JavaScript inicial (80 KB comprimidos en vez de 130) el LCP simulado sigue en 2,5 s**, así que cargar GSAP de forma diferida ganaría 0,1–0,3 s a cambio de bastante complejidad: no lo hice. Precargar la foto en el HTML tampoco lo mejora (se estabiliza en 2,6 s) y le cuesta 25 KB a quien vuelve: tampoco.
4. Lo que sí lo bajaría de verdad es que el primer pintado no dependa del JavaScript: **prerenderizar la página en el build** (que el HTML ya traiga la pantalla de carga y el título). Es una fase aparte y opcional; es la misma que ya contemplaba la fila «HTML vacío sin JavaScript» de la tabla de decisiones.

El peso sí cumple (267 KB < 300 KB). En escritorio y en un móvil real el LCP está muy por debajo (0,4 s en escritorio).

**Verificación hecha** (Chrome real, producción y desarrollo con `StrictMode`; scripts de prueba por CDP):
- `lint`, `typecheck` y `build` sin errores.
- **Hero:** 32 letras (el `aria-label` conserva el título completo) y, con ratón, las letras cercanas al cursor se estiran y se inclinan y vuelven a su sitio.
- **Botones magnéticos:** se desplazan 18 px como máximo hacia el cursor y vuelven con rebote.
- **Menú:** abre y cierra, Escape lo cierra y devuelve el foco al disparador, y un enlace baja hasta su sección con Lenis y queda marcado.
- **Proyectos:** la vista previa desliza entre filas y se esconde al salir; el logo en línea solo se oculta con ratón y pantalla ancha.
- **Habilidades:** los paneles se ensanchan con el cursor y con el foco del teclado; el modal abre y cierra con Escape.
- **Pantalla de carga:** corre una sola vez por sesión (la segunda carga no la muestra); el scroll vuelve a funcionar al terminar.
- **Movimiento reducido:** sin pantalla de carga, sin letras partidas, sin Lenis y sin cursor; todo visible, y cambiar la preferencia con la página abierta crea o deshace los efectos sin errores.
- Móvil (320, 375, 412 y 768 px): sin scroll horizontal. Solo se contacta el propio origen y no hay errores en consola.

**Puntos abiertos de esta fase:**
- **Artific:** si quieres la fuente de verdad, hay que comprar la licencia web y pasarme los `.woff2` (solo pesos 400 y 500).
- **Texto de `about.ts`:** es mío; cámbialo por el tuyo.
- **Presupuesto de LCP:** decidir entre aceptar 2,3–2,8 s en laboratorio, o abrir una fase de prerenderizado.
- **Menciones históricas de npm** en los docs de las fases anteriores: se pueden purgar del todo si lo prefieres.

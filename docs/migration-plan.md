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
- [ ] **Fase 6** · Animaciones con GSAP
- [ ] **Fase 7** · Despliegue en GitHub Pages
- [ ] **Fase 8** · Revisión final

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
| Estructura | `src/{components,hooks,content,assets,lib,styles}`. Las imágenes se importan desde `src/assets`: Vite les pone nombre con hash, respeta la ruta base y mete en línea las más pequeñas |
| HTML vacío sin JavaScript | **Aceptado, con mitigación.** Al ser React en el cliente, el HTML llega vacío y se llena con JS. Dejo `<title>`, la descripción y un `<noscript>` estáticos en `index.html`. Si más adelante importan las previsualizaciones en redes o el SEO, se puede prerenderizar en el build (fase aparte, opcional) |
| Fuentes | **Decidido:** autoalojadas. Los `.woff2` se descargaron al repositorio (`src/assets/fonts/`, con su licencia OFL) y se declaran con `@font-face`: ni Google Fonts ni paquetes ni CDN. Son 4 archivos (42 KB): Poppins 400 y 700 (texto base, menú y títulos de tarjeta), Righteous (el nombre) y Genos (títulos y saludo). **Decidido (Fase 2):** se soltaron Lexend, Gluten y Noto Serif, que eran 3 archivos más (118 KB en total) |
| Terceros | **Decidido:** cero peticiones a otros orígenes al cargar la página (fuentes locales, sin CDN, sin analítica). Cada petición a un proveedor le entrega la IP del visitante. Los enlaces a LinkedIn, GitHub, Drive y proyectos solo se contactan si el visitante hace clic |
| Meta de "menos de 10 archivos por carga" | **Abierto: no se cumple y propongo cambiarla (medida en la Fase 5).** Hoy son 21 peticiones (HTML, CSS, JS, 4 fuentes, 13 imágenes y el favicon), con 246 KB y un LCP de 2,0 s en móvil. Bajar de 10 obliga a pegar los íconos dentro del JavaScript o a quitar el lazy-loading, sin ganancia real. Propuesta: medir **peso y LCP** (menos de 300 KB y LCP por debajo de 2,5 s en móvil), que ya se cumplen. Detalle en la [Fase 5](#fase-5--paridad-limpieza-y-documentación) |
| ScrollSmoother de GSAP | **Abierto (Fase 6).** Reemplaza el scroll nativo y puede pelear con las anclas del menú y el scrollspy. Empiezo con ScrollTrigger y SplitText, y lo evaluamos aparte |
| Dónde se despliega | **Decidido: GitHub Pages**, como sitio estático. **Falta:** la URL final: como proyecto en `ingdave.github.io/Portfolio-v.2/` (con `base`), o en la raíz con un repositorio `IngDave.github.io` o dominio propio (sin `base`) |
| Hablemos | **Decidido:** sin formulario. Un solo botón rojo, "Escríbeme por LinkedIn", que abre tu perfil en otra pestaña. LinkedIn no permite enviar a tu bandeja desde una web, y enviar desde un Outlook propio exigiría servidor |

## Reglas de commits

Aplican a todos los commits del proyecto (también están en [conventions.md](conventions.md#git)).

- **Formato:** `tipo: mensaje`, con tipos en inglés: `feat`, `fix`, `refactor`, `style`, `perf`, `build`, `chore`, `docs`, `test`.
- **Asunto:** en primera persona y en presente (agrego, muevo, quito, arreglo, paso a…), minúscula, sin punto, hasta 72 caracteres.
- **Cuerpo:** en primera persona y con palabras normales. Cuenta **qué cambié y por qué**, en una a tres frases. Nada de listas de archivos; para eso está el diff.
- **Sin marcas de agua:** ningún `Co-Authored-By`, ningún "Generated with", ningún emoji. Los commits son tuyos.
- **Atómicos:** un commit es un cambio con sentido y el proyecto compila después de cada uno.
- **Antes de commitear:** `git status`, `git diff --staged` y, desde la Fase 1, `npm run lint`, `npm run typecheck` y `npm run build` sin errores.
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
- `npm audit fix`: de 4 vulnerabilidades altas (Vite, PostCSS, nanoid y source-map-js, todas de desarrollo) a 0. Vite pasó a 8.4.
- `vite.config.js` → `vite.config.ts` con `react()` y `tailwindcss()`.
- Tres `tsconfig` como la plantilla (raíz, app y node), con `strict` explícito. No hace falta `vite-env.d.ts`: los tipos de Vite entran por `types` en `tsconfig.app.json`.
- `.oxlintrc.json` con la regla de hooks como error. Ignora el JavaScript vanilla (`src/main.js`, `src/scripts/`) hasta que se borre en la Fase 5.
- Scripts: `dev`, `build` (`vite build`), `preview`, `lint` (`oxlint`) y `typecheck` (`tsc -b`).
- `index.html` queda con el `<div id="root">`, el `<noscript>` y el script de `src/main.tsx`; `src/main.tsx` y `src/App.tsx` son mínimos.

**Dos desvíos respecto al plan original, a propósito:**
- **oxlint en lugar de ESLint.** La plantilla oficial de Vite ya no trae ESLint; con oxlint hay una dependencia en vez de cuatro.
- **`build` no revisa tipos.** La plantilla encadena `tsc -b && vite build`, pero así el commit de las dependencias dejaría el build roto (aún no existirían los `tsconfig`). El chequeo de tipos es `npm run typecheck` y el CI de la Fase 7 corre lint, typecheck y build.

**Verificación hecha:** lint (con una prueba negativa), typecheck y build sin errores; el HTML construido no tiene scripts en línea; `npm audit` en 0; en Chrome real, React monta, los tokens y las fuentes se aplican, 0 peticiones a otros orígenes y 0 errores en consola.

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

**Medición** (build de producción con `npm run preview`, perfil limpio de Chrome y caché desactivada; Lighthouse con la configuración de móvil por defecto, con red y CPU limitadas, y con la de escritorio):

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
- **El SEO se queda en 92 por un falso positivo:** `vite preview` responde con el `index.html` a cualquier ruta, también a `/robots.txt`, y Lighthouse lo lee como un robots.txt inválido. En GitHub Pages esa ruta responde 404, que no penaliza; se confirma en la Fase 7 midiendo la URL pública.
- Lo que queda en rojo (JavaScript sin usar: 37 KB del paquete único, sobre todo React; la solicitud de CSS que bloquea el render, unos 150 ms; el tamaño de los íconos, porque un mismo archivo de 256 px sirve a la tarjeta de 64 px, al modal de 144 px y a pantallas densas) lo dejo así a propósito.

**La meta de «menos de 10 archivos» no se cumple, y propongo cambiarla.** Hay 21 peticiones: 8 base (HTML, CSS, JS, 4 fuentes y favicon) y 13 imágenes. Chrome carga las imágenes `lazy` que están a menos de unos 1 250 px del borde de la pantalla y la página es corta, así que en escritorio casi todas se piden desde el principio (en móvil, 15 al cargar y 20 después de recorrerla). Bajar de 10 obligaría a pegar los íconos dentro del JavaScript o a quitar el lazy-loading, y con 246 KB y un LCP de 2 s no hay ganancia real. Propuesta: medir **peso y LCP** (menos de 300 KB y LCP por debajo de 2,5 s en móvil), que ya se cumplen. Queda como decisión abierta (ver la tabla de arriba).

**Verificación hecha:**
- `lint`, `typecheck` y `build` sin errores, también en cada estado intermedio de los commits.
- En Chrome real sobre el build de producción, el mismo recorrido de la Fase 4: estructura, 7 enlaces externos con `rel="noopener noreferrer"`, 22 imágenes con `alt` y medidas y ninguna rota, modal con ratón y teclado en las 9 tecnologías (Escape, fondo y botón, con el foco de vuelta), typewriter (y quieto con `prefers-reduced-motion`), scrollspy, móvil sin scroll horizontal, 4 fuentes, 0 peticiones a otros orígenes y 0 errores en consola.
- Comparación visual de tarjetas, habilidades, modal y hero: las imágenes en WebP se ven igual de nítidas.

---

## Fase 6 · Animaciones con GSAP

**Objetivo:** animaciones de entrada sin romper accesibilidad ni el scroll por anclas.

**Trabajo:**
- `npm install gsap @gsap/react` (los plugins de GSAP ya son gratuitos). `useGSAP` envuelve `gsap.context` y limpia al desmontar, también con el doble montaje de `StrictMode` en desarrollo.
- `src/lib/gsap.ts`: registro único de plugins.
- Reveals con ScrollTrigger en las secciones, SplitText solo en el `<h1>`.
- Todo respeta `prefers-reduced-motion`.
- ScrollSmoother queda fuera hasta decidirlo (ver puntos abiertos).

### Commits

```bash
git add package.json package-lock.json
git commit -m "build: instalo GSAP y su hook para React" -m "Agrego GSAP para las animaciones de entrada y el hook oficial para usarlo con React. Es la única librería de animación que voy a usar."
```

```bash
git add src/lib/gsap.ts
git commit -m "feat: registro los plugins de GSAP en un solo lugar" -m "Registro ScrollTrigger y SplitText una sola vez y los importo desde ahí en los componentes que animan, así no se duplica el registro."
```

```bash
git add src/components/sections src/App.tsx
git commit -m "feat: animo la entrada de las secciones con ScrollTrigger" -m "Cada sección aparece al llegar a ella. Si el usuario tiene activado reducir movimiento, el contenido se muestra directo sin animar."
```

```bash
git add src/components/sections/AboutSection.tsx
git commit -m "feat: animo el título del hero con SplitText" -m "Usé SplitText solo en mi nombre, que es donde se nota. En el resto de la página no vale lo que cuesta cargarlo."
```

**Verificación:** con `prefers-reduced-motion` activado no hay movimiento; el scrollspy y las anclas siguen funcionando; no hay tirones al hacer scroll.

---

## Fase 7 · Despliegue en GitHub Pages

**Objetivo:** el landing en producción como sitio estático en GitHub Pages, con las reglas de [security.md](security.md) que Pages permite.

**Qué implica Pages con Vite:**
- `npm run build` genera `dist/` con el HTML, un JS, un CSS y los assets. No hay servidor en producción.
- No hay cabeceras HTTP propias: la CSP va en un `<meta>` dentro de `index.html` (ver [security.md](security.md#content-security-policy)). Vite no deja scripts en línea en el HTML construido (se confirma en el build real), así que `script-src 'self'` alcanza, sin hashes ni nonce.
- La URL decide la ruta base. Como proyecto (`ingdave.github.io/Portfolio-v.2/`) hace falta `base: '/Portfolio-v.2/'` en `vite.config.ts`; en la raíz (repositorio `IngDave.github.io`) o con dominio propio, no. Las imágenes importadas y el favicon se ajustan solos; un archivo de `public/` referenciado desde código necesita `import.meta.env.BASE_URL`.
- `npm run preview` sirve `dist/` respetando la ruta base, así que sirve para revisarlo en local.
- El plugin de precarga de `vite.config.ts` arma sus `href` con la ruta base, así que sigue funcionando al cambiarla.

**Pasos manuales (no son commits):**
1. En el repositorio: Settings → Pages → Source: **GitHub Actions**.
2. Activar **Enforce HTTPS**.
3. Si se usa dominio propio, configurarlo en Pages y en el DNS.

### Commits

```bash
git add vite.config.ts
git commit -m "build: configuro la ruta base para GitHub Pages" -m "Pages sirve el sitio bajo el nombre del repositorio, así que Vite necesita una ruta base para que carguen los estilos, los scripts y las imágenes."
```

```bash
git add .github/workflows/deploy.yml
git commit -m "chore: agrego el workflow que publica en GitHub Pages" -m "Cada push a master compila el sitio y lo publica, así no subo la carpeta dist a mano. El workflow instala con npm ci y corre lint, typecheck y build antes de desplegar."
```

```bash
git add index.html
git commit -m "feat: agrego la CSP y la política de referrer como meta tags" -m "GitHub Pages no me deja poner cabeceras HTTP, así que la política va en etiquetas meta. Vite no deja scripts en línea, por eso me alcanza con script-src self. Directivas como frame-ancestors no funcionan por esta vía y lo dejé anotado en los docs."
```

Si el build real sí deja scripts en línea, el tercer commit cambia: se documenta la concesión (hashes o `'unsafe-inline'`) y se reescribe.

### Verificación y cierre de la rama

- `npm audit` sin hallazgos altos ni críticos y `npm run build` genera `dist/`.
- `npm run preview` carga estilos, fuentes e imágenes bajo la ruta base.
- Lighthouse sobre la URL pública: el SEO debería pasar de 92 a 100 (hoy lo baja el `/robots.txt` que devuelve `vite preview`; en Pages esa ruta da 404). Si no sube, se revisa.
- Tras fusionar a `master`, el workflow termina en verde y la URL abre; los cuatro ítems del menú y el botón de LinkedIn funcionan; la consola no muestra errores ni violaciones de CSP.

Recomendado: abre un Pull Request de `refactor/react` a `master` en GitHub y usa **Create a merge commit** para conservar los commits. Por terminal:

```bash
git switch master
git merge --no-ff refactor/react -m "feat: migro el portafolio a React"
git push origin master
```

---

## Fase 8 · Revisión final

Checklist de [security.md](security.md#antes-de-publicar-checklist) más:

- [ ] Lighthouse (rendimiento, accesibilidad, buenas prácticas, SEO)
- [ ] Recorrido completo en móvil y escritorio
- [ ] `npm audit` y `npm run build` sin errores
- [ ] `prefers-reduced-motion` y navegación solo con teclado
- [ ] Enlace del CV y de los tres proyectos funcionando
- [ ] La URL publicada carga estilos, fuentes e imágenes (sin 404 por la ruta base)
- [ ] Network en la URL publicada: **cero peticiones a terceros** (solo `ingdave.github.io` o el dominio propio)

Commit condicional, solo si `npm audit` o el repaso piden cambios:

```bash
git add package.json package-lock.json
git commit -m "chore: actualizo dependencias tras revisar npm audit" -m "Subí las versiones que tenían avisos de seguridad y volví a compilar para confirmar que todo sigue funcionando."
```

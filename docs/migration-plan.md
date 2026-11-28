# Plan de migración a React

Paso el portafolio de **JavaScript vanilla a React**, sobre el mismo **Vite** que ya uso, fase por fase. Cada fase termina con el sitio funcionando y con sus commits listos para copiar.

**Alcance: React + Vite, solo frontend.** Sin Next.js (para un landing de una página sería sobreingeniería), sin router, sin estado global, sin base de datos, sin login y sin API propia. Los proyectos y demás contenido viven en `src/content/` y se editan con código. Los planes anteriores (Next.js y la versión con backend) se descartaron; el de backend quedó archivado en [archive/architecture-fullstack.md](archive/architecture-fullstack.md).

## Estado

- [x] **Fase 0** · Dejar ordenado el punto de partida (vanilla)
- [x] **Fase 1** · Montar React sobre Vite
- [x] **Fase 2** · Consolidar las fuentes
- [x] **Fase 3** · Header y menú anclado
- [ ] **Fase 4** · Las cuatro secciones
- [ ] **Fase 5** · Paridad, limpieza y documentación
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
| Meta de "menos de 10 archivos por carga" | **Abierto (Fase 5).** Vite genera un solo JS y un solo CSS y mete en línea los assets pequeños. Las fuentes locales también cuentan: son 4 desde la Fase 2. Mido al final y, si no se alcanza, revisamos la meta en vez de forzarla |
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

**Objetivo:** paridad visual y de comportamiento con el landing vanilla.

**Trabajo:**
- Mover las imágenes de `public/` a `src/assets/` (con `git mv`, que conserva el historial) y renombrar las de proyectos a kebab-case. En `public/` queda solo el favicon.
- Contenido a `src/content/{roles,social,skills,projects}.ts`, con tipos (`navigation.ts` ya existe desde la Fase 3); las imágenes se importan allí. La lógica deja de tener texto incrustado. Para agregar un proyecto se edita `projects.ts`.
- `src/components/sections/{AboutSection,SkillsSection,ProjectsSection,ContactSection}.tsx`.
- `src/components/ui/Typewriter.tsx` y un solo `TechModal` con `<dialog>` nativo que lee de `src/content/skills.ts`, en lugar de los nueve modales duplicados.
- `<img>` con `width`, `height` y `loading="lazy"` bajo el pliegue. Las imágenes se preparan a mano (WebP o SVG, tamaño justo): no hay optimizador en el servidor.
- El marcado del landing vanilla ya no está en `index.html`: se consulta con `git show master:index.html`. Para compararlo en pantalla: `git worktree add ../portfolio-vanilla master`, `npm install` allí y `npm run dev -- --port 5174`.

### Commits

```bash
mkdir -p src/assets
git mv public/projects src/assets/projects
git mv public/technologies src/assets/technologies
git mv public/social src/assets/social
git mv src/assets/projects/CluckSysLogo.png src/assets/projects/cluck-sys-logo.png
git mv src/assets/projects/CluckSysName.png src/assets/projects/cluck-sys-name.png
git mv src/assets/projects/EncryptMasterLogo.png src/assets/projects/encrypt-master-logo.png
git mv src/assets/projects/EncryptMasterName.png src/assets/projects/encrypt-master-name.png
git mv src/assets/projects/logoGhostNumber.png src/assets/projects/ghost-number-logo.png
git mv src/assets/projects/logoNameGhostNumber.png src/assets/projects/ghost-number-name.png
git commit -m "refactor: muevo las imágenes a src/assets y las renombro" -m "Importándolas desde src, Vite les pone nombre con hash, respeta la ruta base de GitHub Pages y mete en línea las pequeñas. De paso pasé los nombres de los proyectos a kebab-case, porque mezclaban mayúsculas y orden. Con git mv se conserva el historial."
```

```bash
git add src/content
git commit -m "refactor: saco el contenido a archivos tipados en src/content" -m "Los roles del typewriter, las redes, las tecnologías y los proyectos ya no están dentro del HTML ni de la lógica. Así, para agregar un proyecto solo tengo que sumar un objeto a una lista."
```

```bash
git add src/components/sections/AboutSection.tsx src/components/ui/Typewriter.tsx
git commit -m "feat: migro Acerca de mí con el typewriter" -m "El primer rol es el valor inicial, así que se lee aunque la animación no corra, y se apaga si el usuario pidió menos movimiento. Escribí el efecto de nuevo con un bucle más simple que el anterior."
```

```bash
git add src/components/sections/SkillsSection.tsx src/components/skills
git commit -m "feat: migro Habilidades con un solo modal dialog" -m "Cambié los nueve modales copiados por uno solo que lee los datos de src/content. Uso la etiqueta dialog, que ya se encarga del foco y de cerrar con Escape."
```

```bash
git add src/components/sections/ProjectsSection.tsx src/components/projects
git commit -m "feat: migro la sección Proyectos" -m "Las tarjetas salen de src/content y el color de cada una va por el atributo data-accent. Dejé el estado vacío de Muestras de código mientras no tenga qué mostrar ahí."
```

```bash
git add src/components/sections/ContactSection.tsx src/content/social.ts
git commit -m "feat: migro Hablemos con el botón para escribirme por LinkedIn" -m "Mantuve el mensaje de construir soluciones juntos y la única acción es un botón rojo que abre mi perfil de LinkedIn en otra pestaña. No hay formulario: sin servidor propio no tendría a dónde enviar nada, y LinkedIn no deja mandarme mensajes desde una página web."
```

```bash
git add src/App.tsx
git commit -m "feat: armo la página con las cuatro secciones" -m "Junté las secciones en App en el mismo orden que el menú. Con esto el landing en React ya equivale al de JavaScript vanilla."
```

**Verificación:** recorrer el landing en escritorio y móvil: scrollspy, modal (foco y Escape), botón de LinkedIn (abre mi perfil en pestaña nueva), typewriter, sin errores en consola ni scroll horizontal. Comparar contra la versión vanilla.

---

## Fase 5 · Paridad, limpieza y documentación

**Objetivo:** quitar lo que sobra, medir y dejar los docs al día.

**Trabajo:**
- Borrar el JavaScript vanilla (`src/main.js` y `src/scripts/`) y las banderas de `public/flags/`, que ninguna sección usa.
- Medir peticiones y peso de la página en modo incógnito; correr Lighthouse. Resolver el punto abierto de la meta de requests.
- Actualizar `docs/` y el README al estado final (estructura real de carpetas, comandos).

### Commits

```bash
git rm -r src/main.js src/scripts
git add .oxlintrc.json
git commit -m "chore: quito el JavaScript vanilla que ya migré" -m "Todo el comportamiento ya vive en componentes y hooks de React, así que borré el main.js y los módulos viejos, y también la excepción que el linter tenía para ellos. Antes de borrar comparé las dos versiones lado a lado."
```

```bash
git rm -r public/flags
git commit -m "chore: quito las banderas que no usaba" -m "Las banderas de Colombia y Estados Unidos eran de una idea de idiomas que no está en el landing. Si algún día lo hago, las vuelvo a traer."
```

Este commit es **condicional**: solo se hace si la medición de requests lo pide. Si no, se salta.

```bash
git add src public
git commit -m "perf: ajusto imágenes y carga para acercarme a la meta de requests" -m "Medí la página en incógnito y cambié lo que más pesaba: pasé imágenes a WebP o SVG, ajusté sus tamaños y dejé para el scroll lo que no se ve de entrada."
```

```bash
git add docs README.md
git commit -m "docs: actualizo los docs y el README al estado final" -m "Cambié la estructura de carpetas y los comandos para que reflejen React y TypeScript. Marqué como hechas las fases de este plan que ya terminé."
```

**Verificación:** `npm run lint && npm run typecheck && npm run build` sin errores; en la pestaña Network (con la caché desactivada) todas las peticiones son del propio origen; `git status` limpio.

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

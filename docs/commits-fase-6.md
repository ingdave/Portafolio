# Commits de las Fases 6 y 7

Las animaciones con GSAP (Fase 6), el cambio de npm a pnpm y el rediseño del sitio (Fase 7). Ninguna de las tres está commiteada y tocan los mismos archivos (`package.json`, `App.tsx`, `globals.css`, los docs…), así que van en **una sola serie de 10 commits**, ordenada para que el proyecto compile después de cada uno: primero lo que se agrega sin que nadie lo use (dependencias, utilidades, hooks, fuente, íconos y componentes nuevos) y recién en el commit 9 se cambia el sitio. El contexto, las decisiones y las mediciones están en [migration-plan.md](migration-plan.md#fase-6--animaciones-con-gsap) (Fase 6) y [migration-plan.md](migration-plan.md#fase-7--rediseño-del-sitio) (Fase 7).

**Cómo usarlo:** copia los bloques **en orden**, uno por uno. Cada bloque tiene sus `git rm` / `git add` y su `git commit`, y todos dejan el proyecto compilando. Después del último, `git status` debe quedar limpio.

## Antes de empezar

1. **Rama:** `git branch --show-current` debe decir `refactor/react`, con la Fase 5 ya commiteada (`docs: actualizo los docs y el README al estado final` como último commit).
2. **pnpm instalado:** `pnpm --version` debe mostrar 12.26.0 (o una 12.x). Si no lo tienes, mira [pnpm.io/installation](https://pnpm.io/installation). No uses `corepack enable`: el Corepack que trae Node 22.20 (0.34) no sabe ejecutar pnpm 12 y falla con `MODULE_NOT_FOUND`.
3. **Estado esperado** de `git status --short`:
   - Borrados (` D`): `package-lock.json`, las tarjetas y los íconos anteriores (`ProjectCard`, `SkillCard`, `ContactSection`, `ui/icons`) y las fuentes Poppins, Righteous y Genos con sus licencias.
   - Modificados: `package.json`, `index.html`, `vite.config.ts`, `src/App.tsx`, `globals.css`, el contenido y las secciones, los 9 íconos de tecnologías y los docs.
   - Sin versionar: `pnpm-lock.yaml`, `src/lib/`, los hooks y componentes nuevos, la fuente Inter Tight, `src/content/about.ts` y `docs/commits-fase-6.md`.
4. **Comprueba:** `pnpm lint`, `pnpm typecheck` y `pnpm build` pasan sin errores.

**Sobre los borrados:** los hice con `rm` normal y no con `git rm`, para no dejar nada en el área de preparación sin que lo pidas. El `git rm` de cada bloque funciona igual aunque el archivo ya no esté en disco.

## Los 10 commits

### 1 de 10 · Las dependencias y pnpm

```bash
git rm package-lock.json
git add package.json pnpm-lock.yaml
git commit -m "build: instalo GSAP y Lenis y paso el gestor de paquetes a pnpm" -m "Agrego GSAP, que se publica con una licencia sin costo e incluye ScrollTrigger y SplitText, el hook oficial para usarlo con React y Lenis para el scroll suave. Lo medí contra el presupuesto de carga. De paso paso de npm a pnpm: convertí el package-lock.json con pnpm import, así que las versiones son las mismas, fijé la versión en packageManager y bloqueé npm en el proyecto con devEngines. Van juntos porque tocan los mismos dos archivos."
```

### 2 de 10 · Las utilidades de movimiento

```bash
git add src/lib/gsap.ts src/lib/media.ts src/lib/intro.ts src/lib/magneticLetters.ts
git add src/lib/magneticButtons.ts
git commit -m "feat: agrego las utilidades de movimiento" -m "Registro los plugins de GSAP en un solo lugar y el resto del código importa desde ahí, nunca de gsap directamente. Agrego también las condiciones de dispositivo (movimiento permitido, puntero preciso, pantalla ancha), la lógica de la primera visita y las dos interacciones magnéticas, que no dependen de React."
```

### 3 de 10 · Un hook por cada efecto

```bash
git add src/hooks/useHeroTitle.ts src/hooks/useMagneticButtons.ts src/hooks/useMotionReady.ts src/hooks/useParallax.ts
git add src/hooks/useProjectFollower.ts src/hooks/useReveal.ts src/hooks/useSkillPanels.ts src/hooks/useSmoothScroll.ts
git commit -m "feat: agrego un hook por cada efecto de movimiento" -m "Cada efecto vive en su propio hook y dentro de gsap.matchMedia: el título del hero partido en letras, la aparición al hacer scroll, los botones magnéticos, el parallax, los paneles de habilidades, la vista previa de proyectos y el scroll suave con Lenis. Con movimiento reducido no se crea ninguno, y los que no hacen falta para el primer pintado esperan un fotograma. Todavía nadie los llama: los enganchó el rediseño."
```

### 4 de 10 · La fuente Inter Tight

```bash
git add src/assets/fonts/inter-tight-latin-400-normal.woff2 src/assets/fonts/inter-tight-latin-500-normal.woff2 src/assets/fonts/licenses/inter-tight-OFL.txt
git commit -m "feat: agrego la fuente Inter Tight autoalojada" -m "Es el relevo libre de Artific, la fuente del diseño que sigo, que es de pago. Guardo los pesos 400 y 500 del subconjunto latino (44 KB en total) con su licencia OFL. Todavía no se usa: el rediseño la declara y suelta las anteriores."
```

### 5 de 10 · Los íconos más pequeños

```bash
git add src/assets/technologies/bootstrap.webp src/assets/technologies/css3.webp src/assets/technologies/github.webp src/assets/technologies/html5.webp
git add src/assets/technologies/js.webp src/assets/technologies/laravel.webp src/assets/technologies/php.webp src/assets/technologies/python.webp
git add src/assets/technologies/vscode.webp
git commit -m "perf: achico los íconos de tecnologías a 160 px" -m "Ninguno se muestra a más de 144 px, así que los paso de 256 a 160 px y pasan de 73 a 38 KB en total."
```

### 6 de 10 · La pantalla de carga y el cursor

```bash
git add src/components/layout/IntroLoader.tsx src/components/ui/CursorDot.tsx
git commit -m "feat: agrego la pantalla de carga y el punto del cursor" -m "La pantalla de carga es una pila de tarjetas (los logos y mi foto) que cae y deja subir un telón. Solo corre en la primera visita de cada sesión y nunca con movimiento reducido. La foto entra quieta y a su tamaño final para que el navegador la cuente como LCP desde su primer pintado. El punto del cursor sigue al ratón con retraso, se vuelve un anillo sobre los enlaces y no existe en táctil. Todavía no se muestran: los monta el rediseño."
```

### 7 de 10 · El menú y el pie de página

```bash
git add src/components/layout/MorphMenu.tsx src/components/layout/SiteFooter.tsx
git commit -m "feat: agrego el menú desplegable y el pie de página" -m "El menú es una píldora fija que se ensancha al abrirse: se cierra con Escape devolviendo el foco y, cerrado, su lista es inerte. El pie reúne la invitación a escribir por LinkedIn, tres columnas de enlaces y mi nombre a todo el ancho, sin formulario ni correo. Todavía no se muestran."
```

### 8 de 10 · La fila de proyecto y el panel de habilidades

```bash
git add src/components/projects/ProjectRow.tsx src/components/skills/SkillPanel.tsx
git commit -m "feat: agrego la fila de proyecto y el panel de habilidades" -m "La fila lleva el número en contorno, el nombre y un enlace que abre el proyecto en otra pestaña, y lo avisa a los lectores de pantalla. El panel agrupa las tecnologías de una categoría y cada una abre el modal. Todavía no se muestran."
```

### 9 de 10 · El rediseño

```bash
git rm src/components/projects/ProjectCard.tsx src/components/sections/ContactSection.tsx src/components/skills/SkillCard.tsx src/components/ui/icons.tsx
git rm src/assets/fonts/genos-latin-400-normal.woff2 src/assets/fonts/poppins-latin-400-normal.woff2 src/assets/fonts/poppins-latin-700-normal.woff2 src/assets/fonts/righteous-latin-400-normal.woff2
git rm src/assets/fonts/licenses/genos-OFL.txt src/assets/fonts/licenses/poppins-OFL.txt src/assets/fonts/licenses/righteous-OFL.txt
git add index.html vite.config.ts src/App.tsx src/styles/globals.css
git add src/content/about.ts src/content/projects.ts src/content/skills.ts src/content/social.ts
git add src/components/layout/SiteHeader.tsx src/components/sections/AboutSection.tsx src/components/sections/ProjectsSection.tsx src/components/sections/SkillsSection.tsx
git add src/components/skills/TechModal.tsx src/hooks/useScrollSpy.ts
git commit -m "feat: rediseño el sitio en monocromo con Inter Tight y nuevos efectos" -m "Paso el sitio a la estructura y los efectos del diseño que sigo, con mi contenido: el hero con el titular a pantalla completa, la presentación con mi retrato, las habilidades en paneles que se ensanchan, los proyectos en filas con vista previa y un pie con mi nombre enorme. La paleta queda en seis grises, sin ningún color de marca, y la tipografía en Inter Tight. Todo respeta prefers-reduced-motion." -m "Quito las tarjetas, los íconos y las fuentes anteriores. Dejo de meter las imágenes pequeñas en el JavaScript y ya no precargo la foto, porque no mejoraba el LCP. El resumen de about.ts es provisional y lo cambio por el mío."
```

### 10 de 10 · Documentación

```bash
git add README.md docs/README.md docs/commits-fase-0.md docs/commits-fase-1.md
git add docs/commits-fase-2.md docs/commits-fase-3.md docs/commits-fase-4.md docs/commits-fase-5.md
git add docs/commits-fase-6.md docs/conventions.md docs/design-patterns.md docs/design-system.md
git add docs/landing.md docs/migration-plan.md docs/security.md
git commit -m "docs: documento el rediseño y paso los comandos a pnpm" -m "Dejo hechas la Fase 6 (GSAP) y la Fase 7 (rediseño) con sus decisiones y mediciones, y anoto que el LCP móvil ya no cumple de forma estable el presupuesto y por qué. Reescribo el sistema de diseño (paleta monocroma, Inter Tight y el catálogo de movimientos), la estructura del landing y las convenciones, endurezco la CSP en security.md y paso los comandos de npm a pnpm en todos los docs. También quito del plan las Fases 7 y 8 que había (despliegue en GitHub Pages y revisión final)."
```

**Comprobación:** `git status` limpio y `git log --oneline -11` con los 10 commits nuevos encima de `docs: actualizo los docs y el README al estado final`.

## Después

```bash
git push
```

## Qué verifiqué

- **Cada commit compila.** Simulé la serie con un índice temporal (sin tocar el tuyo) y comprobé cada uno de los 10 estados en una copia limpia del árbol: `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck` y `pnpm build`, sin errores en ninguno. Tras el décimo, el árbol coincide con tu disco y no queda nada sin versionar.
- **Los mensajes:** los 10 asuntos miden 72 caracteres o menos y ningún mensaje lleva comillas dobles, `$`, `!`, acentos graves ni emojis (lo comprobé con un script), así que se pegan tal cual en Git Bash o PowerShell. Ninguno lleva marcas de agua.
- **En Chrome real**, sobre el build de producción, el de desarrollo (con `StrictMode`, que monta los efectos dos veces) y emulando móvil, con scripts por el protocolo de depuración:
  - **Hero:** el `<h1>` se divide en 32 letras y su `aria-label` conserva el título completo; no quedan letras duplicadas en desarrollo. Con ratón, las letras cercanas al cursor se estiran y se inclinan, y vuelven a su sitio.
  - **Botones magnéticos:** se desplazan 18 px como máximo hacia el cursor y vuelven con rebote.
  - **Menú:** abre y cierra, Escape lo cierra y devuelve el foco, cerrado es inerte, y un enlace baja hasta su sección con Lenis y queda marcado como actual.
  - **Proyectos:** la vista previa desliza entre filas, aparece y se esconde al salir; el logo en línea solo se oculta con ratón y pantalla ancha.
  - **Habilidades:** los paneles se ensanchan con el cursor y con el foco del teclado; el modal abre y cierra con Escape.
  - **Pantalla de carga:** corre una sola vez por sesión y libera el scroll al terminar.
  - **Movimiento reducido** desde el inicio: sin pantalla de carga, sin letras partidas, sin Lenis y sin cursor, con todo visible. Cambiando la preferencia con la página abierta, los efectos se crean y se deshacen sin errores.
  - **Móvil:** sin scroll horizontal a 320, 375, 412 y 768 px. Solo se contacta el propio origen y no hay errores en consola.
- **CSP:** con la política de [security.md](security.md#content-security-policy) puesta como `<meta>` (ahora con `img-src 'self'`, sin `data:`), el recorrido completo no produce ninguna violación. Lo medí con el evento `securitypolicyviolation` y con un control positivo: un `style` escrito como atributo sí dispara la violación.
- **El paso a pnpm:**
  - **Mismas versiones.** Comparé el `package-lock.json` anterior con el `pnpm-lock.yaml`: los 132 paquetes del nuevo estaban en la misma versión (antes de sumar GSAP y Lenis). npm listaba 6 más (`@emnapi/core`, `@emnapi/runtime`, `@emnapi/wasi-threads`, `@napi-rs/wasm-runtime`, `@tybys/wasm-util` y `tslib`): son dependencias empaquetadas dentro de `@tailwindcss/oxide-wasm32-wasi`, un paquete opcional solo para procesadores `wasm32`, que no se instala en tu máquina. pnpm no las lista aparte.
  - **npm bloqueado.** Con `devEngines`, `npm install` y `npm run` fallan con `EBADDEVENGINES`, y pnpm funciona sin avisos (lo comprobé otra vez en la copia del último commit).
  - **Almacén.** El almacén de pnpm queda fuera del proyecto (`AppData\Local\pnpm\store`, en el mismo disco): no aparece ninguna carpeta `.pnpm-store` que ignorar.
- **Medición** (`pnpm preview`, perfil limpio, caché desactivada; Lighthouse en móvil con red y CPU limitadas y en escritorio):

  | | Fase 5 | Con GSAP (Fase 6) | Rediseño (Fase 7) |
  |---|---|---|---|
  | JavaScript (comprimido) | 74 KB | 122 KB | 130 KB |
  | Peso de la página | 246 KB | 292 KB | **267 KB** |
  | Peticiones | 21 | 21 | 19 |
  | Lighthouse móvil, rendimiento | 99 | 98 | 96–98 |
  | LCP móvil | 2,1 s | 2,3 s | **2,3–2,8 s** |
  | CLS móvil | 0 | 0 | 0 |
  | Lighthouse escritorio, rendimiento | 100 | 100 | 100 (LCP 0,4 s) |
  | Accesibilidad / Buenas prácticas | 100 / 100 | 100 / 100 | 100 / 100 |
  | SEO | 92 | 92 | 92 (el falso positivo del `robots.txt`) |

  **El LCP móvil ya no cumple de forma estable el presupuesto de 2,5 s** (el peso sí cumple). Qué lo causa, qué probé y qué no funcionó está en la [Fase 7](migration-plan.md#fase-7--rediseño-del-sitio).

## Qué mirar tú

- Con tu servidor anterior parado, `pnpm dev` y recarga: tu `node_modules` ahora lo arma pnpm (con enlaces a un almacén común, no copias); si algún editor se queja de un paquete que no encuentra, reinicia su servidor de TypeScript.
- **Pantalla de carga:** solo sale en la primera visita de cada sesión. Para verla otra vez, abre una pestaña nueva o borra `portfolio-intro-played` en DevTools → Application → Session storage.
- Mueve el cursor sobre el titular (las letras se estiran), sobre los botones («Hablemos», «Ver currículum») y sobre las filas de proyecto (la vista previa sigue al cursor); pasa por los paneles de Habilidades y abre un modal. Abre el menú «menú +» y navega por las secciones.
- **Movimiento reducido:** en Windows, Configuración → Accesibilidad → Efectos visuales → «Efectos de animación» desactivado. La página debe verse completa y sin movimiento, sin pantalla de carga. En las herramientas de Chrome también sirve emularlo desde la pestaña Renderizado.
- **El texto de `src/content/about.ts` es mío y provisional:** cámbialo por el tuyo (titular, saludo y resumen).
- Si algún efecto te parece muy lento o muy fuerte, sus números están al principio de cada hook de `src/hooks/` y de `src/lib/magneticLetters.ts` y `src/lib/magneticButtons.ts`.

## Las Fases 7 y 8 de antes ya no están en el plan

A tu pedido, el último commit también quita del plan las Fases 7 (despliegue en GitHub Pages) y 8 (revisión final) que había: el listado de estado, sus dos secciones y las referencias que apuntaban a ellas. **El número 7 lo ocupa ahora el rediseño.** La política CSP de [security.md](security.md#content-security-policy) y su checklist se quedan como referencia, sin atarlas a una fase. Lo que decían las secciones borradas sigue en el historial: `git show 381ac09:docs/migration-plan.md`.

## npm ya no está en el proyecto

Pediste quitarlo del todo. Lo que hice: borré el `package-lock.json`, pasé a pnpm todos los comandos de los docs (también los de las fases viejas) y `devEngines` hace que `npm install` falle a propósito, así que nadie vuelve a crear un bloqueo de npm por costumbre. Lo que dejé, porque es historia y cambiarlo falsearía el registro: el nombre `package-lock.json` en los commits de las Fases 0, 1 y 5 (era un archivo real en ese momento), el texto de un commit que ya hiciste (`build: instalo React, TypeScript y oxlint`, que cuenta que se corrigieron avisos con la auditoría de npm) y [docs/archive/](archive/architecture-fullstack.md), el plan descartado. Y npm sigue instalado en tu máquina, porque viene con Node: no se puede quitar sin quitar Node; el proyecto simplemente ya no lo usa.

## Decisiones pendientes

- **La fuente Artific:** el sitio que seguí usa Artific, que es de pago. Mientras tanto uso Inter Tight. Si compras la licencia web (pesos Regular y Medium), pásame los `.woff2` o cámbialos tú siguiendo [design-system.md](design-system.md#relevo-de-artific).
- **LCP móvil:** hoy oscila entre 2,3 y 2,8 s en laboratorio (presupuesto: 2,5 s). Lo único que lo baja de forma estable es prerenderizar la página en el build. ¿Lo hago como fase aparte o aceptamos el rango? Detalle en la [Fase 7](migration-plan.md#fase-7--rediseño-del-sitio).
- **ScrollSmoother:** sigue sin hacer falta: el scroll suave lo da Lenis, que no reemplaza el scroll nativo.

## Si algo sale mal

- **Deshacer los commits de esta serie** (antes del push): `git reset --mixed 381ac09`, que es `docs: actualizo los docs y el README al estado final`. Los archivos quedan como están ahora.
- **Corregir el mensaje del último commit** (antes del push): `git commit --amend`.
- **Quitar los efectos de movimiento sin tocar el diseño:** en `src/App.tsx` borra las tres llamadas de arriba (`useSmoothScroll`, `useReveal` y `useMagneticButtons`) y, en cada sección, la de su propio hook. La página queda igual de maquetada pero estática.

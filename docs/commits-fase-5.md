# Commits de la Fase 5

Limpieza, medición y optimización: borrar el JavaScript vanilla, las banderas y las imágenes que nadie usa; pasar las imágenes a WebP; arreglar la proporción de los íconos de las tarjetas; y precargar las fuentes y la foto del hero. Con eso, el peso de la página baja de 985 a 246 KB. El contexto y las mediciones están en [migration-plan.md](migration-plan.md#fase-5--paridad-limpieza-y-documentación).

**Cómo usarlo:** copia los bloques **en orden**, uno por uno. Cada bloque tiene su `git rm` o `git add` y su `git commit`, y los seis primeros dejan el proyecto compilando. El séptimo es documentación. Después del séptimo, `git status` debe quedar limpio.

## Antes de empezar

1. **Rama:** `git branch --show-current` debe decir `refactor/react`, con la Fase 4 ya commiteada (`docs: actualizo el plan con lo que hice en la Fase 4` como último commit).
2. **Estado esperado** de `git status --short`:
   - Borrados (` D`): `src/main.js`, `src/scripts/`, `public/flags/` y las imágenes PNG de `src/assets/` (más `src/assets/social/bitmap.webp`).
   - Modificados: `.gitignore`, `.oxlintrc.json`, `README.md`, `vite.config.ts`, `src/components/sections/AboutSection.tsx`, `src/content/{projects,skills,social}.ts`, `src/styles/globals.css` y varios docs.
   - Sin versionar: los `.webp` nuevos de `src/assets/` (13 archivos) y `docs/commits-fase-5.md`.
   - **Además verás cambios de la Fase 6** (`package.json`, `package-lock.json`, `src/App.tsx`, `src/lib/` y `src/hooks/useSectionAnimations.ts`): los dejé en el árbol para que puedas probar las animaciones, pero **ningún commit de esta fase los recoge**, a propósito. Son de la Fase 6.
3. **Comprueba:** `npm run lint`, `npm run typecheck` y `npm run build` pasan sin errores. (Con GSAP en el árbol, el build pesa unos 46 KB más que las cifras de esta fase, que se midieron antes de sumarlo.)

**Sobre los borrados:** los hice con `rm` normal y no con `git rm`, para no dejar nada en el área de preparación sin que lo pidas. Los comandos de abajo usan `git rm`, que funciona igual aunque el archivo ya no esté en disco.

## Los 7 commits

### 1 de 7 · El JavaScript vanilla

```bash
git rm -r src/main.js src/scripts
git add .oxlintrc.json .gitignore
git commit -m "chore: quito el JavaScript vanilla que ya migré" -m "Todo el comportamiento ya vive en componentes y hooks de React, así que borré el main.js y los módulos viejos, y también la excepción que el linter tenía para ellos. Antes de borrar comparé las dos versiones lado a lado. De paso saqué del .gitignore la entrada de un archivo que ya no existe."
```

### 2 de 7 · Las banderas

```bash
git rm -r public/flags
git commit -m "chore: quito las banderas que no usaba" -m "Las banderas de Colombia y Estados Unidos eran de una idea de idiomas que no está en el landing. Si algún día lo hago, las vuelvo a traer."
```

### 3 de 7 · Las imágenes sin usar

```bash
git rm src/assets/social/github.png src/assets/social/linkedin.png src/assets/projects/cluck-sys-name.png src/assets/projects/encrypt-master-name.png src/assets/projects/ghost-number-name.png src/assets/technologies/aws.png src/assets/technologies/git.png src/assets/technologies/java.png src/assets/technologies/python.png src/assets/technologies/react.png src/assets/technologies/spring.png
git commit -m "chore: quito las imágenes que ninguna sección usa" -m "Eran once archivos que traje de la versión anterior y que el landing no muestra: dos de redes, tres nombres de proyecto y seis íconos de tecnologías. Vite solo empaqueta lo que se importa, así que no pesaban en el build, pero ensuciaban el repositorio. Si sumo una tecnología nueva, traigo su ícono."
```

### 4 de 7 · Las imágenes en WebP

```bash
git add -A src/assets src/content
git commit -m "perf: paso las imágenes a WebP al tamaño con que se muestran" -m "Las 13 imágenes pesaban unos 877 KB: el logo de CluckSys medía 900 píxeles para mostrarse en una tarjeta de 240 y un ícono de 64 píxeles pesaba 165 KB. Las pasé a WebP con transparencia, al tamaño con que se ven y con margen para pantallas densas, y ahora suman unos 121 KB. El peso de la página bajó de 985 a 246 KB y el LCP en móvil, de 3,2 a 2 segundos. De paso nombré cada ícono por su tecnología."
```

### 5 de 7 · La proporción de los íconos

```bash
git add src/styles/globals.css
git commit -m "fix: corrijo la proporción de los íconos de las tarjetas" -m "Los íconos de HTML, CSS y JavaScript de cada tarjeta de proyecto son cuadrados, pero se mostraban a 25 por 22 píxeles porque el contenedor les recortaba el alto. Ahora el ícono se ajusta al espacio sin deformarse, y Lighthouse dejó de marcar la proporción."
```

### 6 de 7 · La precarga

```bash
git add vite.config.ts src/components/sections/AboutSection.tsx
git commit -m "perf: precargo las fuentes y la foto del hero" -m "El CSS pide las fuentes y React pone la foto cuando ya corrió el JavaScript, así que el navegador las descubría tarde y en móvil el título se reacomodaba al llegar Righteous. Un plugin pequeño de Vite agrega esos preload al HTML del build, y la foto pide prioridad alta. En móvil el CLS pasó de 0,11 a 0."
```

### 7 de 7 · Documentación

```bash
git add docs README.md
git commit -m "docs: actualizo los docs y el README al estado final" -m "Cambié la estructura de carpetas y la tabla del stack para que reflejen React y TypeScript, sin los módulos de JavaScript vanilla. Anoté las mediciones de esta fase, la regla para preparar imágenes y que la meta de menos de diez archivos no se cumple, con una propuesta para cambiarla. Marqué la Fase 5 como hecha."
```

**Comprobación:** `git log --oneline -8` con los 7 commits nuevos encima de `docs: actualizo el plan con lo que hice en la Fase 4`, y `git status` sin nada de esta fase pendiente: solo deben quedar los cambios de la Fase 6 (`package.json`, `package-lock.json`, `src/App.tsx`, `src/lib/` y `src/hooks/useSectionAnimations.ts`).

## Después

```bash
git push
```

## Qué verifiqué

- `npm run lint`, `npm run typecheck` y `npm run build`, sin errores. Probé también **cada estado intermedio** (después de cada uno de los seis primeros commits) en una copia limpia: los seis compilan y pasan lint y tipos.
- **Medición** con `npm run preview`, un perfil limpio de Chrome y la caché desactivada. El peso de la página bajó de 985 a 246 KB y las peticiones se quedan en 21 (8 base y 13 imágenes). Hay 4 fuentes y 0 peticiones a otros orígenes.
- **Lighthouse** (móvil con la configuración por defecto; escritorio aparte):

  | | Antes | Después |
  |---|---|---|
  | Rendimiento, móvil | 89 | 99 |
  | Rendimiento, escritorio | 99 | 100 |
  | LCP, móvil | 3,2 s | 2,0–2,1 s |
  | CLS, móvil | 0,112 | 0 |
  | Buenas prácticas | 96 | 100 |
  | Accesibilidad | 100 | 100 |
  | SEO | 92 | 92 |

- **Qué mueve cada cifra:** medí también el mismo build sin el plugin de precarga. Las **imágenes** bajan el peso y el LCP (de 3,2 a 2,0 s), y la **precarga** quita el CLS sin mover el LCP. El SEO se queda en 92 por un falso positivo: `vite preview` responde con el `index.html` a `/robots.txt` y Lighthouse lo lee como un archivo inválido. Se confirma en la Fase 7 con la URL pública.
- **En Chrome real**, sobre el build de producción, repetí el recorrido de la Fase 4: estructura, enlaces externos, imágenes con `alt` y medidas y ninguna rota, modal con ratón y teclado en las 9 tecnologías, typewriter (y quieto con `prefers-reduced-motion`), scrollspy y móvil sin scroll horizontal. Todo igual, con 0 errores en consola.
- **A ojo:** comparé las tarjetas, las habilidades, el modal y el hero. Las imágenes en WebP se ven igual de nítidas, y los íconos de las tarjetas ahora tienen su proporción.

## Qué mirar tú

- `npm run dev` y recorre la página como siempre. Deberías notar lo mismo de antes, con los íconos de las tarjetas de proyecto un poco más chicos (22 px en vez de 25, para no deformarse).
- `npm run build && npm run preview` y mira en la pestaña Network (con la caché desactivada) los `preload` de las fuentes y de la foto: salen primero.

## Una decisión pendiente

La meta de **menos de 10 archivos por carga** no se cumple (son 21). Mi propuesta es medir **peso y LCP** en su lugar (menos de 300 KB y LCP por debajo de 2,5 s en móvil), que ya se cumplen. Los motivos están en la [Fase 5](migration-plan.md#fase-5--paridad-limpieza-y-documentación) del plan. Dime si la cambiamos y actualizo la regla 7 de [docs/README.md](README.md).

## Si algo sale mal

- **Deshacer los commits de esta fase** (antes del push): `git reset --mixed 614bc86`, que es `docs: actualizo el plan con lo que hice en la Fase 4`. Los archivos quedan como están ahora.
- **Corregir el mensaje del último commit** (antes del push): `git commit --amend`.
- **Recuperar una imagen original** (los PNG siguen en la historia): `git show 614bc86:src/assets/technologies/html5.png > html5.png`.

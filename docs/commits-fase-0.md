# Commits de la Fase 0

Los 7 commits que dejan el estado actual del proyecto (Vite + JavaScript vanilla, ya con la paleta, las fuentes locales y la sección Hablemos con LinkedIn) en `master` con una historia limpia. El contexto de la fase está en [migration-plan.md](migration-plan.md#fase-0--dejar-ordenado-el-punto-de-partida).

**Cómo usarlo:** copia los bloques **en orden**, uno por uno. Cada bloque tiene su `git add` y su `git commit`. Después del séptimo, `git status` debe quedar limpio.

## Antes de empezar

1. **Terminal:** usa **Git Bash** o PowerShell 7. En PowerShell 5.1 los acentos pueden guardarse mal. Después del primer commit, ejecuta `git log -1` y comprueba que se lee «versión» y no símbolos raros.
2. **Estado:** `git status --short` debe mostrar 34 archivos borrados (`D`), 4 modificados (`M`: `.gitignore`, `README.md`, `package-lock.json`, `package.json`) y 5 sin versionar (`??`: `docs/`, `index.html`, `public/`, `src/`, `vite.config.js`).
3. **Compila:** `npm run build` sin errores.
4. **GitHub Pages:** revisa Settings → Pages del repositorio. Si publica desde la rama `master`, al empujar estos commits el sitio en vivo serviría el `index.html` de Vite (que necesita compilarse) y se vería roto. En ese caso, cambia el origen a **GitHub Actions** antes del push.

## Los 7 commits

### 1 de 7 · Retiro de la versión anterior

```bash
git add -A -- app-v3.js asset html.css html.html index-v3.html style.css style.css.map style.scss public
git commit -m "chore: retiro la versión anterior y muevo los assets a public" -m "Borré el app-v3, los html y los estilos viejos que ya no usaba. Las imágenes pasaron de asset a public y de paso corregí el nombre de la carpeta technologies, que estaba mal escrito."
```

### 2 de 7 · Vite con Tailwind

```bash
git add package.json package-lock.json vite.config.js .gitignore
git commit -m "build: configuro Vite con Tailwind v4" -m "Dejé el proyecto con Vite y el plugin de Tailwind para trabajar con módulos y con tokens de diseño. Actualicé el .gitignore para no subir node_modules ni dist."
```

### 3 de 7 · Fuentes locales

```bash
git add src/assets/fonts
git commit -m "chore: descargo las fuentes y las guardo en el proyecto" -m "Bajé los archivos woff2 de las seis familias que uso, solo con los caracteres latinos que necesito (acentos, eñe y signos de apertura), y guardé la licencia OFL de cada una. Así la página no le pide nada a Google ni a ningún otro proveedor, y los visitantes no le dejan su IP a nadie."
```

### 4 de 7 · El landing

```bash
git add index.html src
git commit -m "feat: armo el landing con menú anclado y la nueva paleta" -m "Cambié las pestañas por un solo landing con cuatro secciones: Acerca de mí, Habilidades, Proyectos y Hablemos. Pasé los colores a tokens en globals.css y separé el JavaScript en módulos. Los iconos de tecnología ahora son botones, así que se pueden usar con el teclado. Declaré las fuentes con @font-face locales en lugar de importarlas de Google. En Hablemos dejé solo un botón para escribirme por LinkedIn."
```

### 5 de 7 · Reglas y sistema de diseño

```bash
git add docs/README.md docs/design-system.md docs/landing.md docs/conventions.md docs/security.md docs/design-patterns.md
git commit -m "docs: agrego las reglas, convenciones y el sistema de diseño" -m "Dejé por escrito la paleta con sus ratios de contraste, la estructura del landing, las convenciones de código, las reglas de seguridad y los patrones que voy a usar."
```

### 6 de 7 · README y archivo del plan de backend

```bash
git add README.md docs/archive
git commit -m "docs: escribo el README y archivo el plan de backend que descarté" -m "Reescribí el README para presentar el proyecto como lo que es, un frontend con React y Vite. El plan anterior, con base de datos y panel de admin, lo guardé en docs/archive por si algún día lo retomo."
```

### 7 de 7 · Plan de migración

```bash
git add docs/migration-plan.md docs/commits-fase-0.md
git commit -m "docs: agrego el plan de migración a React" -m "Armé el plan por fases con los commits de cada una, para pasar el landing de JavaScript vanilla a React de a poco y con el sitio funcionando en cada paso. Los comandos de la primera fase los dejé en un archivo aparte."
```

**Comprobación:** `git status` limpio y `git log --oneline -8` con los 7 commits nuevos encima de `update all`.

## Sincronizar con el remoto y empujar

Haz esto desde `master`.

**1. El remoto debe responder.** Hoy `git fetch origin` falla con «Repository not found». Pruébalo en tu terminal: si pide iniciar sesión, es solo autenticación. Si el repositorio fue renombrado, corrige con `git remote set-url origin <url>`.

```bash
git fetch origin
git log --oneline master..origin/master
```

**2.** Si el segundo comando **no muestra nada**, salta al paso 3. Si muestra `Update README.md` (el README viejo de la época de Bootstrap), intégralo conservando tu README nuevo:

```bash
git pull --no-rebase --no-edit origin master
git checkout --ours README.md
git add README.md
git commit -m "chore: integro el README viejo de GitHub y conservo el nuevo" -m "El remoto tenía un README de la época de Bootstrap que ya había reescrito. Dejé la versión nueva y el commit viejo queda en la historia."
```

(`--ours` es tu versión local. Si el pull no dio conflicto, el `checkout` y el `commit` sobran.)

**3. Empuja y abre la rama de la migración** (antes revisa lo de Pages):

```bash
git push origin master
git switch -c refactor/react
git push -u origin refactor/react
```

## Si algo sale mal

- **Deshacer los commits sin perder ningún archivo** (antes de hacer el push): `git reset --mixed b9cbc82`. Ese es el commit `update all`, el que había antes de empezar.
- **Corregir el mensaje del último commit** (antes del push): `git commit --amend`.
- **Ver lo que hay preparado antes de commitear:** `git status` y `git diff --staged`.

# Commits de la Fase 4

Las cuatro secciones del landing en React, con paridad respecto a la versión vanilla: imágenes importadas desde `src/assets`, contenido tipado en `src/content`, el typewriter, un solo modal con `<dialog>` nativo, las tarjetas de proyecto y el botón de LinkedIn. El contexto de la fase está en [migration-plan.md](migration-plan.md#fase-4--las-cuatro-secciones).

**Cómo usarlo:** copia los bloques **en orden**, uno por uno. Cada bloque tiene su `git add` y su `git commit`, y los siete primeros dejan el proyecto compilando. El octavo es documentación. Después del octavo, `git status` debe quedar limpio.

## Antes de empezar

1. **Rama:** `git branch --show-current` debe decir `refactor/react`, con la Fase 2 ya commiteada (`docs: actualizo el sistema de diseño con las cuatro fuentes` como último commit).
2. **Estado esperado** de `git status --short`:
   - Borrados (` D`): todo lo que había en `public/projects/`, `public/technologies/` y `public/social/` (24 archivos).
   - Modificados: `src/App.tsx`, `src/content/navigation.ts`, `src/styles/globals.css` y varios docs.
   - Sin versionar: `src/assets/projects/`, `src/assets/technologies/`, `src/assets/social/`, `src/components/{projects,sections,skills,ui}/`, `src/content/{projects,roles,skills,social}.ts`, `src/hooks/usePrefersReducedMotion.ts` y `docs/commits-fase-4.md`.
3. **Comprueba:** `npm run lint`, `npm run typecheck` y `npm run build` pasan sin errores.

**Sobre las imágenes:** las moví con un `mv` normal y no con `git mv`, para no dejar nada en el área de preparación sin que tú lo hayas pedido. Da igual: Git no guarda los movimientos, los detecta al comparar el contenido. Con el `git add -A` del primer commit aparecen como renombrados (`git status` los muestra como `R`).

## Los 8 commits

### 1 de 8 · Las imágenes

```bash
git add -A public src/assets/projects src/assets/technologies src/assets/social
git commit -m "refactor: muevo las imágenes a src/assets y las renombro" -m "Importándolas desde src, Vite les pone nombre con hash y respeta la ruta base de GitHub Pages. De paso pasé los nombres de los proyectos a kebab-case, porque mezclaban mayúsculas y el orden de las palabras. En public quedan solo el favicon y las banderas."
```

### 2 de 8 · El contenido

```bash
git add src/content
git commit -m "refactor: saco el contenido a archivos tipados en src/content" -m "Los roles del typewriter, las redes, las tecnologías y los proyectos ya no están dentro del HTML ni de la lógica. Así, para agregar un proyecto solo tengo que sumar un objeto a una lista. También junté los id de las secciones en un solo sitio, para que el menú y las secciones no se puedan desincronizar."
```

### 3 de 8 · Acerca de mí

```bash
git add src/components/sections/AboutSection.tsx src/components/ui src/hooks/usePrefersReducedMotion.ts
git commit -m "feat: migro Acerca de mí con el typewriter" -m "El primer rol es el valor inicial, así que se lee aunque la animación no corra, y se queda quieto si el usuario pidió menos movimiento. Escribí el efecto de nuevo con un bucle más simple que el anterior. Los enlaces que salen del sitio pasan por un solo componente, para que ninguno se quede sin noopener."
```

### 4 de 8 · Habilidades y el modal

```bash
git add src/components/sections/SkillsSection.tsx src/components/skills src/styles/globals.css
git commit -m "feat: migro Habilidades con un solo modal dialog" -m "Cambié los nueve modales copiados por uno solo que lee los datos de src/content. Uso la etiqueta dialog, que ya se encarga del foco, de dejar inerte el resto de la página y de cerrar con Escape. Tuve que devolverle el margin auto, que el reset de Tailwind le quitaba y lo dejaba pegado a la esquina."
```

### 5 de 8 · Proyectos

```bash
git add src/components/sections/ProjectsSection.tsx src/components/projects
git commit -m "feat: migro la sección Proyectos" -m "Las tarjetas salen de src/content y el color de cada una va por el atributo data-accent. Dejé el estado vacío de Muestras de código mientras no tenga qué mostrar ahí. Cada botón Play lleva el nombre del proyecto para los lectores de pantalla, porque los tres decían solo Play."
```

### 6 de 8 · Hablemos

```bash
git add src/components/sections/ContactSection.tsx
git commit -m "feat: migro Hablemos con el botón para escribirme por LinkedIn" -m "Mantuve el mensaje de construir soluciones juntos y la única acción es un botón rojo que abre mi perfil de LinkedIn en otra pestaña. No hay formulario: sin servidor propio no tendría a dónde enviar nada, y LinkedIn no deja mandarme mensajes desde una página web."
```

### 7 de 8 · La página

```bash
git add src/App.tsx
git commit -m "feat: armo la página con las cuatro secciones" -m "Junté las secciones en App en el mismo orden que el menú y quité las de relleno. Con esto el landing en React ya equivale al de JavaScript vanilla."
```

### 8 de 8 · Documentación

```bash
git add docs
git commit -m "docs: actualizo el plan con lo que hice en la Fase 4" -m "Marqué la fase como hecha y anoté cómo quedó cada sección, el modal y los datos que saqué a src/content. También dejé en la Fase 5 lo que vi al mover las imágenes: pesan casi 900 KB y hay once archivos que ninguna sección usa."
```

**Comprobación:** `git status` limpio y `git log --oneline -9` con los 8 commits nuevos encima de `docs: actualizo el sistema de diseño con las cuatro fuentes`.

## Después

```bash
git push
```

## Qué verifiqué

- `npm run lint`, `npm run typecheck` y `npm run build`, sin errores. Probé también **cada estado intermedio** (después de cada uno de los siete primeros commits) en una copia limpia: los siete compilan y pasan lint y tipos.
- En Chrome real con `npm run dev`:
  - **Estructura:** 4 secciones con su `aria-labelledby`, un solo `<h1>` (el nombre), 9 botones de tecnología, 3 tarjetas de proyecto y un solo `<dialog>`.
  - **Enlaces e imágenes:** los 7 enlaces externos tienen `target="_blank"` y `rel="noopener noreferrer"`. Las 22 imágenes tienen `alt` y medidas, ninguna está rota, y 21 son `lazy` (la foto del hero no).
  - **Typewriter:** rota los 5 roles y conserva el prefijo común («Programador »). Con `prefers-reduced-motion` se queda en «Ingeniero de Software» y el scroll deja de ser suave.
  - **Modal:** abre con clic; el foco va al botón de cierre; Tab no sale a la página de detrás; cierra con Escape, con clic en el fondo y con el botón, y en los tres casos el foco vuelve al botón que lo abrió; un clic dentro del panel no lo cierra. Las 9 tecnologías muestran su título y su color de marca.
  - **Menú:** el scrollspy marca la sección correcta en las cuatro.
  - **Responsive:** móvil (375 px) sin scroll horizontal.
  - 4 fuentes cargadas, 0 peticiones a otros orígenes y 0 errores en consola.
- Comparé el landing en React con el vanilla (el de `master`) a 1280 px y a 375 px: misma altura de página y mismo layout en las cuatro secciones. Las diferencias son las fuentes de la Fase 2 y el reparto del ancho entre los íconos de cada tarjeta.

## Lo que cambié respecto al vanilla (a propósito)

- **Modal:** `<dialog>` nativo en vez del overlay casero. Se anima solo al abrir; al cerrar desaparece de inmediato.
- **Botones Play:** el texto visible sigue siendo «Play», pero el nombre accesible es «Play CluckSys», «Play EncryptMaster»…
- **Íconos de las tarjetas de proyecto:** el texto alternativo del primero es «HTML5» (antes «HTML»), porque sale del mismo dato que usa la sección Habilidades.
- **Tarjetas de habilidades:** cada fila reparte el ancho a partes iguales. La última fila incompleta (PHP) ocupa todo el ancho, como antes.

## Qué mirar tú

- `npm run dev`, recorre la página y abre varios modales. Prueba Escape y el clic fuera.
- Mira el typewriter unos segundos: debe escribir y borrar solo la parte que cambia.
- Para comparar con el vanilla lado a lado: `git worktree add ../portfolio-vanilla master`, `npm install` allí y `npm run dev -- --port 5174`.

## Si algo sale mal

- **Deshacer los commits de esta fase sin perder archivos** (antes del push): `git reset --mixed e342ce6`, que es `docs: actualizo el sistema de diseño con las cuatro fuentes`. Los archivos quedan como están ahora.
- **Corregir el mensaje del último commit** (antes del push): `git commit --amend`.

# Commits de la Fase 3

El header con el menú anclado y el scrollspy, ya en React: un hook, la lista de secciones y el componente, montados en `App.tsx` con secciones de relleno. El contexto de la fase está en [migration-plan.md](migration-plan.md#fase-3--header-y-menú-anclado).

**Cómo usarlo:** copia los bloques **en orden**, uno por uno. Cada bloque tiene su `git add` y su `git commit`. Los dos primeros dejan el proyecto compilando; el tercero es documentación. Después del tercero, `git status` debe quedar limpio.

> La Fase 2 (consolidar las fuentes) es opcional y no la hice: el menú sigue usando Lexend. Si la apruebas más adelante, solo toca `globals.css` y las fuentes, no estos archivos.

## Antes de empezar

1. **Rama:** `git branch --show-current` debe decir `refactor/react`, con la Fase 1 ya commiteada (`docs: actualizo el plan con lo que hice en la Fase 1` como último commit).
2. **Estado esperado** de `git status --short`:
   - Modificados: `src/App.tsx` y los docs (`docs/README.md`, `docs/conventions.md`, `docs/migration-plan.md`).
   - Sin versionar: `src/hooks/`, `src/content/`, `src/components/` y `docs/commits-fase-3.md`.
3. **Comprueba:** `npm run lint`, `npm run typecheck` y `npm run build` pasan sin errores.

## Los 3 commits

### 1 de 3 · El hook

```bash
git add src/hooks/useScrollSpy.ts
git commit -m "feat: agrego el hook useScrollSpy" -m "Pasé a un hook el observador que marcaba la sección visible. Sigo usando IntersectionObserver con una franja en el centro de la pantalla, así que la lógica es la misma que ya tenía. Compara los id por valor para que no se reinicie el observador si el arreglo cambia de referencia en cada render."
```

### 2 de 3 · El header

```bash
git add src/content/navigation.ts src/components/layout/SiteHeader.tsx src/App.tsx
git commit -m "feat: construyo el header con el menú anclado" -m "El menú sigue siendo enlaces a anclas, ahora como componente de React, con el mismo marcado y las mismas clases de antes. Marco la sección actual con aria-current y no uso router, porque es una sola página. La lista de secciones vive en un solo archivo para que el menú y las secciones usen los mismos id. En App dejé secciones de relleno hasta la fase de las secciones reales."
```

### 3 de 3 · Documentación

```bash
git add docs
git commit -m "docs: actualizo el plan con lo que hice en la Fase 3" -m "Marqué la fase como hecha, anoté cómo quedó el menú y dejé los comandos de esta fase en un archivo aparte, como en las anteriores."
```

**Comprobación:** `git status` limpio y `git log --oneline -4` con los 3 commits nuevos encima de `docs: actualizo el plan con lo que hice en la Fase 1`.

## Después

```bash
git push
```

(Si todavía no has empujado la rama: `git push -u origin refactor/react`.)

## Qué verifiqué

- `npm run lint`, `npm run typecheck` y `npm run build`, sin errores.
- En Chrome real con `npm run dev`:
  - Al cargar, el ítem activo es «Acerca de mí», y solo hay uno a la vez.
  - Al hacer clic en cada enlace la página baja con scroll suave y se activa la sección correcta. Con «Hablemos» también, aunque esa sección no llega a quedar arriba del todo por ser la última.
  - Al recorrer la página a mano, el ítem cambia al cruzar cada sección por el centro de la pantalla.
  - Con `/#proyectos` en la URL arranca marcando «Proyectos».
  - El header se queda fijo arriba mientras haces scroll.
  - En móvil (375 px) el menú pasa a dos filas, sin scroll horizontal.
  - 0 peticiones a otros orígenes y 0 errores en consola.

## Qué mirar tú

- `npm run dev`, abre el sitio y haz scroll: el menú debe marcar cada sección al pasar por el centro.
- Pulsa cada enlace del menú, y también con el teclado (Tab y Enter): el foco se ve con el contorno blanco de siempre.
- Compara con la versión vanilla si quieres: `git show master:index.html` tiene su marcado.

## Si algo sale mal

- **Deshacer los commits de esta fase sin perder archivos** (antes del push): `git reset --mixed 34cf779`. Ese es `docs: actualizo el plan con lo que hice en la Fase 1`, el último commit de la Fase 1.
- **Corregir el mensaje del último commit** (antes del push): `git commit --amend`.

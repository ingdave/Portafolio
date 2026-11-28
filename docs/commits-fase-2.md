# Commits de la Fase 2

Consolidar las fuentes: de 7 archivos a 4 (de 118 KB a unos 42 KB). Se sueltan Lexend, Gluten y Noto Serif y su texto pasa a las familias que ya hay. El contexto de la fase está en [migration-plan.md](migration-plan.md#fase-2--consolidar-las-fuentes).

**Cómo usarlo:** copia los bloques **en orden**. El primero borra las fuentes y guarda el CSS; el segundo es documentación. Después del segundo, `git status` debe quedar limpio.

## Antes de empezar

1. **Rama:** `git branch --show-current` debe decir `refactor/react`, con la Fase 3 ya commiteada (`docs: actualizo el plan con lo que hice en la Fase 3` como último commit).
2. **Estado esperado** de `git status --short`:
   - Modificados: `src/styles/globals.css` y los docs (`docs/README.md`, `docs/commits-fase-3.md`, `docs/conventions.md`, `docs/design-system.md`, `docs/migration-plan.md`).
   - Sin versionar: `docs/commits-fase-2.md`.
   - Los seis archivos de fuente que se van **siguen en disco** a propósito: el primer commit los borra con `git rm`.
3. **Comprueba:** `npm run lint`, `npm run typecheck` y `npm run build` pasan sin errores.

## Qué decidí (y por qué)

Antes de elegir comparé cada reemplazo con los tamaños reales del sitio.

| Texto | Antes | Ahora | Por qué |
|---|---|---|---|
| Menú | Lexend 700 | Poppins 700 | La misma negrita, un poco más ancha. Cabe igual: en móvil ya pasaba a dos filas |
| Saludo «hola, soy» | Gluten 230 | Genos 400 | Igual de ligera; deja que el nombre en Righteous siga siendo lo que más pesa |
| Título de cada proyecto | Noto Serif 700 | Poppins 700 | Genos se ve demasiado fina a 23 px, y Righteous solo existe en 400, así que `bolder` inventaría una negrita falsa |

El nombre («DAVID TEJADA»), los títulos de sección y de habilidades y el texto base no cambian.

## Los 2 commits

### 1 de 2 · Las fuentes

```bash
git rm src/assets/fonts/lexend-latin-700-normal.woff2 src/assets/fonts/gluten-latin-wght-normal.woff2 src/assets/fonts/noto-serif-latin-700-normal.woff2 src/assets/fonts/licenses/lexend-OFL.txt src/assets/fonts/licenses/gluten-OFL.txt src/assets/fonts/licenses/noto-serif-OFL.txt
git add src/styles/globals.css
git commit -m "perf: dejo solo cuatro fuentes" -m "Quité Lexend, Gluten y Noto Serif, que solo usaba en el menú, en el saludo y en los títulos de las tarjetas. El menú y las tarjetas pasan a Poppins en negrita y el saludo a Genos, así que bajé de siete archivos de fuente a cuatro, de 118 KB a unos 42 KB."
```

### 2 de 2 · Documentación

```bash
git add docs
git commit -m "docs: actualizo el sistema de diseño con las cuatro fuentes" -m "Anoté qué fuente usa cada texto después de consolidar, marqué la Fase 2 como hecha y dejé sus comandos en un archivo aparte, como en las otras fases. También quité de los comandos de la Fase 3 la nota que decía que esta fase seguía pendiente."
```

**Comprobación:** `git status` limpio y `git log --oneline -3` con los 2 commits nuevos encima de `docs: actualizo el plan con lo que hice en la Fase 3`.

## Después

```bash
git push
```

## Qué verifiqué

- `npm run lint`, `npm run typecheck` y `npm run build`, sin errores. El build emite 4 `.woff2` y en el CSS compilado ya no queda ninguna referencia a Lexend, Gluten ni Noto Serif.
- Con los dos commits aplicados sobre una copia limpia de `HEAD` (sin los seis archivos), el proyecto también compila.
- En Chrome real con `npm run dev`, cada texto resuelve la fuente prevista: menú Poppins 700, saludo Genos 400, nombre Righteous 400 y título de tarjeta Poppins 700. Se descargan solo esas 4 fuentes, 0 peticiones a otros orígenes y 0 errores en consola.

## Qué mirar tú

- `npm run dev`: el menú ahora se ve en Poppins. El saludo y los títulos de tarjeta los verás cuando llegue la Fase 4, que monta esas secciones.
- Para comparar con el diseño anterior en pantalla: `git worktree add ../portfolio-vanilla master`, `npm install` allí y `npm run dev -- --port 5174`.

## Si no te convence un reemplazo

Es una línea de CSS en `src/styles/globals.css`, siempre entre las fuentes que quedan:

- **Saludo** (`.fs-cs-4`): para Righteous, sácalo de la regla `.fs-cs-2, .fs-cs-4` y ponle `font-family: var(--font-righteous);`.
- **Título de tarjeta** (`.card-title`): para Righteous, `font-family: var(--font-righteous); font-weight: 400;` (con 400, porque Righteous no tiene negrita).
- **Menú** (`.nav-pills`): para Genos, `font-family: var(--font-genos); font-weight: 400;`, aunque a ese tamaño se ve más delgada de lo que pide el diseño.

## Si algo sale mal

- **Deshacer los commits de esta fase** (antes del push): `git reset --mixed 07a7d5f`, que es `docs: actualizo el plan con lo que hice en la Fase 3`. Como el primer commit borró los archivos de fuente, recupéralos con `git restore src/assets/fonts`.
- **Corregir el mensaje del último commit** (antes del push): `git commit --amend`.

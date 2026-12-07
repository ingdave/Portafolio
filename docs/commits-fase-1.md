# Commits de la Fase 1

Montar React sobre Vite: React 19, TypeScript 7 en modo estricto y oxlint, con una página mínima que comprueba que todo conecta. El contexto de la fase está en [migration-plan.md](migration-plan.md#fase-1--montar-react-sobre-vite).

**Cómo usarlo:** copia los bloques **en orden**, uno por uno. Cada bloque tiene su `git add` y su `git commit`. Los tres primeros dejan el proyecto compilando; el cuarto es documentación. Después del cuarto, `git status` debe quedar limpio.

## Antes de empezar

1. **Rama:** `git branch --show-current` debe decir `refactor/react`. La creé en local a partir de tu `master` con la Fase 0 ya commiteada.
2. **Dependencias:** ya están instaladas (`node_modules`). Si clonas desde cero, usa `pnpm install --frozen-lockfile`.
3. **Estado esperado** de `git status --short`:
   - Modificados: `index.html`, `package.json`, `package-lock.json`, y los docs (`README.md` y varios de `docs/`).
   - Borrado: `vite.config.js`.
   - Sin versionar: `.oxlintrc.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `src/main.tsx`, `src/App.tsx` y `docs/commits-fase-1.md`.
4. **Comprueba:** `pnpm lint`, `pnpm typecheck` y `pnpm build` pasan sin errores.

## Los 4 commits

### 1 de 4 · Dependencias

```bash
git add package.json package-lock.json
git commit -m "build: instalo React, TypeScript y oxlint" -m "Sumé React 19, el plugin de React para Vite, TypeScript y oxlint como linter. Vite y Tailwind ya los tenía, así que no cambio de herramienta de build, solo agrego la capa de interfaz. De paso npm audit fix me resolvió cuatro avisos de seguridad altos en Vite, PostCSS y dos dependencias más."
```

### 2 de 4 · Linter

```bash
git add .oxlintrc.json
git commit -m "chore: configuro oxlint con las reglas de React" -m "Dejé la regla de hooks como error y las de dependencias y exportación de componentes como aviso. Por ahora ignoro el JavaScript vanilla, que borro en una fase posterior."
```

### 3 de 4 · La app de React

```bash
git add -A -- vite.config.js vite.config.ts tsconfig.json tsconfig.app.json tsconfig.node.json index.html src/main.tsx src/App.tsx
git commit -m "feat: arranco la app de React con TypeScript y una página mínima" -m "Pasé la config de Vite a TypeScript con el plugin de React y activé el modo estricto desde el principio, para no tener que arreglar tipos después. El index.html ahora solo monta el root y la página es por ahora un título para comprobar que todo corre. Dejé un noscript porque, al ser React, sin JavaScript el contenido no se ve."
```

### 4 de 4 · Documentación

```bash
git add README.md docs
git commit -m "docs: actualizo el plan con lo que hice en la Fase 1" -m "Cambié ESLint por oxlint, que es lo que trae hoy la plantilla oficial de Vite, y anoté que el build no revisa tipos: eso lo hace typecheck, para que cada commit compile. Dejé los comandos de esta fase en un archivo aparte, como los de la Fase 0, y marqué las dos primeras fases como hechas."
```

**Comprobación:** `git status` limpio y `git log --oneline -5` con los 4 commits nuevos encima de `docs: agrego el plan de migración a React`.

## Después

```bash
git push -u origin refactor/react
```

(Si en la Fase 0 ya empujaste la rama, basta con `git push`.)

## Qué verifiqué

- `pnpm lint`, `pnpm typecheck` y `pnpm build`, sin errores. El linter detecta errores de verdad: probé con un hook condicional y lo marcó.
- El HTML construido no tiene ningún `<script>` en línea, así que la CSP `script-src 'self'` de la Fase 7 sigue siendo viable.
- `pnpm audit`: 0 vulnerabilidades (había 4 altas antes de actualizar).
- En Chrome real con `pnpm dev`: React monta, el fondo es `#032167` con texto blanco, se cargan solo las fuentes que la página usa, **0 peticiones a otros orígenes** y 0 errores en consola.

## Si algo sale mal

- **Deshacer los commits de esta fase sin perder archivos** (antes del push): `git reset --mixed 575180d`. Ese es `docs: agrego el plan de migración a React`, el último commit de la Fase 0.
- **Corregir el mensaje del último commit** (antes del push): `git commit --amend`.
- **Ver la versión vanilla del landing** (el marcado ya no está en `index.html`): `git show master:index.html`.

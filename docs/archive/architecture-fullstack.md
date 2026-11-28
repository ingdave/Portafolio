> **Archivado.** Este plan describía una versión fullstack (base de datos, login y panel de administración). Se descartó: el portafolio es solo frontend, una app de React con Vite. Se conserva únicamente como referencia; no aplica al proyecto actual.

---

# Portfolio v2 — Migración a Next.js Full-Stack

## Contexto

El repo actual (`Portfolio-v.2`) está a medio migrar: es un sitio estático **Vite + JS vanilla + Tailwind v4** (`index.html`, `src/main.js`, `src/styles/globals.css`), sin framework, sin backend, sin base de datos. Tiene una SPA por tabs (Home/Skills/Projects/Contact), 3 proyectos hardcodeados enlazando a sitios externos (CluckSys, EncryptMaster, GhostNumber), un typewriter casero, un botón de descarga de CV, y un formulario de contacto sin handler real.

El objetivo es convertirlo en una **app web profesional real**, no un portafolio estático: con panel de administración autenticado para gestionar los proyectos ("Works") tipo marketplace (CRUD con título, descripción, ícono SVG, imagen, y enlace externo), animaciones GSAP de alto nivel, y una arquitectura backend real con base de datos — manteniendo el sitio ligero (meta explícita: menos de ~10 descargas de archivo por carga de página) dado que es un sitio de bajo tráfico con alcance internacional.

Decisiones ya tomadas (no se reabren sin razón nueva):
- **Next.js full-stack** (App Router + Route Handlers) en vez de Next.js + Express separados — un solo deploy, Sequelize conecta directo desde el server runtime de Next.
- **Tailwind + SCSS híbrido**: Tailwind para utilidades, SCSS para tokens raíz reutilizables y piezas visuales a medida.
- **PostgreSQL en Neon** (serverless) como base de datos.
- **Auth.js / NextAuth v5** con Credentials provider para el admin único.
- **Almacenamiento de archivos**: decisión diferida. Se diseña con un adaptador intercambiable (`lib/storage.ts`), usando **Vercel Blob** como implementación inicial concreta, sin acoplar el esquema de datos a ese proveedor.

## Estructura del proyecto

Next.js App Router (TypeScript, sin carpeta `src/`), con esta organización:

```
/
├── middleware.ts                  # protege /admin/** y /api/admin/**
├── db/
│   ├── config/config.cjs          # Sequelize CLI: DATABASE_URL (pooled) vs DIRECT_DATABASE_URL
│   ├── models/{index.ts, admin-user.model.ts, work.model.ts, contact-message.model.ts}
│   ├── migrations/*.cjs
│   └── seeders/*.cjs              # admin user + 3 proyectos legacy como seed
├── app/
│   ├── globals.css                # @theme de Tailwind v4 — fuente única de tokens de diseño
│   ├── (marketing)/               # route group público: layout con ScrollSmoother
│   │   ├── page.tsx                # Home
│   │   ├── about/page.tsx          # About me
│   │   ├── timeline/page.tsx       # Timeline (nuevo)
│   │   ├── works/{page.tsx, [slug]/page.tsx}  # Works grid + detalle
│   │   └── contact/page.tsx
│   ├── admin/                      # fuera del route group anterior: sin GSAP en el bundle
│   │   ├── login/page.tsx
│   │   ├── page.tsx                 # dashboard tipo tabla ("marketplace")
│   │   └── works/{new/page.tsx, [id]/edit/page.tsx}
│   └── api/
│       ├── auth/[...nextauth]/route.ts
│       ├── works/{route.ts, [slug]/route.ts}      # públicos, solo published
│       ├── contact/route.ts                        # público
│       └── admin/{works/route.ts, works/[id]/route.ts, upload/route.ts}  # protegidos
├── components/
│   ├── works/{FolderCard.tsx, FolderCardInteractive.tsx, WorksGrid.tsx}
│   ├── gsap/{registerGsap.ts, useGsapContext.ts, SmoothScrollProvider.tsx}
│   ├── contact/ContactForm.tsx
│   └── admin/{WorksTable.tsx, WorkForm.tsx}
├── lib/
│   ├── db.ts                       # singleton Sequelize (seguro ante HMR/lambda reuse)
│   ├── auth.config.ts              # Edge-safe (usa middleware.ts) — sin pg/bcrypt
│   ├── auth.ts                     # Node-only, agrega Credentials provider real
│   ├── storage.ts                  # adaptador de upload intercambiable (Vercel Blob por defecto)
│   ├── validations/{work.schema.ts, contact.schema.ts}   # zod, compartido cliente/servidor
│   ├── services/{works.service.ts, contact.service.ts}
│   └── content/{skills.ts, timeline.ts}   # contenido estático, no va en BD
└── styles/
    ├── tokens/_index.scss           # solo lo que no es token de Tailwind: easings, z-index scale
    └── components/*.module.scss     # FolderCard (fold/clip-path), Timeline (conectores)
```

## Modelo de datos (Sequelize)

Tres tablas planas, sin relaciones entre sí (un solo admin, no aporta nada modelar FKs):

- **AdminUser**: `id, email (unique), passwordHash (bcrypt), name, timestamps`. Sembrado una vez vía seeder desde `ADMIN_EMAIL`/`ADMIN_PASSWORD` en `.env`.
- **Work**: `id, slug (unique), title, description, longDescription, iconUrl, imageUrl, externalUrl, techStack (ARRAY), accentColor, position, status (draft|published), publishedAt, timestamps`. `iconUrl`/`imageUrl` son strings planos — esto es lo que hace intercambiable el proveedor de storage sin tocar el esquema.
- **ContactMessage**: `id, name, email, message, status (new|read|archived), ipHash, createdAt`. Se persiste el mensaje en vez de solo enviarlo por email (el formulario actual ni siquiera pide email, así que además de migrar se corrige ese hueco funcional), y el email de notificación se trata como best-effort sobre ese registro, no como reemplazo.

**Conexión a Neon**: usar el connection string **pooled** (`-pooler`, PgBouncer) como `DATABASE_URL` en runtime, y el **directo** como `DIRECT_DATABASE_URL` solo para `sequelize-cli` (migraciones). `dialectOptions.ssl.require = true`. `lib/db.ts` guarda la instancia en `globalThis` para sobrevivir HMR/reinvocaciones serverless, `pool.max` conservador (~5).

## Auth (NextAuth v5, admin único)

- `lib/auth.config.ts` (Edge-safe, sin DB): usado por `middleware.ts` para el chequeo rápido de sesión.
- `lib/auth.ts` (Node): agrega el `CredentialsProvider` cuyo `authorize()` hace `AdminUser.findOne` + `bcrypt.compare`.
- `middleware.ts`: `matcher: ["/admin/:path*", "/api/admin/:path*"]`, redirige a `/admin/login` si no hay sesión.
- Cada handler bajo `/api/admin/**` también valida `await auth()` internamente (defensa en profundidad, no confiar solo en el middleware).
- Sesión por JWT (no "database sessions" — innecesario para un solo usuario), cookie httpOnly + secure, `AUTH_SECRET` en `.env`.
- Todos los secretos (`DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL/PASSWORD`, token de Blob) viven solo en el servidor, nunca con prefijo `NEXT_PUBLIC_`.

## GSAP (ScrollTrigger, ScrollSmoother, SplitText, Flip)

- Todos son plugins gratuitos desde GSAP 3.13 (ya no requieren licencia Club GreenSock) — `npm i gsap`.
- El aislamiento por route group (`(marketing)` vs `admin/`) hace que el JS de GSAP nunca se cargue en el panel admin, sin configuración extra: basta con que ningún componente de `admin/` importe los wrappers de `components/gsap/`.
- `registerGsap.ts` registra los plugins una sola vez (guard contra doble registro en StrictMode). `useGsapContext.ts` envuelve `gsap.context(...)` + `ctx.revert()` en cleanup para que cada componente animado limpie sus propios ScrollTriggers.
- `SmoothScrollProvider` se carga con `next/dynamic(..., { ssr: false })` en el layout de `(marketing)`.
- El "abrir carpeta" de cada `FolderCard` usa `Flip.getState()` antes de togglear estado + `Flip.from()` — es el caso de uso exacto de Flip.
- `SplitText` solo en el hero (H1), cargado de forma diferida — es texto simple, no hay razón para pagar su costo de parseo en todo el sitio.

## Estilos: Tailwind v4 (`@theme`) + SCSS

- **Una sola fuente de tokens**: `app/globals.css` con `@theme { --color-...; --radius-...; --font-... }`. Sin `tailwind.config.ts` — Tailwind v4 es CSS-first y añadir un config JS paralelo solo duplicaría la fuente de verdad.
- SCSS no redefine la paleta; se usa solo para lo que Tailwind no cubre bien:
  - `styles/tokens/_index.scss`: easings de animación, escala de z-index, mixins que envuelven `var(--breakpoint-*)`.
  - `styles/components/*.module.scss`: mecánica visual a medida de **FolderCard** (pliegues, `clip-path`, una custom property `--open-progress` que GSAP/Flip anima directamente) y de **Timeline** (conectores alternados izq/derecha vía mixin `@for`).
- Las clases actuales hardcodeadas por proyecto (`.card-top-cs`, `.card-top-em`, `.card-top-gn`) se generalizan a un `data-accent` controlado por `Work.accentColor` desde la BD — así el sistema visual de cards queda gobernado por el admin, no por código por proyecto.

## Migración del contenido existente

| Actual | Nuevo destino | ¿BD o estático? |
|---|---|---|
| Hero/typewriter/CV | `app/(marketing)/page.tsx` | Estático (`lib/constants.ts`) |
| Tabs de Skills (9 modales) | `app/(marketing)/about/page.tsx` | Estático (`lib/content/skills.ts`) — contenido personal, no justifica CRUD |
| CluckSys/EncryptMaster/GhostNumber | Tabla `Work` | **Seed data** (seeder), reutilizando logos de `public/works/` |
| Formulario de contacto | `app/(marketing)/contact/page.tsx` | BD (`ContactMessage`) — se agrega campo `email` que hoy falta |
| Timeline | `app/(marketing)/timeline/page.tsx` | Estático (`lib/content/timeline.ts`) — nuevo, no existía |
| ~15 íconos PNG de tecnologías + cadena de `@import` de Google Fonts | `public/icons/` (SVG donde sea posible) + `next/font/google` | Cambio de mayor impacto para el presupuesto de "<10 archivos": la cadena actual de `@import` de fuentes cuesta ya varias requests por sí sola |
| `public/flags/{co,us}.svg` | Fuera de alcance | No hay i18n funcional hoy; no se construye ahora para evitar scope creep |

Nota sobre "microservicios" (mencionado en los requisitos de backend): con una sola app Next.js y una sola BD Postgres, microservicios reales solo añadirían despliegues y llamadas de red sin beneficio a esta escala. Se interpreta pragmáticamente como **separación estricta de capas dentro de la misma app**: los Route Handlers solo manejan HTTP (parseo, auth, status codes), toda la lógica vive en `lib/services/*`, y el acceso a datos queda aislado en `db/models`. Si en el futuro una parte del sistema necesita escalar o desplegarse por separado, esta separación ya la deja lista para extraerse.

## Secuencia de implementación

1. Scaffold Next.js (TS, App Router), instalar dependencias, migrar `public/`, eliminar archivos de la era Vite.
2. Fundación de estilos: `@theme` con tokens auditados/reducidos, verificar que un `.module.scss` conviva con Tailwind.
3. Páginas públicas estáticas (Home, About, Timeline, Works con array local, sin BD todavía) — sitio navegable de punta a punta cuanto antes.
4. Pulido GSAP (ScrollSmoother, ScrollTrigger reveals, Flip en FolderCard, SplitText en el hero).
5. Base de datos: provisionar Neon, migraciones de `AdminUser`/`Work`/`ContactMessage`, seeders (admin + 3 proyectos legacy).
6. Auth: `auth.config.ts`/`auth.ts`, `middleware.ts`, página de login — verificar login/logout antes de tocar el CRUD.
7. API de Works (servicio + rutas públicas y protegidas) — reemplazar el array local del paso 3 por datos reales.
8. UI de admin: tabla, formularios crear/editar (react-hook-form + zod), borrar, upload de ícono/imagen vía `lib/storage.ts`.
9. Formulario de contacto con persistencia + protección anti-spam básica (honeypot + rate limit).
10. Hardening y deploy: auditoría de variables de entorno, verificación del presupuesto de <10 requests, accesibilidad, deploy a Vercel + Neon, migraciones/seed en producción, smoke test de login y un ciclo CRUD completo.

## Verificación

- `npm run build` sin errores en cada milestone antes de avanzar al siguiente.
- Milestone 3: navegar el sitio completo en el navegador (Home/About/Timeline/Works/Contact) sin backend, revisar responsive y consola sin errores.
- Milestone 5: `npx sequelize-cli db:migrate` y `db:seed:all` contra Neon, confirmar filas con una consulta directa.
- Milestone 6: probar login con las credenciales sembradas, confirmar que `/admin` redirige a `/admin/login` sin sesión, y que la cookie es httpOnly.
- Milestone 8: ciclo completo crear→editar→publicar→borrar un Work desde el panel, confirmar que aparece/desaparece en `/works` público.
- Milestone 10: DevTools → Network en `/` y `/works/[slug]` en modo incógnito, contar requests reales contra la meta de <10; correr Lighthouse.

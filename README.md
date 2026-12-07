# Portafolio · David Tejada

Mi portafolio profesional: un landing de una sola página con cuatro secciones (Acerca de mí, Habilidades, Proyectos y Hablemos).

Es **solo frontend**: una app de React con Vite, sin base de datos, sin login y sin API propia. El contenido vive en archivos del repositorio y se edita con código.

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4, con los tokens de diseño en `@theme`
- GSAP (ScrollTrigger y SplitText) para las animaciones y Lenis para el scroll suave
- Tipografía Inter Tight autoalojada; diseño monocromo
- pnpm como gestor de paquetes (npm no se usa)
- Se publica como sitio estático en GitHub Pages

> **Estado:** el landing está rediseñado (estructura y animaciones inspiradas en [patricktischendorf.de](https://www.patricktischendorf.de/), en monocromo y con contenido propio): 267 KB, Lighthouse 96–100 en rendimiento, 100 en accesibilidad y buenas prácticas. El avance por fases está en [docs/migration-plan.md](docs/migration-plan.md).

## Cómo correrlo

Necesitas [pnpm](https://pnpm.io/installation) 12; la versión exacta está en el campo `packageManager` de `package.json`. El proyecto bloquea npm a propósito: `npm install` falla.

```bash
pnpm install
pnpm dev         # http://localhost:5173
pnpm build       # compila para producción (carpeta dist/)
pnpm preview     # sirve dist/ en local
pnpm lint
pnpm typecheck
```

## Documentación

Todo lo que define cómo se construye el proyecto está en [docs/](docs/):

- [Sistema de diseño](docs/design-system.md): paleta, tipografía, contraste y movimientos
- [Estructura del landing](docs/landing.md)
- [Convenciones](docs/conventions.md)
- [Seguridad](docs/security.md)
- [Patrones de diseño](docs/design-patterns.md)
- [Plan de migración a React](docs/migration-plan.md)

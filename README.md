# Portafolio · David Tejada

Mi portafolio profesional: un landing de una sola página con cuatro secciones (Acerca de mí, Habilidades, Proyectos y Hablemos).

Es **solo frontend**: una app de React con Vite, sin base de datos, sin login y sin API propia. El contenido vive en archivos del repositorio y se edita con código.

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4, con los tokens de diseño en `@theme`
- GSAP para las animaciones (pendiente, Fase 6)
- Se publica como sitio estático en GitHub Pages

> **Estado:** el landing ya está en React con las cuatro secciones y optimizado (246 KB, Lighthouse 99–100 en rendimiento). Faltan las animaciones con GSAP, el despliegue en GitHub Pages y la revisión final. El avance por fases está en [docs/migration-plan.md](docs/migration-plan.md).

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # compila para producción (carpeta dist/)
npm run preview  # sirve dist/ en local
npm run lint
npm run typecheck
```

## Documentación

Todo lo que define cómo se construye el proyecto está en [docs/](docs/):

- [Sistema de diseño](docs/design-system.md): paleta, tokens y contraste
- [Estructura del landing](docs/landing.md)
- [Convenciones](docs/conventions.md)
- [Seguridad](docs/security.md)
- [Patrones de diseño](docs/design-patterns.md)
- [Plan de migración a React](docs/migration-plan.md)

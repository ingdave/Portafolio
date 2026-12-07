# Portafolio · David Tejada · v2.0

> **Tienes unos diez segundos antes de decidir si seguir leyendo o cerrar la pestaña. Este portafolio está construido para que esos diez segundos valgan la pena.**

Soy David Tejada, ingeniero de software y desarrollador web. Un portafolio tiene un solo trabajo: demostrar, sin que nadie tenga que creerme, que sé construir lo que digo que sé construir. Por eso la versión 2.0 no es un retoque de la anterior: la rehíce entera.

La primera versión estaba hecha con JavaScript vanilla. Cumplía, pero ya no estaba a la altura de lo que hoy sé hacer. La 2.0 es una reconstrucción completa en React, con un diseño nuevo, movimiento pensado para cada sección y una regla que no negocio: rápida, accesible y sin entregarle datos del visitante a nadie.

## Qué es

Un landing de una sola página con cuatro secciones: **Acerca de mí**, **Habilidades**, **Proyectos** y **Hablemos**. Es **solo frontend**: una app de React compilada con Vite a archivos estáticos, sin base de datos, sin login y sin API propia. El contenido vive en `src/content/` y se edita con código.

Lo que la distingue:

- **Ligera:** 267 KB en total y 19 peticiones, todas a su propio origen. Sin analíticas, sin fuentes ni scripts de terceros.
- **Medida, no supuesta:** Lighthouse da 100 en accesibilidad y en buenas prácticas, y 96–100 en rendimiento. El único número que hoy no cumple su presupuesto es el LCP móvil de laboratorio (2,3–2,8 s frente a 2,5 s); el análisis está en [docs/migration-plan.md](docs/migration-plan.md#fase-7--rediseño-del-sitio).
- **Accesible por diseño:** navegación por teclado, lectores de pantalla y `prefers-reduced-motion` respetado en todos los efectos: con movimiento reducido no corre ninguno y la página se ve completa desde el inicio.
- **Monocromo a propósito:** seis grises y ningún color de marca. El único color de la página (los íconos de tecnologías) aparece cuando el visitante lo pide con el cursor.

## La inspiración, sección por sección

La estructura y los movimientos de esta versión parten de [patricktischendorf.de](https://www.patricktischendorf.de/). Tomé las **ideas** (qué hace cada efecto y cómo se organiza la página), no el material: todo el código, los textos y las imágenes son propios.

| Sección | Qué hace | La idea detrás |
|---|---|---|
| **Entrada** | Una pila de tarjetas con los logos de mis proyectos y mi foto cae y deja subir un telón. Solo en la primera visita de cada sesión (~1,2 s) | Que la primera impresión sea un gesto, no una barra de progreso |
| **Menú** | Una píldora «menú +» fija que se despliega con las cuatro secciones | La navegación mínima que no le roba protagonismo al contenido |
| **Acerca de mí** | El titular a pantalla completa que entra letra por letra, y letras que se estiran al acercar el cursor; después, mi presentación y mi retrato con parallax | La tipografía a gran escala como protagonista |
| **Habilidades** | Cuatro paneles por categoría que se ensanchan al pasar el cursor, tocar o enfocar con el teclado, y cada tecnología abre su ficha | Que explorar tus conocimientos sea una interacción, no una lista |
| **Proyectos** | Una fila por proyecto, con número en contorno y nombre en mayúsculas; una vista previa sigue al cursor | Que el trabajo se vea grande y se recorra de un vistazo |
| **Hablemos** | Una invitación directa a escribirme por LinkedIn, enlaces y mi nombre a todo el ancho | Un cierre contundente, con una sola acción clara |

Además del movimiento por sección, hay botones magnéticos, aparición al hacer scroll, un punto de cursor y scroll suave. Cada efecto es un hook independiente en `src/hooks/`.

## Stack

| Capa | Tecnología |
|---|---|
| Interfaz | **React 19** + **TypeScript 7** (modo estricto) |
| Compilación | **Vite 8**; el resultado es un sitio estático (se publica en GitHub Pages) |
| Estilos | **Tailwind CSS v4**, con los tokens de diseño en `@theme` |
| Movimiento | **GSAP** (ScrollTrigger y SplitText) con `@gsap/react`, y **Lenis** para el scroll suave |
| Tipografía | **Inter Tight** autoalojada (dos pesos, 44 KB) |
| Calidad | **oxlint** y `tsc`; verificación en Chrome real |
| Paquetes | **pnpm** (npm está bloqueado a propósito: `npm install` falla) |

> **Estado:** el rediseño está hecho y verificado. El avance por fases está en [docs/migration-plan.md](docs/migration-plan.md).

## Cómo correrlo

Necesitas [pnpm](https://pnpm.io/installation) 12; la versión exacta está en el campo `packageManager` de `package.json`.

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

## Contacto

[LinkedIn](https://www.linkedin.com/in/datejad/) · [GitHub](https://github.com/IngDave)

# Sistema de diseño

Fuente de verdad en código: bloque `@theme` de [`src/styles/globals.css`](../src/styles/globals.css). Este documento explica **para qué** sirve cada token; el CSS define **cuánto** vale.

## Paleta

Siete colores base (primitivos). No se agregan colores nuevos sin actualizar esta tabla.

| Token | Hex | Rol |
|---|---|---|
| `--color-bg` | `#032167` | Fondo principal de la página |
| `--color-surface` | `#D9D9D9` | Fondos secundarios: tarjetas y paneles |
| `--color-text` | `#FFFFFF` | Texto y botones sobre fondo oscuro |
| `--color-shadow-deep` | `#10151B` | Sombra principal (la más oscura). También es el color de texto sobre `surface` |
| `--color-shadow-mid` | `#364754` | Sombra de tono medio: hover, bordes suaves, separadores |
| `--color-shadow-secondary` | `#06326D` | Sombra secundaria: resplandor del fondo, estado activo del menú |
| `--color-action` | `#D91013` | Botones de acción importante |

> La paleta original pedía `FFFFF` (5 efes) para texto y botones; se interpretó como `#FFFFFF`. Si era otro valor, se corrige aquí y en `globals.css`.

Los dos colores de "sombras" (`#10151B` y `#364754`) se nombran por **tono** (`deep` / `mid`) y no por jerarquía, para no asumir cuál es el principal. Si aparece una regla clara de cuándo usar cada uno, se documenta aquí.

### Tokens semánticos

Los componentes no usan los primitivos directamente cuando existe un alias con intención. Así cambiar el aspecto de, por ejemplo, el menú activo es un cambio en un solo lugar.

| Semántico | Apunta a | Uso |
|---|---|---|
| `--color-on-surface` | `shadow-deep` | Texto sobre `surface` |
| `--color-nav-bg` | `shadow-deep` (con alpha) | Barra del menú |
| `--color-nav-hover` | `shadow-mid` | Hover de un ítem del menú |
| `--color-nav-active` | `shadow-secondary` | Ítem activo del menú |
| `--color-action-hover` | `action` mezclado con negro | Hover/active de botones de acción |

Los estados derivados (hover, active, disabled) se calculan con `color-mix()` a partir de un primitivo; no se introducen hex nuevos.

## Reglas de uso

- **Fondo de página:** `bg`, con un resplandor radial de `shadow-secondary` arriba para dar profundidad. Sin degradados lineales de otros colores.
- **Superficies (`surface`):** llevan texto `on-surface`. Nunca texto blanco.
- **Texto blanco** sobre `bg`, `shadow-*` y `action`.
- **Botón de acción** (`.btn-action`): fondo `action`, texto `text`, sombra inferior `shadow-deep`. Máximo **un** CTA principal visible por sección.
- **Botón secundario y enlaces:** fondo `shadow-secondary`, texto `text`. Nunca rojo. Hoy el landing no tiene ninguno.
- **Sombras** (utilidades `shadow-card`, `shadow-raised`): se construyen con `shadow-deep` y `shadow-secondary`. No se escribe un `box-shadow` con color suelto.
- **Colores de marca de terceros** (HTML5 naranja, LinkedIn azul, etc.): solo dentro de los modales de tecnología y de los hover de iconos sociales. Son datos de la tecnología, no parte de la paleta; viven en `--color-brand-*` y `--color-modal-*`.
- **Color de acento por proyecto** (cabecera de cada tarjeta de proyecto): identifica al proyecto, no a la marca. Se mantiene como `data-accent` y no puede usarse para botones.

## Contraste

Ratios calculados con la fórmula WCAG 2.x. AA exige 4.5:1 en texto normal, 3:1 en texto grande y componentes de interfaz.

| Combinación | Ratio | Veredicto |
|---|---|---|
| Blanco sobre `bg` | 14.82 | ✅ AAA |
| Blanco sobre `shadow-deep` | 18.34 | ✅ AAA |
| Blanco sobre `shadow-secondary` | 12.46 | ✅ AAA |
| Blanco sobre `shadow-mid` | 9.61 | ✅ AAA |
| Blanco sobre `action` | 5.21 | ✅ AA (texto normal) |
| `shadow-deep` sobre `surface` | 12.99 | ✅ AAA |
| **Blanco sobre `surface`** | **1.41** | ❌ **Prohibido** |
| `action` sobre `bg` (borde del botón) | 2.85 | ⚠️ Bajo 3:1 |
| `action` sobre `surface` | 3.69 | ✅ Componente UI |

**Consecuencia práctica:** un botón rojo sobre el fondo azul no se distingue lo suficiente por color solo (2.85). Todo `.btn-action` sobre `bg` lleva además sombra inferior (`shadow-deep`) y el texto blanco es lo que lo hace legible. No quitar la sombra.

## Tipografía

Las fuentes que se cargan (cuatro archivos `.woff2`, unos 42 KB, subconjunto latino):

| Rol | Fuente | Dónde se usa |
|---|---|---|
| Texto base | Poppins 400 y 700 | Todo el texto corrido y los botones |
| Menú | Poppins 700 | Navegación |
| Nombre | Righteous 400 | `<h1>` del hero |
| Títulos | Genos 400 | Títulos de sección y de tarjeta de habilidades |
| Saludo | Genos 400 | «hola, soy» |
| Tarjetas de proyecto | Poppins 700 | Nombre de cada proyecto |
| Typewriter | Monoespaciada del sistema (`font-mono`) | No se descarga nada |

Escala responsiva: clases `fs-xs … fs-xxl` (crecen en `768 / 992 / 1200 px`). Se usan estas clases, no `text-[..px]` sueltos.

### Autoalojamiento (regla)

Las fuentes **no se piden a ningún proveedor**: ni Google Fonts, ni CDN, ni `@import` externos. Se descargan una vez como `.woff2`, se guardan en `src/assets/fonts/` con su licencia en `licenses/` y se declaran con `@font-face` y `font-display: swap`. Motivo: cada petición a un proveedor le entrega la IP del visitante (ver [Privacidad](security.md#privacidad-cero-terceros-al-cargar)), y además controlamos el presupuesto de carga.

**Cómo agregar una fuente**
1. Conseguir el `.woff2` del subconjunto latino de una fuente cuya licencia permita redistribuirla (las de Google Fonts son SIL OFL). Los paquetes `@fontsource/<familia>` de npm traen los archivos y la licencia: `npm pack @fontsource/<familia>`, extraer y copiar el archivo `files/<familia>-latin-<peso>-normal.woff2` sin instalar el paquete.
2. Copiarlo a `src/assets/fonts/` y su `LICENSE` a `src/assets/fonts/licenses/<familia>-OFL.txt`.
3. Declarar el `@font-face` en `globals.css` y la variable `--font-…` en `@theme`.
4. Solo el subconjunto `latin` (cubre acentos, ñ, ¿ y ¡). Agregar `latin-ext` solo si el contenido lo necesita.

**Presupuesto:** son 4 archivos desde la Fase 2 del [plan](migration-plan.md#fase-2--consolidar-las-fuentes) (antes 7: Lexend, Gluten y Noto Serif cada una para un solo texto). Antes de sumar una familia, comprueba si Poppins, Righteous o Genos ya resuelven ese texto. Righteous y Genos solo existen en peso 400: no les pidas negrita (el navegador la inventaría).

## Espaciado, radios y movimiento

- **Radios:** `--radius-brand` (14px, contenedores), `--radius-card` (25px), `--radius-card-inner` (15px), `--radius-nav` (10px), `--radius-nav-pill` (25px). No inventar radios.
- **Espaciado:** escala de Tailwind (`gap-4`, `py-8`, …). Sin márgenes en `px` arbitrarios.
- **Movimiento:** transiciones de 200–400 ms con `ease`; toda animación no esencial se desactiva con `prefers-reduced-motion: reduce`.
- **Foco:** `outline` visible de 2 px en `text` con offset de 2 px sobre fondos oscuros; en `surface` el contorno va en `shadow-secondary`.

# Sistema de diseño

Fuente de verdad en código: bloque `@theme static` de [`src/styles/globals.css`](../src/styles/globals.css). Este documento explica **para qué** sirve cada token; el CSS define **cuánto** vale.

La estructura, la tipografía a gran escala y el catálogo de movimientos se inspiran en el sitio de Patrick Tischendorf ([patricktischendorf.de](https://www.patricktischendorf.de/)), por decisión del autor. Todo el código, los textos y las imágenes son propios: del sitio de referencia no se copió ningún archivo, ni su JavaScript, ni sus imágenes, ni sus textos, ni sus analíticas.

## Paleta

Seis grises neutros. **No hay ningún color de marca**: el sitio es monocromo a propósito (ver [decisiones del rediseño](migration-plan.md#fase-7--rediseño-del-sitio)). No se agregan colores nuevos sin actualizar esta tabla.

| Token | Hex | Rol |
|---|---|---|
| `--color-canvas` | `#FFFFFF` | Hero, panel del modal y botón sobre fondo oscuro |
| `--color-paper` | `#F7F7F7` | Fondo de la página |
| `--color-ink` | `#212121` | Texto, botones, pie de página, menú y pantalla de carga |
| `--color-muted` | `#666666` | Texto secundario (etiquetas, descripciones) |
| `--color-line` | `#DCDCDC` | Filetes, números en contorno y fondo del retrato mientras carga |
| `--color-on-ink-muted` | `#B0B0B0` | Texto secundario sobre `ink` |

Los estados derivados (hover, activo, overlay) se calculan con `color-mix()` a partir de un primitivo; no se escriben hex nuevos.

## Contraste

Ratios calculados con la fórmula WCAG 2.x. AA exige 4.5:1 en texto normal, 3:1 en texto grande y componentes de interfaz.

| Combinación | Ratio | Veredicto |
|---|---|---|
| `ink` sobre `canvas` | 16.10 | ✅ AAA |
| `ink` sobre `paper` | 15.03 | ✅ AAA |
| `muted` sobre `canvas` | 5.74 | ✅ AA |
| `muted` sobre `paper` | 5.36 | ✅ AA |
| `canvas` sobre `ink` (botones, pie, menú) | 16.10 | ✅ AAA |
| `on-ink-muted` sobre `ink` | 7.42 | ✅ AAA |
| Botón `ink` en hover (`#494949`) con texto `canvas` | 9.00 | ✅ AAA |
| Botón `canvas` en hover (`#D7D7D7`) con texto `ink` | 11.19 | ✅ AAA |
| `line` sobre `paper` | 1.28 | ⚠️ Solo decorativo |

**Consecuencia práctica:** `line` nunca lleva texto que importe (los números en contorno de los proyectos son decoración con `aria-hidden`; el contenido accesible va en `ink` o `muted`). Para texto secundario usa `muted`, no `line`.

## Reglas de uso

- **Fondo de página:** `paper`. El hero y el panel del modal van en `canvas`, para que el título destaque.
- **Zonas oscuras** (pie, menú abierto, pantalla de carga): fondo `ink` y texto `canvas` / `on-ink-muted`. Dentro de ellas el anillo de foco pasa a `canvas` (variable `--focus`).
- **Botón** (`.btn`): píldora `ink` con texto `canvas`. Sobre fondo oscuro, `.btn--light` invierte los colores. No hay un botón «de acción» de otro color.
- **Imágenes:** los íconos de tecnologías y el retrato se muestran en escala de grises (`filter: grayscale(1)`) y recuperan su color al pasar el cursor o al enfocarlos. Es la única fuente de color de la página y solo aparece como respuesta del usuario.
- **Sombras:** no hay sombras difusas. La jerarquía se logra con filetes (`line`), tamaño y espacio; las tarjetas flotantes (pantalla de carga y vista previa de proyectos) llevan solo un anillo de 1 px en `line` (`box-shadow: 0 0 0 1px`).

## Tipografía

Una sola familia, en dos pesos (dos archivos `.woff2`, 44.6 KB, subconjunto latino):

| Rol | Fuente | Dónde se usa |
|---|---|---|
| Todo el texto | **Inter Tight** 400 | Texto corrido, títulos, números |
| Énfasis | **Inter Tight** 500 | Botones, menú, nombre de cada tecnología, marca «david tejada.» |

### Relevo de Artific

El sitio de referencia usa **Artific** (Power Type Foundry), una fuente **de pago**: no se puede incluir sin comprar su licencia web. Mientras tanto se usa Inter Tight (licencia SIL OFL, redistribuible), de proporciones parecidas, como relevo. Para cambiarla:

1. Compra la licencia web de Artific (peso Regular y Medium: son los únicos que se usan) y exporta los `.woff2` del subconjunto latino que incluya el proveedor.
2. Cópialos a `src/assets/fonts/` junto con el texto de la licencia en `licenses/` (si el proveedor no pide incluirlo, guarda al menos el comprobante de compra fuera del repositorio).
3. En `globals.css` cambia `src` y `font-family` de los dos `@font-face` y el valor de `--font-sans` en `@theme`.
4. Borra los dos archivos de Inter Tight y `licenses/inter-tight-OFL.txt`. La plantilla de precarga (`vite.config.ts`) detecta sola los `.woff2` que haya.
5. Revisa el título del hero: Artific es más ancha que Inter Tight y `.type-display` podría necesitar un `clamp()` algo menor.

### Escala

Clases fluidas (`clamp()`): crecen con el ancho de la pantalla, sin saltos. Se usan estas clases, no `text-[..px]` sueltos.

| Clase | Tamaño | Dónde |
|---|---|---|
| `.type-display` | 52 → 160 px | Título del hero |
| `.type-title` | 40 → 128 px (mayúsculas) | Nombre de cada proyecto |
| `.type-heading` | 28 → 44 px | Saludo, títulos de modal |
| `.type-lead` | 20 → 28 px | Resumen, rol que se escribe |
| `.type-body` | 16 px | Texto corrido |
| `.type-label` | 14 px, `muted` | Etiquetas de sección |
| `.outline-number` | 56 → 160 px, solo contorno `line` | Número de cada proyecto (decorativo) |

El «david tejada.» gigante del pie tiene su propio tamaño (`.footer-giant`, hasta 15.2 vw) porque debe ocupar el ancho exacto de la pantalla.
### Autoalojamiento (regla)

Las fuentes **no se piden a ningún proveedor**: ni Google Fonts, ni CDN, ni `@import` externos. Se descargan una vez como `.woff2`, se guardan en `src/assets/fonts/` con su licencia en `licenses/` y se declaran con `@font-face` y `font-display: swap`. Motivo: cada petición a un proveedor le entrega la IP del visitante (ver [Privacidad](security.md#privacidad-cero-terceros-al-cargar)), y además controlamos el presupuesto de carga.

**Cómo agregar una fuente**
1. Conseguir el `.woff2` del subconjunto latino de una fuente cuya licencia permita redistribuirla (las de Google Fonts son SIL OFL). Los paquetes `@fontsource/<familia>` del registro público traen los archivos y la licencia: `pnpm pack @fontsource/<familia>`, extraer y copiar el archivo `files/<familia>-latin-<peso>-normal.woff2` sin instalar el paquete.
2. Copiarlo a `src/assets/fonts/` y su `LICENSE` a `src/assets/fonts/licenses/<familia>-OFL.txt`.
3. Declarar el `@font-face` en `globals.css` y la variable `--font-…` en `@theme`.
4. Solo el subconjunto `latin` (cubre acentos, ñ, ¿ y ¡). Agregar `latin-ext` solo si el contenido lo necesita.

**Presupuesto:** dos archivos. Antes de sumar una familia o un peso, comprueba si Inter Tight 400/500 ya resuelve ese texto. No pidas negrita (`font-bold`): no está cargada y el navegador la inventaría.

## Espaciado y radios

- **Ancho de página:** `.page-width` (hasta 1160 px de contenido, con 20 px de margen mínimo). `--edge` es el margen de lo que va pegado al borde de la pantalla (marca, menú, botón del hero).
- **Secciones:** `.section-pad` (64 → 128 px de relleno vertical) y `.section-head` (etiqueta pequeña con un filete debajo).
- **Radios:** `--radius-pill` (botones y menú), `--radius-panel` (panel del modal). El retrato es un círculo. No inventar radios.
- **Espaciado:** escala de Tailwind (`gap-4`, `mt-10`, …) o los `clamp()` de las clases de arriba. Sin márgenes en `px` arbitrarios.

## Movimiento

Todo el movimiento se hace con GSAP (y Lenis para el scroll). Reglas generales:

- Solo se animan `transform` y `opacity` (y `grid-template-columns` en los paneles de habilidades). Nunca `visibility`: lo que aún no se reveló sigue en el árbol de accesibilidad y se puede leer y enfocar sin hacer scroll.
- Cada efecto vive en su propio hook (`src/hooks/`) dentro de `gsap.matchMedia()`, que lo crea y lo deshace solo si cambia la preferencia del usuario con la página abierta.
- **Con `prefers-reduced-motion: reduce` no corre ninguno:** sin pantalla de carga, sin scroll suave, sin título partido, sin cursor, sin reveals. La página se ve completa desde el principio y cada fila de proyecto muestra su logo en línea.
- Los efectos de puntero (letras y botones magnéticos, vista previa de proyectos, cursor) solo corren con ratón (`(hover: hover) and (pointer: fine)`) y en pantalla ancha. En táctil no se activan.
- Los efectos que no hacen falta para el primer pintado esperan a que se pinte el primer fotograma ([`useMotionReady`](../src/hooks/useMotionReady.ts)): la pantalla de carga y el título van primero.

| Efecto | Hook / componente | Condición | Detalle |
|---|---|---|---|
| Pantalla de carga | `IntroLoader` | Primera visita de la sesión, sin movimiento reducido | Pila de tarjetas (logos y foto), caída y telón que sube; ~1.2 s; bloquea el scroll mientras corre |
| Scroll suave | `useSmoothScroll` | Movimiento permitido | Lenis (`duration 1.2`), enganchado al reloj de GSAP; resuelve las anclas `#id` |
| Título del hero | `useHeroTitle` | Movimiento permitido | SplitText en letras que suben una a una cuando termina la carga |
| Letras magnéticas | `lib/magneticLetters` | Ratón | Las letras cercanas al cursor se acercan, se estiran y se inclinan |
| Aparición al hacer scroll | `useReveal` | Movimiento permitido | Todo `[data-reveal]` sube 36 px y aparece (ScrollTrigger, una sola vez) |
| Botones magnéticos | `useMagneticButtons` | Ratón | Todo `[data-magnetic]` se acerca al cursor (máx. 18 px) y vuelve con rebote |
| Parallax del retrato | `useParallax` | Pantalla ancha y movimiento | ±10 % de desplazamiento mientras cruza la pantalla |
| Paneles de habilidades | `useSkillPanels` | Pantalla ancha | El panel activo ocupa el doble; se activa con hover, toque o foco de teclado |
| Vista previa de proyectos | `useProjectFollower` | Ratón, pantalla ancha y movimiento | Una caja sigue al cursor y desliza la imagen de cada fila |
| Punto del cursor | `CursorDot` | Ratón y movimiento | Punto con retraso; se convierte en anillo sobre enlaces y se esconde sobre la lista de proyectos |
| Menú que se despliega | `MorphMenu` | Siempre (transición CSS) | Píldora que se ensancha; con movimiento reducido la transición se acorta a cero |

## Foco

`outline` visible de 2 px y 3 px de separación. El color lo da `--focus`: `ink` por defecto y `canvas` dentro de las zonas oscuras (menú abierto, pie, pantalla de carga).

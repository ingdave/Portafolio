# Landing — estructura y contenido

Una sola página con cuatro secciones ancladas y un menú fijo arriba a la derecha. Sin paneles ocultos ni pestañas: el visitante puede hacer scroll por todo el contenido o saltar con el menú. La estructura y los efectos se inspiran en [patricktischendorf.de](https://www.patricktischendorf.de/) (ver [design-system.md](design-system.md) y la [Fase 7](migration-plan.md#fase-7--rediseño-del-sitio)).

## Menú

Arriba a la izquierda, la marca de texto «david tejada.» (un enlace a `#acerca-de-mi` que se va con el scroll). Arriba a la derecha, una píldora fija «menú +» que se despliega con las cuatro secciones.

| Etiqueta | `href` | `id` de la sección | Contenido |
|---|---|---|---|
| Acerca de mí | `#acerca-de-mi` | `acerca-de-mi` | Hero con el titular, presentación y retrato |
| Habilidades | `#habilidades` | `habilidades` | Conocimientos y tecnologías |
| Proyectos | `#proyectos` | `proyectos` | Proyectos hechos y muestras de código |
| Hablemos | `#hablemos` | `hablemos` | El pie de la página: invitación a escribir, enlaces y el nombre en grande |

Reglas del menú:

- Son `<a href="#id">` dentro de `<nav aria-label="Principal">`. No `<button>`. El disparador sí es un `<button>` con `aria-expanded` y `aria-controls`.
- Cerrado, la lista es `inert`: sus enlaces no reciben foco ni se leen. Se cierra con Escape (devolviendo el foco al disparador), con un clic fuera o al elegir una sección.
- El ítem de la sección visible lleva `aria-current="location"` (lo actualiza un `IntersectionObserver`: [`useScrollSpy`](../src/hooks/useScrollSpy.ts)). El estilo se engancha a ese atributo, no a una clase `.active`.
- Las anclas las resuelve Lenis (`anchors: true`) con scroll suave; sin él (movimiento reducido) el navegador salta directo.
- Sobre el pie oscuro, la píldora cerrada pierde el fondo y queda solo su texto claro.
- El orden del menú es el orden del DOM y el orden de lectura.
- IDs en kebab-case, ASCII, sin tildes (`acerca-de-mi`, no `acerca-de-mí`). La etiqueta visible sí lleva tildes.

## Pantalla de carga

Solo en la primera visita de cada sesión y nunca con `prefers-reduced-motion: reduce`: una pila de tarjetas (los logos de los proyectos y la foto) se asienta, cae y el telón oscuro sube dejando ver el hero. Dura unos 1,2 s, bloquea el scroll solo mientras corre y es decorativa (`aria-hidden`).

## Secciones

Cada sección es `<section id="…" aria-labelledby="…-titulo">` con un único encabezado. El `<h1>` de la página es el titular del hero; el resto de secciones usan `<h2>`. «Hablemos» es el `<footer id="hablemos">`.

### 1. Acerca de mí
- **Hero:** el titular a pantalla completa en tres líneas escalonadas («Ingeniero / de Software & / Web Developer»), que entra letra por letra, y el botón «Hablemos» abajo a la izquierda. Con ratón, las letras cercanas al cursor se estiran y se inclinan.
- **Presentación:** saludo, el rol que se escribe (typewriter), un resumen y «Ver currículum». El primer rol del typewriter es el valor inicial, así que se lee aunque la animación no corra, y se detiene con `prefers-reduced-motion`.
- **Retrato:** circular, en gris y a color al pasar el cursor, con parallax en pantalla ancha.
- El texto sale de `src/content/about.ts`.

### 2. Habilidades
Cuatro paneles por categoría (Desarrollo Web, Frameworks, Programación Básica, Herramientas), numerados. En pantalla ancha van en fila (40 / 20 / 20 / 20 %) y el activo se ensancha mostrando sus tecnologías; en pantallas estrechas se apilan y se ven completos. Se activan con el cursor, un toque o el foco del teclado; la lista de un panel inactivo solo se atenúa, así que sigue en el árbol de accesibilidad.

Cada tecnología abre un único `<dialog>` nativo (`TechModal`) con su descripción: se cierra con Escape, con el botón o pulsando el fondo, y el foco vuelve al botón que lo abrió. Es neutro, como el resto: sin colores de marca.

### 3. Proyectos
Dos bloques dentro de la misma sección:

1. **Proyectos hechos** — una fila por proyecto, con su número en contorno, el nombre en mayúsculas y un enlace al proyecto en vivo (se abre en otra pestaña; la fila lo avisa a los lectores de pantalla). Hoy: CluckSys, EncryptMaster, GhostNumber. Con ratón y pantalla ancha, una vista previa (logo, tipo y tecnologías) sigue al cursor y las demás filas se atenúan; en táctil o con movimiento reducido, cada fila muestra su logo en línea.
2. **Muestras de código** — fragmentos representativos con su explicación breve (qué problema resuelve, qué decisión se ve ahí). Pendiente de contenido: mientras no exista, el bloque muestra un estado vacío explícito.

Los proyectos salen de `src/content/projects.ts`: para agregar uno se suma un objeto a esa lista, sin tocar componentes ni CSS.

### 4. Hablemos (el pie)
Mensaje central: **«¡Hablemos!»**. Debajo, un único botón, **«Escríbeme por LinkedIn»**, que abre el perfil en otra pestaña para que conecten y escriban. No hay formulario: el sitio no tiene servidor propio y LinkedIn no permite enviar mensajes a una bandeja desde una página web (ver [security.md](security.md#contacto)). Después, tres columnas de enlaces (Sitio, Redes, Currículum) y «david tejada.» a todo el ancho.

## Responsive

- Móvil primero. El menú es la misma píldora en todos los anchos (ocupa lo mismo cerrada y se ensancha al abrir).
- `.page-width`: hasta 1160 px de contenido, con 20 px de margen mínimo.
- En pantallas de menos de 768 px las filas de proyecto se apilan (número arriba, nombre debajo) y el titular del hero pierde su escalonado.
- Probado sin scroll horizontal a 320, 375, 412 y 768 px.

# Landing — estructura y contenido

Una sola página con cuatro secciones ancladas y un menú fijo arriba. Sin paneles ocultos ni pestañas: el visitante puede hacer scroll por todo el contenido o saltar con el menú.

## Menú

| Etiqueta | Antes | `href` | `id` de la sección | Contenido |
|---|---|---|---|---|
| Acerca de mí | Inicio | `#acerca-de-mi` | `acerca-de-mi` | Presentación: foto, nombre, rol animado (typewriter), redes y CV |
| Habilidades | Habilidades | `#habilidades` | `habilidades` | Todo lo referente a conocimientos y tecnologías |
| Proyectos | Proyectos | `#proyectos` | `proyectos` | Proyectos hechos y muestras de código |
| Hablemos | Contacto | `#hablemos` | `hablemos` | Mensaje "Construyamos soluciones tecnológicas juntos" + canal de contacto |

Reglas del menú:

- Son `<a href="#id">` dentro de `<nav aria-label="Principal">`. No `<button>`.
- Sticky arriba, con fondo `nav-bg` y desenfoque. Cada sección declara `scroll-margin-top` para que el título no quede tapado.
- El ítem de la sección visible lleva `aria-current="location"` (lo actualiza un `IntersectionObserver`). El estilo se engancha a ese atributo, no a una clase `.active`.
- El orden del menú es el orden del DOM y el orden de lectura.
- IDs en kebab-case, ASCII, sin tildes (`acerca-de-mi`, no `acerca-de-mí`). La etiqueta visible sí lleva tildes.
- Scroll suave solo bajo `prefers-reduced-motion: no-preference`.

## Secciones

Cada sección es `<section id="…" aria-labelledby="…-titulo">` con un único encabezado. El `<h1>` de la página es el nombre en "Acerca de mí"; el resto de secciones usan `<h2>`.

### 1. Acerca de mí
Hero. Foto, "hola, soy **DAVID TEJADA**", rol animado, enlaces a LinkedIn y GitHub y el botón de CV (acción importante → `btn-action`).
El primer rol del typewriter es el valor inicial, así que se lee aunque la animación no corra, y se detiene con `prefers-reduced-motion`.

### 2. Habilidades
Tarjetas `surface` agrupadas por categoría: Desarrollo Web, Frameworks, Programación Básica, Herramientas. Cada tecnología abre un único `<dialog>` nativo (`TechModal`) con su descripción: se cierra con Escape, con el botón o pulsando el fondo, y el foco vuelve al botón que lo abrió. El modal usa el color de marca de la tecnología, que es el único lugar donde se permite.

### 3. Proyectos
Dos bloques dentro de la misma sección:

1. **Proyectos hechos** — tarjetas con logo, tecnologías y botón de acción (`btn-action`) hacia el proyecto en vivo. Hoy: CluckSys, EncryptMaster, GhostNumber.
2. **Muestras de código** — fragmentos representativos con su explicación breve (qué problema resuelve, qué decisión se ve ahí). Pendiente de contenido: mientras no exista, el bloque muestra un estado vacío explícito.

Los proyectos salen de `src/content/projects.ts`: para agregar uno se suma un objeto a esa lista, sin tocar componentes ni CSS.

### 4. Hablemos
Mensaje central: **"Construyamos soluciones tecnológicas juntos."** Debajo, un único botón rojo, **"Escríbeme por LinkedIn"**, que abre el perfil en otra pestaña para que conecten y escriban. No hay formulario: el sitio no tiene servidor propio y LinkedIn no permite enviar mensajes a una bandeja desde una página web (ver [security.md](security.md#contacto)).

## Responsive

- Móvil primero. Menú en una sola fila con `flex-wrap`; si no cabe, se parte en dos filas, nunca se oculta tras un hamburger (son solo cuatro ítems).
- Contenedor máximo `max-w-7xl`, `px-4`.
- Las tarjetas de proyecto se centran y envuelven (`flex-wrap`), ancho fijo de tarjeta.

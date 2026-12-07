# Patrones de diseño

Qué patrones se usan, dónde, y cuáles se evitan a propósito. El criterio: este es un portafolio **solo frontend**, de bajo tráfico y con un solo autor; un patrón entra solo si resuelve un problema que ya existe.

## Patrones de UI

### Tokens + clases por rol
```
--color-ink (token en @theme)  →  .btn, .morph-menu, .site-footer (clases de componente)
```
Siete tokens de color en `@theme static`; las clases de componente los consumen con `var(--color-…)` y derivan los estados (hover, overlay, la barra de desplazamiento) con `color-mix()`. Con una paleta de un solo tono no hacen falta tokens semánticos intermedios: si algún día hay temas, se agregan entonces. Un rediseño toca los tokens y las clases, no cada componente. Ver [design-system.md](design-system.md).

### Landing de scroll con anclas
Una página, secciones con `id`, menú de enlaces y *scrollspy* con `IntersectionObserver`. El estado "sección actual" vive en `aria-current`, no en una clase (lo actualiza `useScrollSpy`).

### Marcadores `data-*` para enganchar comportamiento
El marcado declara qué es cada cosa (`data-reveal`, `data-magnetic`, `data-skill-panel`, `data-project-row`, `data-parallax`) y cada hook busca esos marcadores dentro de su alcance. Agregar un proyecto o una habilidad no toca ningún hook, y el hook no necesita conocer la estructura de las secciones.

### Estado vacío explícito
Cuando falta contenido (p. ej. muestras de código), se muestra un bloque vacío diseñado, no se oculta la sección ni se rellena con texto inventado.

### Mejora progresiva (acotada)
Al ser React en el cliente, el HTML llega vacío y el contenido depende de JavaScript. Lo que sí se conserva: el menú navega por anclas nativas (Lenis solo suaviza el recorrido), el modal es `<dialog>` nativo, el primer rol del typewriter es el valor inicial y las fases están en el marcado como texto, sin depender de la animación. `index.html` lleva `<title>`, descripción y un `<noscript>` estáticos.

## Patrones de código

### Componentes pequeños con estado local
Cada componente guarda su propio estado y lo comparte hacia abajo con props. No hay store global ni router: es una página con anclas. Si dos componentes necesitan el mismo dato, se sube al padre más cercano.

### Un comportamiento = un hook o un componente pequeño
Cada comportamiento vive aislado (`useScrollSpy`, `usePhaseRotator`, `TechModal`) y no toca el DOM fuera de su alcance.

### Contenido separado de la presentación
Textos, redes, tecnologías y proyectos viven como datos tipados en `src/content/` y los componentes los recorren. Agregar un proyecto es sumar un objeto a una lista; no se toca ningún componente. Es el sustituto, sin base de datos, de un panel de administración.

### Una sola fuente por dato
Un dato (una URL, un nombre de proyecto) se escribe una vez en `src/content/` y se reutiliza. Si aparece copiado en dos sitios, se extrae.

### Un efecto = un hook, con limpieza (GSAP)
Cada efecto de movimiento es un hook con `useGSAP` (que envuelve `gsap.context`) y `gsap.matchMedia`: se revierte al desmontar y se crea o se deshace solo si cambia la preferencia del usuario. Evita ScrollTriggers y letras duplicadas cuando React remonta en desarrollo. Los efectos de toda la página se enganchan desde `App` (`useSmoothScroll`, `useReveal`, `useMagneticButtons`) y los de una sección, desde su componente (`useHeroTitle`, `useParallax`, `useSkillPanels`, `useProjectFollower`). Los que no hacen falta para el primer pintado esperan a `useMotionReady`.

### Una condición, dos lugares
Qué efectos corren según el dispositivo (`MOTION_OK`, `FINE_POINTER`, `DESKTOP`, `POINTER_EFFECTS`) está en [`src/lib/media.ts`](../src/lib/media.ts). Cuando el CSS necesita la misma condición (por ejemplo, ocultar el logo en línea de cada proyecto cuando hay vista previa), se copia con un comentario que lo avisa: si una cambia, cambia la otra.

## Se evitan a propósito

| Patrón / práctica | Por qué no |
|---|---|
| Backend propio, base de datos, login, panel de admin | Descartado: el sitio es solo frontend. El contenido se edita en `src/content/` |
| Microservicios | Una sola app, un solo puerto |
| Estado global / store (Redux, etc.) | No hay estado compartido complejo; el estado vive en el componente |
| Herencia de clases | Sin jerarquías que lo justifiquen; composición basta |
| Frameworks CSS de componentes (Bootstrap) | Ya se migró fuera; Tailwind + tokens cubre el caso |
| Librerías que reemplazan el scroll nativo (ScrollSmoother) | Chocan con el menú fijo, las anclas y el scrollspy. Lenis solo suaviza la posición del scroll nativo |
| CSS-in-JS | Duplica la fuente de tokens y suma JS al bundle |
| Abstracciones "por si acaso" | Se generaliza al segundo caso real, no al primero |

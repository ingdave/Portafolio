# Patrones de diseño

Qué patrones se usan, dónde, y cuáles se evitan a propósito. El criterio: este es un portafolio **solo frontend**, de bajo tráfico y con un solo autor; un patrón entra solo si resuelve un problema que ya existe.

## Patrones de UI

### Tokens en capas (primitivo → semántico → componente)
```
--color-surface (primitivo)  →  --color-on-surface (semántico)  →  .project-card (componente)
```
Los componentes consumen tokens semánticos; los semánticos apuntan a primitivos. Un rediseño toca la capa de tokens, no cada componente. Ver [design-system.md](design-system.md).

### Landing de scroll con anclas
Una página, secciones con `id`, menú de enlaces y *scrollspy* con `IntersectionObserver`. El estado "sección actual" vive en `aria-current`, no en una clase. Ver [landing.md](landing.md).

### Variantes por atributo, no por clase por instancia
Las tarjetas de proyecto se diferencian con `data-accent="cluck|encrypt|ghost"` que fija una custom property (`--accent`); el CSS de la tarjeta es único. Agregar un proyecto no exige CSS nuevo.

### Estado vacío explícito
Cuando falta contenido (p. ej. muestras de código), se muestra un bloque vacío diseñado, no se oculta la sección ni se rellena con texto inventado.

### Mejora progresiva (acotada)
Al ser React en el cliente, el HTML llega vacío y el contenido depende de JavaScript. Lo que sí se conserva: el menú navega por anclas nativas, el scroll suave es CSS, el modal es `<dialog>` nativo y el primer rol del typewriter es el valor inicial. `index.html` lleva `<title>`, descripción y un `<noscript>` estáticos.

## Patrones de código

### Componentes pequeños con estado local
Cada componente guarda su propio estado y lo comparte hacia abajo con props. No hay store global ni router: es una página con anclas. Si dos componentes necesitan el mismo dato, se sube al padre más cercano.

### Un comportamiento = un hook o un componente pequeño
Cada comportamiento vive aislado (`useScrollSpy`, `Typewriter`, `TechModal`) y no toca el DOM fuera de su alcance. En la versión vanilla, la misma idea eran módulos con `init…()` en `src/scripts/`.

### Contenido separado de la presentación
Roles, redes, tecnologías y proyectos viven como datos tipados en `src/content/` y los componentes los recorren. Agregar un proyecto es sumar un objeto a una lista; no se toca ningún componente. Es el sustituto, sin base de datos, de un panel de administración.

### Una sola fuente por dato
Un dato (una URL, un nombre de proyecto) se escribe una vez en `src/content/` y se reutiliza. Si aparece copiado en dos sitios, se extrae.

### Contexto de animación con limpieza (GSAP)
Toda animación se crea con `useGSAP` (que envuelve `gsap.context`) y se revierte al desmontar el componente. Evita ScrollTriggers duplicados cuando React remonta en desarrollo.

## Se evitan a propósito

| Patrón / práctica | Por qué no |
|---|---|
| Backend propio, base de datos, login, panel de admin | Descartado: el sitio es solo frontend. El contenido se edita en `src/content/`. El plan anterior quedó en [archive/](archive/architecture-fullstack.md) |
| Microservicios | Una sola app, un solo puerto |
| Estado global / store (Redux, etc.) | No hay estado compartido complejo; el estado vive en el componente |
| Herencia de clases | Sin jerarquías que lo justifiquen; composición basta |
| Frameworks CSS de componentes (Bootstrap) | Ya se migró fuera; Tailwind + tokens cubre el caso |
| CSS-in-JS | Duplica la fuente de tokens y suma JS al bundle |
| Abstracciones "por si acaso" | Se generaliza al segundo caso real, no al primero |

import { gsap } from './gsap.ts';

/** Distancia desde el borde del botón a la que empieza a atraer al cursor. */
const REACH = 26;
/** Fracción de la distancia al cursor que se mueve el botón, y su tope en píxeles. */
const PULL = 0.4;
const MAX_OFFSET = 18;

/**
 * Los botones se acercan al cursor cuando pasa cerca de su borde y rebotan como un resorte al soltarlo.
 * Un solo oyente de `pointermove` para todos. Devuelve la función que lo deshace.
 */
export function attachMagneticButtons(buttons: readonly HTMLElement[]): () => void {
  const attracted = new Set<HTMLElement>();

  const onMove = (event: PointerEvent) => {
    for (const el of buttons) {
      // El rectángulo ya incluye el desplazamiento actual: se resta para medir contra la posición de reposo.
      const offsetX = Number(gsap.getProperty(el, 'x'));
      const offsetY = Number(gsap.getProperty(el, 'y'));
      const rect = el.getBoundingClientRect();
      const left = rect.left - offsetX;
      const right = rect.right - offsetX;
      const top = rect.top - offsetY;
      const bottom = rect.bottom - offsetY;

      const edgeX = Math.max(left - event.clientX, 0, event.clientX - right);
      const edgeY = Math.max(top - event.clientY, 0, event.clientY - bottom);

      if (Math.hypot(edgeX, edgeY) < REACH) {
        const dx = event.clientX - (left + right) / 2;
        const dy = event.clientY - (top + bottom) / 2;
        attracted.add(el);
        gsap.to(el, {
          x: gsap.utils.clamp(-MAX_OFFSET, MAX_OFFSET, dx * PULL),
          y: gsap.utils.clamp(-MAX_OFFSET, MAX_OFFSET, dy * PULL),
          duration: 0.35,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      } else if (attracted.delete(el)) {
        gsap.to(el, { x: 0, y: 0, duration: 1.1, ease: 'elastic.out(1, 0.35)', overwrite: 'auto' });
      }
    }
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  return () => {
    window.removeEventListener('pointermove', onMove);
    gsap.set(buttons, { clearProps: 'transform' });
  };
}

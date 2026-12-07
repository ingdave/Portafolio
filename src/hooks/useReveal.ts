import type { RefObject } from 'react';
import { gsap, useGSAP } from '../lib/gsap.ts';
import { MOTION_OK } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/**
 * Todo elemento con `data-reveal` sube y aparece al llegar a la pantalla (ScrollTrigger). Se marca en el
 * marcado de cada componente: así este hook no necesita conocer la estructura de las secciones.
 *
 * Vive dentro de `gsap.matchMedia`: con `prefers-reduced-motion: reduce` no se crea nada y la página se
 * ve completa desde el principio; si la preferencia cambia con la página abierta, GSAP deshace o crea las
 * animaciones solo.
 *
 * Solo anima `opacity` y la posición (nunca `visibility`): lo que aún no se reveló sigue en el árbol de
 * accesibilidad y se puede leer y enfocar sin hacer scroll. Al terminar limpia sus estilos en línea, para
 * que no pisen los `transform` de otros efectos.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const root = scope.current;
      if (!root || !ready) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        for (const element of root.querySelectorAll<HTMLElement>('[data-reveal]')) {
          gsap.from(element, {
            y: 36,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          });
        }
      });
    },
    { scope, dependencies: [ready] },
  );
}

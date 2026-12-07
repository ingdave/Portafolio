import type { RefObject } from 'react';
import { gsap, useGSAP } from '../lib/gsap.ts';
import { DESKTOP, MOTION_OK } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/**
 * Parallax de las imágenes: cada `[data-parallax]` dentro de `scope` se desplaza entre -10 % y +10 % de su
 * alto mientras su marco (`[data-parallax-frame]`) cruza la pantalla, sin pasar de lo que el marco recorta.
 * Solo en pantalla ancha y con movimiento permitido. La imagen ya viene ampliada por CSS (`.portrait img`)
 * para que el marco siempre quede lleno.
 */
export function useParallax(scope: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const root = scope.current;
      if (!root || !ready) return;

      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        for (const frame of root.querySelectorAll<HTMLElement>('[data-parallax-frame]')) {
          const image = frame.querySelector<HTMLElement>('[data-parallax]');
          if (!image) continue;
          gsap.fromTo(
            image,
            { yPercent: -10 },
            {
              yPercent: 10,
              ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        }
      });
    },
    { scope, dependencies: [ready] },
  );
}

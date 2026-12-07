import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.ts';
import { MOTION_OK } from '../lib/media.ts';
import { shape, SHAPE_A, SHAPE_B, SHAPE_C } from '../lib/shapes.ts';
import { useMotionReady } from './useMotionReady.ts';

const CIRCLE = shape([50, 50, 50, 50], [50, 50, 50, 50]);

/**
 * Animación de la foto del retrato (el elemento con `data-portrait-shape` dentro de `scope`):
 * 1. Entrada: al llegar a la pantalla es un círculo pequeño e inclinado que crece, se endereza y se transforma
 *    (un morph de los radios) en la forma A, con un rebote elástico; la foto se asienta desde un poco más grande.
 * 2. Después, mientras está en pantalla, la forma cambia despacio entre tres formas orgánicas (A, B y C) y
 *    «respira» (escala 1 a 1,025). Fuera de la pantalla se pausa.
 * Con `prefers-reduced-motion: reduce` no se crea nada: queda la forma A, quieta.
 *
 * Anima los radios de las esquinas (no solo `transform`), que obligan a repintar: es un solo elemento de 450 px
 * y se pausa al salir de la pantalla. Vive en su propia capa, aparte de `data-reveal` y `data-parallax`, para
 * que los `clearProps` y los desplazamientos de esos efectos no pisen estos estilos.
 */
export function usePortraitMorph(scope: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const container = scope.current;
      const portrait = container?.querySelector<HTMLElement>('[data-portrait-shape]');
      const image = portrait?.querySelector<HTMLElement>('img');
      if (!container || !portrait || !image || !ready) return;
      const frame = portrait.closest<HTMLElement>('[data-parallax-frame]') ?? portrait;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let idle: gsap.core.Timeline | undefined;
        let entered = false;
        let inView = false;
        // El bucle corre solo cuando ya entró y la foto está en pantalla.
        const sync = () => (entered && inView ? idle?.play() : idle?.pause());

        gsap
          .timeline({
            scrollTrigger: { trigger: frame, start: 'top 85%', once: true },
            onComplete: () => {
              entered = true;
              idle = gsap.timeline({ repeat: -1, defaults: { ease: 'sine.inOut', duration: 3.4 } });
              idle
                .to(portrait, { ...SHAPE_B, scale: 1.025 })
                .to(portrait, { ...SHAPE_C, scale: 1 })
                .to(portrait, { ...SHAPE_A, scale: 1.015 });
              sync();
            },
          })
          .fromTo(
            portrait,
            { ...CIRCLE, scale: 0.78, rotation: -8 },
            { ...SHAPE_A, scale: 1, rotation: 0, duration: 1.9, ease: 'elastic.out(1, 0.6)' },
          )
          .fromTo(image, { scale: 1.14 }, { scale: 1, duration: 1.5, ease: 'power3.out' }, 0);

        const visibility = ScrollTrigger.create({
          trigger: frame,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            inView = self.isActive;
            sync();
          },
        });

        return () => {
          visibility.kill();
          idle?.kill();
          gsap.killTweensOf([portrait, image]);
          gsap.set([portrait, image], { clearProps: 'all' });
        };
      });
    },
    { scope, dependencies: [ready] },
  );
}

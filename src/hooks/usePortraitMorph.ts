import type { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.ts';
import { MOTION_OK } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/** Una forma son los cuatro radios de las esquinas, cada uno «horizontal vertical» en %, en el orden de CSS. */
function shape(h: readonly [number, number, number, number], v: readonly [number, number, number, number]) {
  return {
    borderTopLeftRadius: `${h[0]}% ${v[0]}%`,
    borderTopRightRadius: `${h[1]}% ${v[1]}%`,
    borderBottomRightRadius: `${h[2]}% ${v[2]}%`,
    borderBottomLeftRadius: `${h[3]}% ${v[3]}%`,
  };
}

/*
 * La foto de origen es un círculo con el fondo del color de `ink`, así que el contenedor (que también es `ink`)
 * puede dejar de ser redondo sin que se note el borde de la foto. Reglas para que se vea bien:
 *  - Arriba los radios bajan de 50 %: ahí el fondo de la foto es liso y los rincones se rellenan sin costuras.
 *  - Abajo no bajan de 50 %: el borde lo marca la forma y no el círculo de la foto (que cortaría la camisa).
 *  - En cada lado, los dos radios suman 100 % o menos (si sumaran más, el navegador los reduciría solo).
 * La forma A es la misma que `--portrait-shape` en globals.css, que es lo que ve quien no tiene animaciones:
 * si cambias una, cambia la otra.
 */
const CIRCLE = shape([50, 50, 50, 50], [50, 50, 50, 50]);
const SHAPE_A = shape([30, 42, 50, 50], [32, 36, 60, 60]);
const SHAPE_B = shape([42, 30, 50, 50], [38, 28, 60, 56]);
const SHAPE_C = shape([26, 46, 50, 50], [30, 40, 54, 60]);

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

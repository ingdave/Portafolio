import type { RefObject } from 'react';
import { gsap, loadMorphSVG, ScrollTrigger, useGSAP } from '../lib/gsap.ts';
import { MOTION_OK } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/** La rueda en reposo, estirada hacia abajo y como cola que alcanza a la cabeza (todas son trazos verticales dentro del ratón). */
const WHEEL_REST = 'M13 6V8';
const WHEEL_STRETCH = 'M13 6V23';
const WHEEL_END = 'M13 21V23';
/** Opacidad de las flechas mientras esperan su turno. */
const CHEVRON_DIM = 0.3;
/** Altura del brinco, en píxeles. */
const HOP = 16;

/**
 * Señal de scroll del hero (el elemento con `data-scroll-cue` dentro de `scope`): entra con un fundido cuando
 * termina la pantalla de carga y, en bucle, hace tres cosas en orden: el dibujo entero brinca y rebota al
 * caer (se estira al subir y se aplasta al aterrizar), la rueda del ratón se estira hacia abajo y se encoge
 * (un morph de GSAP entre tres formas) y las dos flechas se encienden una tras otra apuntando hacia abajo.
 * El bucle se pausa cuando la señal sale de la pantalla. Con `prefers-reduced-motion: reduce` queda quieta y visible.
 *
 * MorphSVGPlugin se pide aparte (ver `loadMorphSVG`), así que la animación empieza unos milisegundos
 * después de la entrada; si el efecto se deshace antes de que llegue, no se crea nada.
 */
export function useScrollCue(scope: RefObject<HTMLElement | null>, ready: boolean) {
  const motionReady = useMotionReady();
  useGSAP(
    () => {
      const cue = scope.current?.querySelector<HTMLElement>('[data-scroll-cue]');
      const icon = cue?.querySelector<SVGSVGElement>('svg');
      const wheel = cue?.querySelector<SVGPathElement>('[data-cue-wheel]');
      if (!cue || !icon || !wheel || !ready || !motionReady) return;
      // En el marcado la flecha de abajo va primero; la lista se invierte para que se enciendan de arriba hacia abajo.
      const chevrons = gsap.utils.toArray<SVGPathElement>('[data-cue-chevron]', cue).reverse();

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let cancelled = false;
        let loop: gsap.core.Timeline | undefined;
        let visibility: ScrollTrigger | undefined;

        gsap.fromTo(cue, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: 'power3.out' });
        gsap.set(chevrons, { opacity: CHEVRON_DIM });

        void loadMorphSVG().then(() => {
          if (cancelled) return;
          loop = gsap.timeline({ repeat: -1, repeatDelay: 0.7, delay: 1.2 });
          loop
            // 1. El brinco: el dibujo se estira al subir, cae con rebotes (`bounce.out`) y se aplasta al aterrizar.
            .to(icon, { y: -HOP, scaleY: 1.08, scaleX: 0.94, duration: 0.24, ease: 'power2.out' }, 0)
            .to(icon, { y: 0, duration: 0.7, ease: 'bounce.out' }, 0.24)
            .to(icon, { scaleY: 1, scaleX: 1, duration: 0.2, ease: 'power1.in' }, 0.24)
            .to(icon, { scaleY: 0.9, scaleX: 1.08, duration: 0.07, ease: 'power1.out' }, 0.45)
            .to(icon, { scaleY: 1, scaleX: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' }, 0.52)
            // 2. La rueda: la cabeza baja y se estira...
            .to(wheel, { morphSVG: WHEEL_STRETCH, duration: 0.55, ease: 'power2.out' }, 0.7)
            // ...y la cola la alcanza mientras se apaga.
            .to(wheel, { morphSVG: WHEEL_END, duration: 0.5, ease: 'power2.in' }, 1.2)
            .to(wheel, { opacity: 0, duration: 0.2, ease: 'none' }, 1.5)
            // Vuelve a su sitio (ya invisible) y reaparece.
            .set(wheel, { morphSVG: WHEEL_REST }, 1.75)
            .to(wheel, { opacity: 1, duration: 0.25, ease: 'none' }, 1.8);
          // 3. Las flechas se encienden y bajan un poco, una tras otra, siguiendo a la rueda.
          chevrons.forEach((chevron, index) => {
            const start = 1.0 + index * 0.22;
            loop
              ?.to(chevron, { opacity: 1, y: 3, duration: 0.3, ease: 'power2.out' }, start)
              .to(chevron, { opacity: CHEVRON_DIM, y: 0, duration: 0.5, ease: 'power2.inOut' }, start + 0.3);
          });

          // Fuera de la pantalla no hace falta animar.
          visibility = ScrollTrigger.create({
            trigger: cue,
            start: 'top bottom',
            end: 'bottom top',
            onToggle: (self) => (self.isActive ? loop?.play() : loop?.pause()),
          });
        });

        return () => {
          cancelled = true;
          visibility?.kill();
          loop?.kill();
          gsap.killTweensOf([cue, icon, wheel, ...chevrons]);
          // Lo que escribió el morph, el brinco y la entrada: vuelve el dibujo original (visible y quieto).
          wheel.setAttribute('d', WHEEL_REST);
          gsap.set([cue, icon, wheel, ...chevrons], { clearProps: 'opacity,transform' });
        };
      });
    },
    { scope, dependencies: [ready, motionReady] },
  );
}

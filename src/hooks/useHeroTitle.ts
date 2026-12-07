import type { RefObject } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap.ts';
import { attachMagneticLetters } from '../lib/magneticLetters.ts';
import { FINE_POINTER, MOTION_OK } from '../lib/media.ts';

/**
 * Animación del título del hero (el elemento con `data-hero-title` dentro de `scope`):
 * 1. Entrada: las letras suben desde detrás de su línea, una tras otra, y al final sube entera la línea que
 *    se escribe sola (`data-hero-rise`). Espera a `ready` (a que termine la pantalla de carga) para empezar.
 * 2. Después, con un puntero preciso, las letras cercanas al cursor se acercan, se estiran y se inclinan.
 *
 * SplitText divide solo las líneas fijas (`data-hero-split`): la otra la reescribe React y no se puede tocar.
 * Es con `aria: 'none'` porque el marcado ya da el título en un texto para lectores de pantalla y les esconde
 * lo visible. Con `prefers-reduced-motion: reduce` no se divide nada.
 */
export function useHeroTitle(scope: RefObject<HTMLElement | null>, ready: boolean) {
  useGSAP(
    () => {
      const title = scope.current?.querySelector<HTMLElement>('[data-hero-title]');
      if (!title) return;

      const mm = gsap.matchMedia();
      // Con varias condiciones la función corre si se cumple alguna: `motion` la exige siempre y `fine` solo dice si además hay ratón.
      mm.add({ motion: MOTION_OK, fine: `${MOTION_OK} and ${FINE_POINTER}` }, (context) => {
        const split = SplitText.create(title.querySelectorAll('[data-hero-split]'), {
          type: 'chars',
          charsClass: 'char',
          aria: 'none',
        });
        const letters = [...split.chars] as HTMLElement[];
        const rising = [...letters, ...title.querySelectorAll<HTMLElement>('[data-hero-rise]')];
        let detach: (() => void) | undefined;

        // Escondidas bajo la máscara de su línea hasta que haya terminado la pantalla de carga.
        gsap.set(rising, { yPercent: 115 });

        if (ready) {
          gsap.to(rising, {
            yPercent: 0,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.022,
            clearProps: 'transform',
            onComplete: () => {
              // Con las letras ya en su sitio, la máscara se quita para que puedan estirarse sin recortarse.
              title.classList.add('is-settled');
              if (context.conditions?.fine) detach = attachMagneticLetters(letters, title);
            },
          });
        }

        return () => {
          detach?.();
          title.classList.remove('is-settled');
          split.revert();
        };
      });
    },
    { scope, dependencies: [ready], revertOnUpdate: true },
  );
}

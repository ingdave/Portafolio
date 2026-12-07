import type { RefObject } from 'react';
import { gsap, useGSAP } from '../lib/gsap.ts';
import { POINTER_EFFECTS } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

const SLIDE = { duration: 0.5, ease: 'power2.inOut' } as const;

/**
 * Vista previa que sigue al cursor sobre la lista de proyectos. Al pasar de una fila a otra, la imagen
 * anterior sale por arriba o por abajo (según se suba o se baje) y la nueva entra desde el lado contrario.
 *
 * Marcado que espera: `[data-project-row]` dentro de `list` y un `[data-follower-visual]` por fila, en el
 * mismo orden, dentro de `follower`. Solo corre con ratón, en pantalla ancha y con movimiento permitido
 * (`POINTER_EFFECTS`); fuera de ahí, cada fila muestra su logo en línea.
 */
export function useProjectFollower(list: RefObject<HTMLElement | null>, follower: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const listElement = list.current;
      const box = follower.current;
      if (!listElement || !box || !ready) return;

      const rows = Array.from(listElement.querySelectorAll<HTMLElement>('[data-project-row]'));
      const visuals = Array.from(box.querySelectorAll<HTMLElement>('[data-follower-visual]'));
      if (rows.length === 0 || rows.length !== visuals.length) return;

      const mm = gsap.matchMedia();
      mm.add(POINTER_EFFECTS, () => {
        gsap.set(box, { xPercent: -50, yPercent: -50, scale: 0.8, opacity: 0 });
        gsap.set(visuals, { yPercent: 100 });
        const moveX = gsap.quickTo(box, 'x', { duration: 0.6, ease: 'power3' });
        const moveY = gsap.quickTo(box, 'y', { duration: 0.6, ease: 'power3' });

        let current = -1;

        function show(index: number) {
          if (current === -1) {
            // Primera entrada: aparece la caja con su imagen ya puesta, sin deslizamiento.
            visuals.forEach((visual, i) => gsap.set(visual, { yPercent: i === index ? 0 : 100 }));
            gsap.to(box, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
          } else if (index !== current) {
            const forward = index > current;
            gsap.to(visuals[current], { yPercent: forward ? -100 : 100, ...SLIDE, overwrite: 'auto' });
            gsap.fromTo(visuals[index], { yPercent: forward ? 100 : -100 }, { yPercent: 0, ...SLIDE, overwrite: 'auto' });
          }
          current = index;
        }

        function hide() {
          current = -1;
          gsap.to(box, { opacity: 0, scale: 0.8, duration: 0.25, ease: 'power2.in', overwrite: 'auto' });
        }

        const onMove = (event: PointerEvent) => {
          if (current === -1) gsap.set(box, { x: event.clientX, y: event.clientY });
          moveX(event.clientX);
          moveY(event.clientY);
        };

        const removers = rows.map((row, index) => {
          const onEnter = (event: PointerEvent) => {
            if (event.pointerType === 'mouse' || event.pointerType === 'pen') show(index);
          };
          row.addEventListener('pointerenter', onEnter);
          return () => row.removeEventListener('pointerenter', onEnter);
        });
        listElement.addEventListener('pointermove', onMove, { passive: true });
        listElement.addEventListener('pointerleave', hide);

        return () => {
          for (const remove of removers) remove();
          listElement.removeEventListener('pointermove', onMove);
          listElement.removeEventListener('pointerleave', hide);
          gsap.killTweensOf([box, ...visuals]);
          gsap.set([box, ...visuals], { clearProps: 'all' });
        };
      });
    },
    { scope: list, dependencies: [ready] },
  );
}

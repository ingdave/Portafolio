import type { RefObject } from 'react';
import { gsap, useGSAP } from '../lib/gsap.ts';
import { attachMagneticButtons } from '../lib/magneticButtons.ts';
import { POINTER_EFFECTS } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/** Los elementos con `data-magnetic` dentro de `scope` se acercan al cursor cuando pasa cerca. Solo con ratón, en pantalla ancha y con movimiento permitido. */
export function useMagneticButtons(scope: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const root = scope.current;
      if (!root || !ready) return;

      const mm = gsap.matchMedia();
      mm.add(POINTER_EFFECTS, () => {
        const buttons = Array.from(root.querySelectorAll<HTMLElement>('[data-magnetic]'));
        if (buttons.length === 0) return;
        return attachMagneticButtons(buttons);
      });
    },
    { scope, dependencies: [ready] },
  );
}

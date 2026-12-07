import type { RefObject } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap.ts';
import { MOTION_OK } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/** Segundos que cada frase se queda quieta. */
const HOLD = 1.6;
/** Una letra fuera de la máscara: esperando abajo o ya ida por arriba, volteada como una paleta. */
const BELOW = { yPercent: 120, rotationX: -90 };
const ABOVE = { yPercent: -120, rotationX: 90 };

/**
 * Relevo de las frases (los `data-phase` de `data-phase-list`, dentro de `scope`): las letras de la que se va
 * suben y se voltean una tras otra, y las de la siguiente entran desde abajo con un pequeño rebote. Corre en
 * bucle y solo mientras está en pantalla. Con `prefers-reduced-motion: reduce` no se divide ni se mueve nada.
 */
export function usePhaseRotator(scope: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const list = scope.current?.querySelector<HTMLElement>('[data-phase-list]');
      if (!list || !ready) return;
      const phases = [...list.querySelectorAll<HTMLElement>('[data-phase]')];
      if (phases.length < 2) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // La lista ya está oculta a los lectores de pantalla: SplitText no necesita añadir etiquetas.
        const splits = phases.map((phase) => SplitText.create(phase, { type: 'chars', charsClass: 'char', aria: 'none' }));
        const letters = splits.map((split) => split.chars as HTMLElement[]);

        // El CSS deja ver solo la primera; a partir de aquí lo que esconde a las demás es la máscara.
        gsap.set(letters.slice(1).flat(), BELOW);
        gsap.set(phases, { opacity: 1 });

        const loop = gsap.timeline({ repeat: -1, paused: true });
        letters.forEach((current, index) => {
          const next = letters[(index + 1) % letters.length];
          loop
            .to(current, { ...ABOVE, duration: 0.45, ease: 'power3.in', stagger: 0.018 }, `+=${HOLD}`)
            .fromTo(
              next,
              BELOW,
              { yPercent: 0, rotationX: 0, duration: 0.7, ease: 'back.out(1.7)', stagger: 0.024, immediateRender: false },
              '-=0.2',
            );
        });

        const visibility = ScrollTrigger.create({
          trigger: list,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        });

        return () => {
          visibility.kill();
          loop.kill();
          gsap.set(phases, { clearProps: 'opacity' });
          splits.forEach((split) => split.revert());
        };
      });
    },
    { scope, dependencies: [ready] },
  );
}

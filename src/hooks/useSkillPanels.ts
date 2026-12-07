import type { RefObject } from 'react';
import { gsap, useGSAP } from '../lib/gsap.ts';
import { DESKTOP } from '../lib/media.ts';
import { useMotionReady } from './useMotionReady.ts';

/**
 * En pantalla ancha las habilidades son paneles en fila: el activo ocupa el doble que los demás y muestra
 * su lista; los otros solo muestran número y título. Se activa un panel con el ratón (hover), con un toque
 * o con el teclado (foco). En pantallas estrechas no hace nada: los paneles se apilan y se ven completos.
 *
 * Marcado que espera dentro de `grid`: `[data-skill-panel]` con un `[data-skill-list]` dentro.
 * La lista de un panel inactivo solo se atenúa (no se oculta con `visibility`), para que siga en el árbol
 * de accesibilidad y se pueda alcanzar con Tab: al recibir el foco, el panel se activa.
 * Con `prefers-reduced-motion: reduce` el cambio es instantáneo.
 */
export function useSkillPanels(grid: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  useGSAP(
    () => {
      const root = grid.current;
      if (!root || !ready) return;

      const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-skill-panel]'));
      const lists = panels.map((panel) => panel.querySelector<HTMLElement>('[data-skill-list]'));
      if (panels.length < 2) return;

      // Reparte el ancho: el activo vale 2 partes y cada uno de los demás 1.
      const share = 100 / (panels.length + 1);
      const columns = panels.map((_, active) => panels.map((__, i) => `${i === active ? share * 2 : share}%`).join(' '));

      const mm = gsap.matchMedia();
      mm.add({ desktop: DESKTOP, reduce: '(prefers-reduced-motion: reduce)' }, (context) => {
        if (!context.conditions?.desktop) return;
        const instant = Boolean(context.conditions.reduce);

        let active = 0;
        gsap.set(root, { gridTemplateColumns: columns[0] });
        lists.forEach((list, i) => {
          if (list) gsap.set(list, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 12, pointerEvents: i === 0 ? 'auto' : 'none' });
        });

        function activate(index: number) {
          if (index === active) return;
          active = index;

          gsap.to(root, { gridTemplateColumns: columns[index], duration: instant ? 0 : 0.7, ease: 'power3.inOut', overwrite: 'auto' });
          lists.forEach((list, i) => {
            if (!list) return;
            const on = i === index;
            gsap.to(list, {
              opacity: on ? 1 : 0,
              y: on ? 0 : 12,
              pointerEvents: on ? 'auto' : 'none',
              duration: instant ? 0 : on ? 0.45 : 0.2,
              delay: instant ? 0 : on ? 0.25 : 0,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          });
        }

        const removers = panels.map((panel, index) => {
          const onEnter = (event: PointerEvent) => {
            if (event.pointerType === 'mouse') activate(index);
          };
          const onActivate = () => activate(index);
          panel.addEventListener('pointerenter', onEnter);
          panel.addEventListener('click', onActivate);
          panel.addEventListener('focusin', onActivate);
          return () => {
            panel.removeEventListener('pointerenter', onEnter);
            panel.removeEventListener('click', onActivate);
            panel.removeEventListener('focusin', onActivate);
          };
        });

        return () => {
          for (const remove of removers) remove();
          gsap.killTweensOf([root, ...lists]);
          gsap.set([root, ...lists], { clearProps: 'gridTemplateColumns,opacity,transform,pointerEvents' });
        };
      });
    },
    { scope: grid, dependencies: [ready] },
  );
}

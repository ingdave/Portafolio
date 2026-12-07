import { useEffect, useRef } from 'react';
import { useMotionReady } from '../../hooks/useMotionReady.ts';
import { FINE_POINTER, MOTION_OK } from '../../lib/media.ts';

/** Qué tan rápido alcanza el punto al cursor por fotograma: más bajo, más retraso. */
const FOLLOW = 0.14;

/**
 * Un punto que sigue al cursor con retraso. Solo existe con ratón y con movimiento permitido: en
 * pantallas táctiles o con `prefers-reduced-motion: reduce` no se activa. Crece sobre enlaces y botones
 * y se esconde sobre lo que lleve `data-cursor-hide` (la lista de proyectos tiene su propia vista previa).
 * Es decorativo y no intercepta clics; el cursor del sistema sigue visible.
 */
export function CursorDot() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ready = useMotionReady();

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot || !ready) return;
    const media = window.matchMedia(`${FINE_POINTER} and ${MOTION_OK}`);
    if (!media.matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let shown = false;

    const render = () => {
      x += (targetX - x) * FOLLOW;
      y += (targetY - y) * FOLLOW;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const moving = Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1;
      frame = moving ? requestAnimationFrame(render) : 0;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!shown) {
        x = targetX;
        y = targetY;
        dot.style.visibility = 'visible';
        dot.style.opacity = '1';
        shown = true;
      }
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      dot.classList.toggle('is-link', Boolean(target?.closest('a, button')));
      dot.classList.toggle('is-hidden', Boolean(target?.closest('[data-cursor-hide]')));
    };
    const hide = () => {
      shown = false;
      dot.style.opacity = '0';
    };
    const onVisibility = () => {
      if (document.hidden) hide();
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', hide);
      document.removeEventListener('visibilitychange', onVisibility);
      dot.removeAttribute('style');
    };
  }, [ready]);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}

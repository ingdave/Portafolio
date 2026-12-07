import Lenis from 'lenis';
import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap.ts';
import { useMotionReady } from './useMotionReady.ts';
import { usePrefersReducedMotion } from './usePrefersReducedMotion.ts';

/**
 * Scroll suave con Lenis. Lenis solo suaviza la posición del scroll nativo (no lo reemplaza), así que
 * el menú fijo, las anclas y el scrollspy siguen funcionando igual; las anclas `#id` las resuelve el
 * propio Lenis (`anchors: true`).
 *
 * Va enganchado al reloj de GSAP para que ScrollTrigger lea siempre la misma posición. Con
 * `prefers-reduced-motion: reduce` no se crea y el navegador salta directo a las anclas; si la
 * preferencia cambia con la página abierta, se crea o se destruye solo.
 */
export function useSmoothScroll() {
  const reducedMotion = usePrefersReducedMotion();
  const ready = useMotionReady();

  useEffect(() => {
    if (reducedMotion || !ready) return;

    const lenis = new Lenis({ duration: 1.2, anchors: true });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, [reducedMotion, ready]);
}

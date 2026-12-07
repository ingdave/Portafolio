import { useEffect } from 'react';

/** Tiempo sin scroll tras el cual la barra de desplazamiento vuelve a su aspecto tenue, en milisegundos. */
const IDLE_MS = 900;

/**
 * Marca `<html>` con la clase `is-scrolling` mientras la página se desplaza y la quita `IDLE_MS` después del
 * último movimiento. El CSS la usa para oscurecer y engordar la barra de desplazamiento (ver globals.css).
 * No toca el scroll: solo escucha el evento (pasivo), así que sirve igual con Lenis que sin él.
 */
export function useScrollbarActivity() {
  useEffect(() => {
    const html = document.documentElement;
    let timer = 0;
    const onScroll = () => {
      html.classList.add('is-scrolling');
      window.clearTimeout(timer);
      timer = window.setTimeout(() => html.classList.remove('is-scrolling'), IDLE_MS);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
      html.classList.remove('is-scrolling');
    };
  }, []);
}

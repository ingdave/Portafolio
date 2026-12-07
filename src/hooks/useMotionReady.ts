import { createContext, useContext, useEffect, useState } from 'react';

/**
 * `true` cuando ya se pintó el primer fotograma. Los efectos que no hacen falta para ese primer pintado
 * (reveals con ScrollTrigger, parallax, paneles, vista previa de proyectos, botones magnéticos, scroll
 * suave y cursor) esperan a esta señal: así la pantalla de carga y el título aparecen sin que el
 * navegador tenga que montar antes decenas de animaciones, que en un móvil lento tardan varios cientos
 * de milisegundos. El título del hero y la pantalla de carga no esperan: son lo primero que se ve.
 */
export const MotionReadyContext = createContext(false);

export function useMotionReady(): boolean {
  return useContext(MotionReadyContext);
}

/** Pasa a `true` después del primer pintado: un fotograma para que se pinte y un turno más para ceder el hilo. */
export function useAfterFirstPaint(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timeout = 0;
    const frame = requestAnimationFrame(() => {
      timeout = window.setTimeout(() => setReady(true), 0);
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, []);

  return ready;
}

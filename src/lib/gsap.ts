import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Registro único de los plugins: el resto del código importa de aquí y nunca de 'gsap'.
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

let morphSVG: Promise<void> | undefined;

/**
 * Pide y registra MorphSVGPlugin (el que transforma una forma SVG en otra) la primera vez que alguien lo necesita.
 * Solo lo usa la señal de scroll, que espera a que se pinte el primer fotograma: cargarlo aparte (un archivo
 * propio, ~10 KB comprimidos) evita engordar el JavaScript con el que arranca la página.
 */
export function loadMorphSVG(): Promise<void> {
  morphSVG ??= import('gsap/MorphSVGPlugin').then(({ MorphSVGPlugin }) => {
    gsap.registerPlugin(MorphSVGPlugin);
  });
  return morphSVG;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };

/** Fases de la pantalla de carga: `loading` mientras cubre la página, `revealing` mientras sube el telón y `done` cuando ya no existe. */
export type IntroPhase = 'loading' | 'revealing' | 'done';

const STORAGE_KEY = 'portfolio-intro-played';

/**
 * La pantalla de carga solo se ve en la primera visita de cada sesión y nunca con `prefers-reduced-motion:
 * reduce`. Si el navegador no deja usar `sessionStorage` (modo privado estricto), se muestra siempre.
 */
export function shouldPlayIntro(): boolean {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(STORAGE_KEY) === null;
  } catch {
    return true;
  }
}

export function markIntroPlayed(): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Sin almacenamiento no hay nada que recordar.
  }
}

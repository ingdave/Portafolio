import { gsap } from './gsap.ts';

interface Options {
  /** Alcance del cursor, en píxeles. */
  radius: number;
  /** Fracción de la distancia al cursor que la letra se acerca a él. */
  pull: number;
  /** Cuánto se estira en vertical la letra más cercana (0,4 = 40 %). */
  stretch: number;
  /** Cuánto se aprieta en horizontal la letra más cercana. */
  squash: number;
  /** Giro máximo, en grados. */
  tilt: number;
  /** Cuán rápido decae el efecto al alejarse (más alto = más concentrado en el cursor). */
  falloff: number;
}

const DEFAULTS: Options = { radius: 190, pull: 0.2, stretch: 0.42, squash: 0.26, tilt: 9, falloff: 1.5 };

/** Qué tan rápido alcanza cada letra su destino por fotograma: más bajo, más blando. */
const EASE = 0.16;

interface Letter {
  el: HTMLElement;
  /** Centro de la letra en reposo, en coordenadas de la página. */
  cx: number;
  cy: number;
  x: number;
  y: number;
  sx: number;
  sy: number;
  rot: number;
  setX: (v: number) => void;
  setY: (v: number) => void;
  setSx: (v: number) => void;
  setSy: (v: number) => void;
  setRot: (v: number) => void;
}

/**
 * Las letras cercanas al cursor se acercan a él, se estiran y se inclinan; al alejarlo vuelven solas.
 * Solo escribe `transform` (con GSAP, para compartir el mismo estado que cualquier otra animación de la
 * letra) y solo mientras algo se mueve: en reposo no hay bucle. Devuelve la función que lo deshace.
 */
export function attachMagneticLetters(letters: readonly HTMLElement[], host: HTMLElement, partial: Partial<Options> = {}): () => void {
  const o = { ...DEFAULTS, ...partial };
  const state: Letter[] = letters.map((el) => ({
    el,
    cx: 0,
    cy: 0,
    x: 0,
    y: 0,
    sx: 1,
    sy: 1,
    rot: 0,
    setX: gsap.quickSetter(el, 'x', 'px') as (v: number) => void,
    setY: gsap.quickSetter(el, 'y', 'px') as (v: number) => void,
    setSx: gsap.quickSetter(el, 'scaleX') as (v: number) => void,
    setSy: gsap.quickSetter(el, 'scaleY') as (v: number) => void,
    setRot: gsap.quickSetter(el, 'rotation', 'deg') as (v: number) => void,
  }));

  // Posición del cursor en la ventana; fuera de ella, muy lejos para que nada lo sienta.
  let px = -9999;
  let py = -9999;
  let frame = 0;

  /** Mide los centros con las letras en reposo (se llama cuando no hay nada movido). */
  function measure() {
    for (const s of state) {
      const rect = s.el.getBoundingClientRect();
      s.cx = rect.left + rect.width / 2 + window.scrollX - s.x;
      s.cy = rect.top + rect.height / 2 + window.scrollY - s.y;
    }
  }

  function render() {
    let moving = false;
    for (const s of state) {
      const dx = px - (s.cx - window.scrollX);
      const dy = py - (s.cy - window.scrollY);
      const distance = Math.hypot(dx, dy);
      const k = distance < o.radius ? (1 - distance / o.radius) ** o.falloff : 0;

      const targetX = dx * o.pull * k;
      const targetY = dy * o.pull * k;
      const targetSy = 1 + o.stretch * k;
      const targetSx = 1 - o.squash * k;
      const targetRot = Math.max(-1, Math.min(1, dx / o.radius)) * o.tilt * k;

      s.x += (targetX - s.x) * EASE;
      s.y += (targetY - s.y) * EASE;
      s.sx += (targetSx - s.sx) * EASE;
      s.sy += (targetSy - s.sy) * EASE;
      s.rot += (targetRot - s.rot) * EASE;

      s.setX(s.x);
      s.setY(s.y);
      s.setSx(s.sx);
      s.setSy(s.sy);
      s.setRot(s.rot);

      if (
        Math.abs(targetX - s.x) > 0.05 ||
        Math.abs(targetY - s.y) > 0.05 ||
        Math.abs(targetSy - s.sy) > 0.002 ||
        Math.abs(targetRot - s.rot) > 0.05
      ) {
        moving = true;
      }
    }
    frame = moving ? requestAnimationFrame(render) : 0;
  }

  const wake = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  const onMove = (event: PointerEvent) => {
    px = event.clientX;
    py = event.clientY;
    wake();
  };
  const onLeave = () => {
    px = -9999;
    py = -9999;
    wake();
  };

  measure();
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('scroll', wake, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  const observer = new ResizeObserver(() => {
    if (!frame) measure();
  });
  observer.observe(host);
  // La fuente web cambia el ancho de las letras al cargar: hay que medir de nuevo.
  void document.fonts.ready.then(() => {
    if (!frame) measure();
  });

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('scroll', wake);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    observer.disconnect();
    // Si SplitText ya revirtió las letras (vaciando su lista) no hay nada que limpiar.
    const attached = letters.filter((letter) => letter.isConnected);
    if (attached.length > 0) gsap.set(attached, { clearProps: 'transform' });
  };
}

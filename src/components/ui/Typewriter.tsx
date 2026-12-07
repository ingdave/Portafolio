import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.ts';

const TYPE_MS = 100;
const ERASE_MS = 50;
const HOLD_MS = 2000;
const GAP_MS = 500;
/** El primer rol aguanta más: antes de borrarlo, el título todavía está entrando. */
const FIRST_HOLD_MS = 3500;

const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Prefijo común hasta el último espacio: de «Programador Java» a «Programador JavaScript» conserva «Programador ». */
function sharedPrefix(a: string, b: string): string {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const cut = a.slice(0, i).lastIndexOf(' ');
  return cut === -1 ? '' : a.slice(0, cut + 1);
}

interface TypewriterProps {
  roles: readonly string[];
  /** No empieza a borrar hasta que sea `true` (cuando termina la pantalla de carga). */
  start: boolean;
}

/**
 * Rota los roles escribiéndolos y borrándolos. El primero es el valor inicial,
 * así que el texto se lee aunque la animación no corra, y con
 * `prefers-reduced-motion` (o con un solo rol) se queda quieto en ese primero.
 * Hereda la letra de donde se ponga; va dentro de `.hero-type-line` (globals.css).
 */
export function Typewriter({ roles, start }: TypewriterProps) {
  const reducedMotion = usePrefersReducedMotion();
  const first = roles[0] ?? '';

  if (reducedMotion || roles.length < 2) {
    return <FittedRole text={first} target={first} />;
  }
  return <AnimatedRole roles={roles} start={start} />;
}

/** Aparte del anterior para que, si cambia la preferencia, la animación arranque limpia desde el primer rol. */
function AnimatedRole({ roles, start }: TypewriterProps) {
  // `target` es el rol que se está escribiendo o mostrando: de su ancho completo sale el tamaño de la letra.
  const [{ text, target }, setRole] = useState({ text: roles[0] ?? '', target: roles[0] ?? '' });

  useEffect(() => {
    if (!start) return;
    // `active` corta el bucle al desmontar: cada setRole va justo después de comprobarlo.
    let active = true;

    async function play() {
      let index = 0;
      await pause(FIRST_HOLD_MS);

      while (active) {
        const current = roles[index];
        const next = roles[(index + 1) % roles.length];
        const keep = sharedPrefix(current, next).length;

        for (let length = current.length - 1; length >= keep && active; length--) {
          setRole({ text: current.slice(0, length), target: current });
          await pause(ERASE_MS);
        }
        // El tamaño cambia aquí, en la pausa y con solo el prefijo a la vista.
        if (active) setRole({ text: next.slice(0, keep), target: next });
        await pause(GAP_MS);
        for (let length = keep + 1; length <= next.length && active; length++) {
          setRole({ text: next.slice(0, length), target: next });
          await pause(TYPE_MS);
        }
        await pause(HOLD_MS);

        index = (index + 1) % roles.length;
      }
    }

    void play();
    return () => {
      active = false;
    };
  }, [roles, start]);

  return <FittedRole text={text} target={target} />;
}

/**
 * Pinta lo escrito y deja en `--role-em` cuánto mide, en em, el rol completo. Con eso el CSS reduce la letra
 * solo en los roles que no caben en una línea; los demás van al tamaño del título.
 */
function FittedRole({ text, target }: { text: string; target: string }) {
  const sizerRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const sizer = sizerRef.current;
      if (!sizer) return;
      const em = sizer.offsetWidth / parseFloat(getComputedStyle(sizer).fontSize);
      sizer.parentElement?.style.setProperty('--role-em', em.toFixed(3));
    };
    measure();
    // La fuente web cambia el ancho al cargar: hay que medir de nuevo.
    void document.fonts.ready.then(measure);
  }, [target]);

  return (
    <>
      <span ref={sizerRef} className="hero-type-sizer">
        {target}
      </span>
      <span className="hero-type">{text}</span>
    </>
  );
}

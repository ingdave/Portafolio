import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion.ts';

const TYPE_MS = 100;
const ERASE_MS = 50;
const HOLD_MS = 2000;
const GAP_MS = 500;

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
  className?: string;
}

/**
 * Rota los roles escribiéndolos y borrándolos. El primero es el valor inicial,
 * así que el texto se lee aunque la animación no corra, y con
 * `prefers-reduced-motion` (o con un solo rol) se queda quieto en ese primero.
 */
export function Typewriter({ roles, className }: TypewriterProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion || roles.length < 2) {
    return <p className={className}>{roles[0]}</p>;
  }
  return <AnimatedRole roles={roles} className={className} />;
}

/** Aparte del anterior para que, si cambia la preferencia, la animación arranque limpia desde el primer rol. */
function AnimatedRole({ roles, className }: TypewriterProps) {
  const [text, setText] = useState(roles[0] ?? '');

  useEffect(() => {
    // `active` corta el bucle al desmontar: cada setText va justo después de comprobarlo.
    let active = true;

    async function play() {
      let index = 0;
      await pause(HOLD_MS);

      while (active) {
        const current = roles[index];
        const next = roles[(index + 1) % roles.length];
        const keep = sharedPrefix(current, next).length;

        for (let length = current.length - 1; length >= keep && active; length--) {
          setText(current.slice(0, length));
          await pause(ERASE_MS);
        }
        await pause(GAP_MS);
        for (let length = keep + 1; length <= next.length && active; length++) {
          setText(next.slice(0, length));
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
  }, [roles]);

  return <p className={className}>{text}</p>;
}

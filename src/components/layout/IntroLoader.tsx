import { useRef } from 'react';
import { PROJECTS } from '../../content/projects.ts';
import { PROFILE } from '../../content/social.ts';
import { gsap, useGSAP } from '../../lib/gsap.ts';
import { BrandName } from '../ui/BrandName.tsx';
import { markIntroPlayed } from '../../lib/intro.ts';
import { SHAPES } from '../../lib/shapes.ts';

/** Inclinación de cada tarjeta de la pila, en grados. La última (la foto) queda derecha, encima de las demás. */
const TILTS = [-9, 6, -4, 0] as const;
const tilt = (index: number) => TILTS[index % TILTS.length];

/** Dónde se asoma cada logo alrededor de la foto (izquierda, derecha y arriba), en % de su propio tamaño. */
const SPREAD = [
  { xPercent: -80, yPercent: -6, rotation: -8 },
  { xPercent: 80, yPercent: -6, rotation: 8 },
  { xPercent: 0, yPercent: -80, rotation: 0 },
] as const;
const SPREAD_SCALE = 0.66;
/** Segundos que los logos se quedan a la vista antes de recogerse: es lo que más cambia la duración total. */
const HOLD = 0.5;
/** Segundos que tarda una forma en convertirse en la siguiente. */
const MORPH = 0.8;

interface IntroLoaderProps {
  /** Se llama cuando empieza a subir el telón: el hero ya puede animarse debajo. */
  onReveal: () => void;
  /** Se llama cuando termina todo y la pantalla de carga se puede quitar. */
  onDone: () => void;
}

/**
 * Pantalla de carga de la primera visita: una pila (los logos de los proyectos y tu foto) se abre alrededor
 * de la foto, se recoge, cae y el telón oscuro sube dejando ver el hero. Cada pieza tiene una de las formas
 * orgánicas del retrato y va cambiando de una a otra (morph). Las piezas son visibles desde el primer
 * fotograma (solo se mueven y crecen, sin aparecer desde la transparencia) y la foto ni se mueve ni crece
 * al entrar: así cuenta para el LCP desde su primer pintado. Dura unos tres segundos y bloquea el scroll
 * solo mientras corre. Es decorativa: se esconde a los lectores de pantalla.
 */
export function IntroLoader({ onReveal, onDone }: IntroLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const cards = gsap.utils.toArray<HTMLElement>('.loader-card', root);
      const last = cards.length - 1;
      const logos = cards.slice(0, last);
      const spread = (index: number) => SPREAD[index % SPREAD.length];
      const html = document.documentElement;
      html.classList.add('is-loading');

      // Morph: cada pieza empieza en una forma distinta y pasa por las demás mientras dure la carga.
      cards.forEach((card, index) => {
        // Siempre una copia: GSAP escribe dentro del objeto que recibe, y estas formas las comparte el retrato.
        const next = (step: number) => ({ ...SHAPES[(index + step) % SHAPES.length] });
        gsap.set(card, next(0));
        gsap
          .timeline({ repeat: -1, defaults: { duration: MORPH, ease: 'sine.inOut' } })
          .to(card, next(1))
          .to(card, next(2))
          .to(card, next(0));
      });

      const timeline = gsap.timeline({
        onComplete: () => {
          html.classList.remove('is-loading');
          markIntroPlayed();
          onDone();
        },
      });

      timeline
        .fromTo(
          cards,
          // La foto (la última tarjeta) es el ancla: entra ya quieta y a su tamaño final, y solo las demás
          // salen de abajo y crecen. Si la foto se moviera o creciera al entrar, el navegador tomaría como
          // «elemento más grande» el instante en que termina de asentarse, no su primer pintado.
          {
            scale: (index: number) => (index === last ? 1 : 0.6),
            y: (index: number) => (index === last ? 0 : 24),
            rotation: (index: number) => tilt(index) * 3,
          },
          {
            scale: 1,
            y: 0,
            // La pila queda abierta en abanico: cada tarjeta se asoma por debajo de la de encima.
            rotation: (index: number) => tilt(index),
            duration: 0.5,
            // La foto (la última del marcado) es la primera en asentarse: es lo que más pesa en la primera pantalla.
            stagger: { each: 0.07, from: 'end' },
            ease: 'back.out(1.8)',
          },
        )
        // Los logos salen de detrás de la foto para que se vean enteros.
        .to(
          logos,
          {
            xPercent: (index: number) => spread(index).xPercent,
            yPercent: (index: number) => spread(index).yPercent,
            rotation: (index: number) => spread(index).rotation,
            scale: SPREAD_SCALE,
            duration: 0.6,
            stagger: 0.08,
            ease: 'back.out(1.5)',
          },
          '-=0.15',
        )
        // Se recogen de nuevo en la pila...
        .to(
          logos,
          { xPercent: 0, yPercent: 0, rotation: (index: number) => tilt(index), scale: 1, duration: 0.4, ease: 'power3.inOut' },
          `+=${HOLD}`,
        )
        // ...y todo cae.
        .to(
          cards,
          {
            yPercent: 135,
            rotation: (index: number) => tilt(index) * 1.5,
            duration: 0.4,
            stagger: { each: 0.04, from: 'end' },
            ease: 'power3.in',
          },
          '+=0.05',
        )
        .to(root, { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, '-=0.25')
        .call(onReveal, [], '<+=0.15');

      return () => html.classList.remove('is-loading');
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="intro-loader" aria-hidden="true">
      <div className="loader-stack">
        {PROJECTS.map((project) => (
          <div key={project.id} className="loader-card loader-card--logo">
            <img src={project.logo.src} alt="" width={project.logo.width} height={project.logo.height} />
          </div>
        ))}
        <div className="loader-card">
          <img src={PROFILE.src} alt="" width={PROFILE.width} height={PROFILE.height} />
        </div>
      </div>
      <p className="loader-wordmark">
        <BrandName />
      </p>
    </div>
  );
}

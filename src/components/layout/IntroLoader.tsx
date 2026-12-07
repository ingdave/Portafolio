import { useRef } from 'react';
import { PROJECTS } from '../../content/projects.ts';
import { PROFILE } from '../../content/social.ts';
import { gsap, useGSAP } from '../../lib/gsap.ts';
import { BrandName } from '../ui/BrandName.tsx';
import { markIntroPlayed } from '../../lib/intro.ts';

/** Inclinación de cada tarjeta de la pila, en grados. La última (la foto) queda derecha, encima de las demás. */
const TILTS = [-9, 6, -4, 0] as const;
const tilt = (index: number) => TILTS[index % TILTS.length];

interface IntroLoaderProps {
  /** Se llama cuando empieza a subir el telón: el hero ya puede animarse debajo. */
  onReveal: () => void;
  /** Se llama cuando termina todo y la pantalla de carga se puede quitar. */
  onDone: () => void;
}

/**
 * Pantalla de carga de la primera visita: una pila de tarjetas (los logos de los proyectos y tu foto)
 * se asienta, cae y el telón oscuro sube dejando ver el hero. Las tarjetas son visibles desde el primer
 * fotograma (solo se mueven y crecen, sin aparecer desde la transparencia) y la foto ni siquiera se mueve
 * al entrar: es el elemento más grande de la primera pantalla y así cuenta como LCP desde su primer
 * pintado. Dura poco más de un segundo y bloquea el scroll solo mientras corre. Es decorativa: se esconde a los lectores de pantalla.
 */
export function IntroLoader({ onReveal, onDone }: IntroLoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const cards = gsap.utils.toArray<HTMLElement>('.loader-card', root);
      const last = cards.length - 1;
      const html = document.documentElement;
      html.classList.add('is-loading');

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
            duration: 0.32,
            // La foto (la última del marcado) es la primera en asentarse: es lo que más pesa en la primera pantalla.
            stagger: { each: 0.04, from: 'end' },
            ease: 'back.out(1.8)',
          },
        )
        .to(
          cards,
          {
            yPercent: 135,
            rotation: (index: number) => tilt(index) * 1.5,
            duration: 0.3,
            stagger: { each: 0.035, from: 'end' },
            ease: 'power3.in',
          },
          '+=0.05',
        )
        .to(root, { yPercent: -100, duration: 0.5, ease: 'power4.inOut' }, '-=0.2')
        .call(onReveal, [], '<+=0.1');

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

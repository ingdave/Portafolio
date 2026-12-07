import { Fragment, useRef } from 'react';
import { PhaseRotator } from '../ui/PhaseRotator.tsx';
import { ScrollCue } from '../ui/ScrollCue.tsx';
import { Typewriter } from '../ui/Typewriter.tsx';
import { ABOUT } from '../../content/about.ts';
import { SECTION_ID } from '../../content/navigation.ts';
import { ROLES } from '../../content/roles.ts';
import { PROFILE } from '../../content/social.ts';
import { useHeroTitle } from '../../hooks/useHeroTitle.ts';
import { useParallax } from '../../hooks/useParallax.ts';
import { usePhaseRotator } from '../../hooks/usePhaseRotator.ts';
import { usePortraitMorph } from '../../hooks/usePortraitMorph.ts';
import { useScrollCue } from '../../hooks/useScrollCue.ts';

const TITLE_ID = `${SECTION_ID.about}-titulo`;
/** Destino de la señal de scroll: la presentación, justo debajo del hero (no es una sección del menú). */
const INTRO_ID = 'presentacion';

/** El hero con el título a pantalla completa y, debajo, la presentación con el retrato. */
export function AboutSection({ introReady }: { introReady: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroTitle(sectionRef, introReady);
  useParallax(sectionRef);
  usePortraitMorph(sectionRef);
  usePhaseRotator(sectionRef);
  useScrollCue(sectionRef, introReady);

  return (
    <section id={SECTION_ID.about} ref={sectionRef} aria-labelledby={TITLE_ID}>
      <div className="hero">
        <h1 id={TITLE_ID} data-hero-title className="hero-title page-width type-display">
          {/* El nombre del título no cambia mientras se escribe: los lectores de pantalla reciben este texto. */}
          <span className="sr-only">{[...ABOUT.headline, ROLES[0]].join(' ')}</span>
          <span className="block" aria-hidden="true">
            {ABOUT.headline.map((line) => (
              <Fragment key={line}>
                <span className="hero-line" data-hero-split>
                  {line}
                </span>{' '}
              </Fragment>
            ))}
            <span className="hero-line hero-type-line">
              <span className="block" data-hero-rise>
                <Typewriter roles={ROLES} start={introReady} />
              </span>
            </span>
          </span>
        </h1>
        <a href={`#${SECTION_ID.contact}`} className="btn hero-cta" data-magnetic>
          Hablemos
        </a>
        <ScrollCue href={`#${INTRO_ID}`} />
      </div>

      <div id={INTRO_ID} className="intro">
        {/* El orden del marcado es el de móvil y tablet (saludo, foto, texto); en escritorio `.intro-grid` pone
            la foto en la columna derecha. */}
        <div className="page-width intro-grid">
          <p className="intro-greeting type-heading" data-reveal>
            {ABOUT.greeting}
          </p>
          {/* Cuatro capas para que sus efectos no se pisen: la celda (marco del parallax), la que flota con el
              scroll, el retrato que aparece (reveal) y la forma que cambia (morph). La foto se muestra entera. */}
          <div className="intro-portrait" data-parallax-frame>
            <div data-parallax>
              <div className="portrait" data-reveal>
                <div className="portrait-shape" data-portrait-shape>
                  <img
                    src={PROFILE.src}
                    alt={PROFILE.alt}
                    width={PROFILE.width}
                    height={PROFILE.height}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="intro-body" data-reveal>
            <p className="intro-summary type-lead max-w-xl">{ABOUT.summary}</p>
            {/* Todavía sin enlace: cuando haya un archivo, se vuelve un <a href download>. */}
            <button type="button" className="btn mt-10" data-magnetic>
              Descargar Currículum
            </button>
            <PhaseRotator phases={ABOUT.phases} className="mt-12" />
          </div>
        </div>
      </div>
    </section>
  );
}

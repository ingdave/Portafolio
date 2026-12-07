import { Fragment, useRef } from 'react';
import { ExternalLink } from '../ui/ExternalLink.tsx';
import { Typewriter } from '../ui/Typewriter.tsx';
import { ABOUT } from '../../content/about.ts';
import { SECTION_ID } from '../../content/navigation.ts';
import { ROLES } from '../../content/roles.ts';
import { PROFILE, RESUME_URL } from '../../content/social.ts';
import { useHeroTitle } from '../../hooks/useHeroTitle.ts';
import { useParallax } from '../../hooks/useParallax.ts';

const TITLE_ID = `${SECTION_ID.about}-titulo`;

/** El hero con el título a pantalla completa y, debajo, la presentación con el retrato. */
export function AboutSection({ introReady }: { introReady: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  useHeroTitle(sectionRef, introReady);
  useParallax(sectionRef);

  return (
    <section id={SECTION_ID.about} ref={sectionRef} aria-labelledby={TITLE_ID}>
      <div className="hero">
        <h1 id={TITLE_ID} data-hero-title className="hero-title page-width type-display">
          {ABOUT.headline.map((line, index) => (
            <Fragment key={line}>
              {index > 0 && ' '}
              <span className="hero-line">{line}</span>
            </Fragment>
          ))}
        </h1>
        <a href={`#${SECTION_ID.contact}`} className="btn hero-cta" data-magnetic>
          Hablemos
        </a>
      </div>

      <div className="intro">
        <div className="page-width intro-grid">
          <div data-reveal>
            <p className="type-heading">{ABOUT.greeting}</p>
            <Typewriter roles={ROLES} className="type-lead mt-2 min-h-[1.4em] text-muted" />
            <p className="type-lead mt-10 max-w-xl">{ABOUT.summary}</p>
            <ExternalLink href={RESUME_URL} className="btn mt-10" data-magnetic>
              Ver currículum
            </ExternalLink>
          </div>
          <div className="portrait" data-parallax-frame data-reveal>
            <img
              data-parallax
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
    </section>
  );
}

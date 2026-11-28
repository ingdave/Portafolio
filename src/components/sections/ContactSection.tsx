import { ExternalLink } from '../ui/ExternalLink.tsx';
import { SECTION_ID } from '../../content/navigation.ts';
import { LINKEDIN_URL } from '../../content/social.ts';

const TITLE_ID = `${SECTION_ID.contact}-titulo`;

/**
 * Sin formulario: el sitio no tiene servidor y LinkedIn no permite enviar un
 * mensaje a una bandeja desde una página web. La única acción es abrir el perfil.
 */
export function ContactSection() {
  return (
    <section
      id={SECTION_ID.contact}
      aria-labelledby={TITLE_ID}
      className="landing-section flex flex-col items-center justify-center text-center"
    >
      <h2 id={TITLE_ID} className="section-title">
        Hablemos
      </h2>
      <p className="fs-lg max-w-xl mb-8">Construyamos soluciones tecnológicas juntos.</p>
      <ExternalLink href={LINKEDIN_URL} className="btn-action fs-md">
        Escríbeme por LinkedIn
      </ExternalLink>
    </section>
  );
}

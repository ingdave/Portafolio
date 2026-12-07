import { ExternalLink } from '../ui/ExternalLink.tsx';
import { SECTION_ID } from '../../content/navigation.ts';
import { LINKEDIN_URL, SOCIAL_LINKS } from '../../content/social.ts';

const TITLE_ID = `${SECTION_ID.contact}-titulo`;
/** El año del aviso de derechos: se calcula una vez al cargar la página, no en cada render. */
const YEAR = new Date().getFullYear();

/**
 * La sección «Hablemos» es el pie de la página: invitación a escribir, dos columnas de enlaces, el
 * nombre en grande y la línea de derechos de autor. Sin formulario: el sitio no tiene servidor y LinkedIn no permite enviar un mensaje
 * a una bandeja desde una página web, así que la acción es abrir el perfil. Tampoco se publica el
 * correo ni el teléfono (ver docs/security.md).
 */
export function SiteFooter() {
  return (
    <footer id={SECTION_ID.contact} aria-labelledby={TITLE_ID} className="site-footer">
      <div className="page-width footer-top">
        {/* El título no se ve, pero da nombre a esta zona: el menú y el botón del hero llevan aquí. */}
        <h2 id={TITLE_ID} className="sr-only">
          Hablemos
        </h2>
        <p className="footer-cta-text max-w-3xl text-on-ink-muted" data-reveal>
          Construyamos soluciones tecnológicas juntos.
        </p>
        <ExternalLink href={LINKEDIN_URL} className="btn btn--light mt-9" data-magnetic>
          Escríbeme por LinkedIn
        </ExternalLink>
      </div>

      <div className="page-width">
        <div className="footer-columns" data-reveal>
          <div>
            <h3>Redes</h3>
            <ul>
              {SOCIAL_LINKS.map(({ id, label, href }) => (
                <li key={id}>
                  <ExternalLink href={href} className="footer-link">
                    {label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Currículum</h3>
            <ul>
              {/* Todavía sin enlace: cuando haya archivo, vuelve a ser un <ExternalLink> con su dirección en social.ts. */}
              <li className="font-medium">Ver currículum</li>
            </ul>
          </div>
        </div>
        <div className="footer-giant-wrap" aria-hidden="true">
          <p className="footer-giant">David Tejada.</p>
        </div>
        <p className="footer-legal">© {YEAR} Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

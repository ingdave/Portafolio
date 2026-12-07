import { ExternalLink } from '../ui/ExternalLink.tsx';
import { NAV_ITEMS, SECTION_ID } from '../../content/navigation.ts';
import { LINKEDIN_URL, RESUME_URL, SOCIAL_LINKS } from '../../content/social.ts';

const TITLE_ID = `${SECTION_ID.contact}-titulo`;
/** El año del aviso de derechos: se calcula una vez al cargar la página, no en cada render. */
const YEAR = new Date().getFullYear();

/**
 * La sección «Hablemos» es el pie de la página: invitación a escribir, tres columnas de enlaces y el
 * nombre en grande y la línea de derechos de autor. Sin formulario: el sitio no tiene servidor y LinkedIn no permite enviar un mensaje
 * a una bandeja desde una página web, así que la acción es abrir el perfil. Tampoco se publica el
 * correo ni el teléfono (ver docs/security.md).
 */
export function SiteFooter() {
  return (
    <footer id={SECTION_ID.contact} aria-labelledby={TITLE_ID} className="site-footer">
      <div className="page-width footer-top">
        <h2 id={TITLE_ID} className="footer-cta-title" data-reveal>
          ¡Hablemos!
        </h2>
        <p className="type-lead mt-5 max-w-xl text-on-ink-muted" data-reveal>
          Construyamos soluciones tecnológicas juntos.
        </p>
        <ExternalLink href={LINKEDIN_URL} className="btn btn--light mt-9" data-magnetic>
          Escríbeme por LinkedIn
        </ExternalLink>
      </div>

      <div className="page-width">
        <div className="footer-columns" data-reveal>
          <div>
            <h3>Sitio</h3>
            <ul>
              {NAV_ITEMS.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="footer-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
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
              <li>
                <ExternalLink href={RESUME_URL} className="footer-link">
                  Ver currículum
                </ExternalLink>
              </li>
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

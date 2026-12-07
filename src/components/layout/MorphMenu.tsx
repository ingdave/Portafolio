import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, SECTION_ID } from '../../content/navigation.ts';

const PANEL_ID = 'menu-panel';
/** Altura del centro de la píldora desde el borde superior de la ventana, en píxeles. */
const PILL_CENTER = 48;

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M7 1v12M1 7h12" />
    </svg>
  );
}

/**
 * Menú de una píldora fija arriba a la derecha que se despliega con la lista de secciones.
 * Se cierra con Escape (devolviendo el foco al botón), con un clic fuera o al elegir una sección.
 * Cerrado, la lista es `inert`: sus enlaces no reciben foco ni se leen. La sección actual va marcada con
 * `aria-current`. Las anclas las resuelve Lenis (o el navegador, si no hay scroll suave).
 */
export function MorphMenu({ activeId }: { activeId: string }) {
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // La píldora cerrada pierde el fondo cuando el pie oscuro llega a su altura: así su texto blanco se sigue leyendo.
  useEffect(() => {
    const footer = document.getElementById(SECTION_ID.contact);
    if (!footer) return;
    const update = () => setOnDark(footer.getBoundingClientRect().top < PILL_CENTER);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <>
      <div className={`menu-overlay${open ? ' is-active' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div className={`morph-menu${open ? ' is-open' : ''}`} data-on-dark={onDark}>
        <button
          ref={triggerRef}
          type="button"
          className="menu-trigger"
          aria-expanded={open}
          aria-controls={PANEL_ID}
          aria-label="Explora, menú principal"
          onClick={() => setOpen((value) => !value)}
        >
          <span>Explora</span>
          <PlusIcon />
        </button>
        <nav id={PANEL_ID} className="menu-panel" aria-label="Principal" inert={!open}>
          <ul className="menu-links">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <a
                  className="menu-link"
                  href={`#${id}`}
                  aria-current={id === activeId ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

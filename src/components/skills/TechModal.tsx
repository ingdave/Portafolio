import { useEffect, useRef } from 'react';
import { getTechnology, type TechId } from '../../content/skills.ts';

const TITLE_ID = 'tech-modal-title';

interface TechModalProps {
  /** Tecnología a mostrar; `null` con el modal cerrado. */
  techId: TechId | null;
  onClose: () => void;
}

/**
 * Un solo modal para todas las tecnologías, con el `<dialog>` nativo: el
 * navegador se encarga de dejar el resto de la página inerte, de llevar el foco
 * al botón de cierre al abrir, de devolverlo al disparador al cerrar y de cerrar
 * con Escape. Aquí solo se sincroniza con el estado y se cierra al pulsar el fondo.
 * `data-lenis-prevent` evita que el scroll suave de la página se mueva por detrás.
 */
export function TechModal({ techId, onClose }: TechModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (techId && !dialog.open) dialog.showModal();
    else if (!techId && dialog.open) dialog.close();
  }, [techId]);

  const tech = techId ? getTechnology(techId) : null;

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      aria-labelledby={TITLE_ID}
      data-lenis-prevent
      onClose={onClose}
      // El panel ocupa todo el diálogo, así que un clic que llega al propio <dialog> cayó en el fondo.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {tech && (
        <div className="modal-panel">
          <button type="button" className="modal-close" aria-label="Cerrar" onClick={onClose}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>
          <div className="flex flex-col items-center text-center">
            <h3 id={TITLE_ID} className="type-heading">
              {tech.modalTitle ?? tech.name}
            </h3>
            <img src={tech.icon} alt="" width={112} height={112} className="mt-6 h-28 w-28 object-contain grayscale" />
            <p className="type-body mt-6">{tech.description}</p>
            <p className="type-label mt-3">{tech.summary}</p>
          </div>
        </div>
      )}
    </dialog>
  );
}

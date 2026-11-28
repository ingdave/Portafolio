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
      onClose={onClose}
      // El panel ocupa todo el diálogo, así que un clic que llega al propio <dialog> cayó en el fondo.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {tech && techId && (
        <div className="modal-panel" data-tech={techId}>
          <button type="button" className="modal-close" aria-label="Cerrar" onClick={onClose}>
            ✕
          </button>
          <div className="flex flex-col items-center text-center">
            <h3 id={TITLE_ID} className="text-xl font-bold mb-4">
              {tech.modalTitle ?? tech.name}
            </h3>
            <img src={tech.icon} alt="" width={144} height={144} className="w-36 mb-4" />
            <p className="fs-xs px-2 font-bold">{tech.description}</p>
          </div>
        </div>
      )}
    </dialog>
  );
}

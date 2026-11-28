/**
 * Modales de tecnologías. El HTML declara la intención con data-*:
 *   [data-modal-target="#id"]  abre el modal
 *   [data-modal-close]         lo cierra
 * Al abrir, el foco pasa al botón de cierre; al cerrar, vuelve al disparador.
 */
export function initModals() {
  let lastTrigger = null;

  const open = (modal, trigger) => {
    lastTrigger = trigger;
    modal.classList.add('active');
    modal.querySelector('[data-modal-close]')?.focus();
  };

  const close = (modal) => {
    modal.classList.remove('active');
    lastTrigger?.focus();
    lastTrigger = null;
  };

  document.querySelectorAll('[data-modal-target]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const modal = document.querySelector(trigger.dataset.modalTarget);
      if (modal) open(modal, trigger);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (event) => {
      const isBackdrop = event.target === overlay;
      const isCloseButton = event.target.closest('[data-modal-close]');
      if (isBackdrop || isCloseButton) close(overlay);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const active = document.querySelector('.modal-overlay.active');
    if (active) close(active);
  });
}

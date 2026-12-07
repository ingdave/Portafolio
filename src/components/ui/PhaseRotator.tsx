/**
 * Frases que se relevan en el mismo sitio, con la tipografía del título del hero (la animación es de
 * `usePhaseRotator`). Los lectores de pantalla reciben una sola vez la lista completa, no cada cambio.
 * Con `prefers-reduced-motion: reduce` se ven todas, una debajo de otra.
 */
export function PhaseRotator({ phases, className }: { phases: readonly string[]; className?: string }) {
  return (
    <div className={className}>
      <p className="sr-only">{phases.join(', ')}</p>
      <div className="phase-frame">
        <ul className="phase-list" data-phase-list aria-hidden="true">
          {phases.map((phase) => (
            <li key={phase} data-phase>
              {phase}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

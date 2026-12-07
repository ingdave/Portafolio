import { MorphMenu } from './MorphMenu.tsx';
import { NAV_ITEMS, SECTION_ID } from '../../content/navigation.ts';
import { useScrollSpy } from '../../hooks/useScrollSpy.ts';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/** Marca de texto arriba a la izquierda (se va con el scroll) y menú fijo arriba a la derecha. */
export function SiteHeader() {
  const activeId = useScrollSpy(SECTION_IDS);

  return (
    <header>
      <a href={`#${SECTION_ID.about}`} className="wordmark">
        david tejada.
      </a>
      <MorphMenu activeId={activeId} />
    </header>
  );
}

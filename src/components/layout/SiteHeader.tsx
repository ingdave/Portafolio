import { MorphMenu } from './MorphMenu.tsx';
import { BrandName } from '../ui/BrandName.tsx';
import { NAV_ITEMS, SECTION_ID } from '../../content/navigation.ts';
import { useScrollSpy } from '../../hooks/useScrollSpy.ts';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/** Marca (® David Tejada) arriba a la izquierda, que se va con el scroll, y menú fijo arriba a la derecha. */
export function SiteHeader() {
  const activeId = useScrollSpy(SECTION_IDS);

  return (
    <header>
      <a href={`#${SECTION_ID.about}`} className="wordmark">
        <BrandName />
      </a>
      <MorphMenu activeId={activeId} />
    </header>
  );
}

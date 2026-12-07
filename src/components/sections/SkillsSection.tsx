import { useRef, useState } from 'react';
import { SkillPanel } from '../skills/SkillPanel.tsx';
import { TechModal } from '../skills/TechModal.tsx';
import { SECTION_ID } from '../../content/navigation.ts';
import { SKILL_CATEGORIES, type TechId } from '../../content/skills.ts';
import { useSkillPanels } from '../../hooks/useSkillPanels.ts';

const TITLE_ID = `${SECTION_ID.skills}-titulo`;

export function SkillsSection() {
  const [selected, setSelected] = useState<TechId | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  useSkillPanels(gridRef);

  return (
    <section id={SECTION_ID.skills} aria-labelledby={TITLE_ID} className="section-pad">
      <div className="page-width">
        <h2 id={TITLE_ID} className="section-head type-label" data-reveal>
          Habilidades
        </h2>
        {/* La aparición va en el envoltorio y el ensanchado de los paneles en la rejilla: así sus animaciones no se pisan */}
        <div data-reveal>
          <div ref={gridRef} className="skill-grid">
            {SKILL_CATEGORIES.map((category, index) => (
              <SkillPanel key={category.id} category={category} index={index} onSelect={setSelected} />
            ))}
          </div>
        </div>
      </div>

      <TechModal techId={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

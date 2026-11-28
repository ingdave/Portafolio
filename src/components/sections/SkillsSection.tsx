import { useState } from 'react';
import { SkillCard } from '../skills/SkillCard.tsx';
import { TechModal } from '../skills/TechModal.tsx';
import { SECTION_ID } from '../../content/navigation.ts';
import { SKILL_CATEGORIES, type TechId } from '../../content/skills.ts';

const TITLE_ID = `${SECTION_ID.skills}-titulo`;

// Dos columnas: la primera mitad de las categorías a la izquierda y el resto a la derecha.
const HALF = Math.ceil(SKILL_CATEGORIES.length / 2);
const COLUMNS = [SKILL_CATEGORIES.slice(0, HALF), SKILL_CATEGORIES.slice(HALF)];

export function SkillsSection() {
  const [selected, setSelected] = useState<TechId | null>(null);

  return (
    <section id={SECTION_ID.skills} aria-labelledby={TITLE_ID} className="landing-section">
      <h2 id={TITLE_ID} className="section-title">
        Habilidades
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {COLUMNS.map((categories) => (
          <div key={categories[0].id} className="flex flex-col gap-4">
            {categories.map((category) => (
              <SkillCard key={category.id} category={category} onSelect={setSelected} />
            ))}
          </div>
        ))}
      </div>

      <TechModal techId={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

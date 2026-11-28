import { getTechnology, type SkillCategory, type TechId } from '../../content/skills.ts';

// Clases completas (no armadas con plantillas) para que Tailwind las detecte.
const ITEM_WIDTH = { 1: 'basis-full', 2: 'basis-1/2', 3: 'basis-1/3' } as const;
const ICON_CLASS = { sm: 'tech-icon-sm', lg: 'tech-icon-lg' } as const;
const ICON_PX = { sm: 64, lg: 120 } as const;

interface SkillCardProps {
  category: SkillCategory;
  onSelect: (id: TechId) => void;
}

export function SkillCard({ category, onSelect }: SkillCardProps) {
  const { title, techs, iconSize, perRow } = category;
  // La última fila, si queda incompleta, reparte entre sus elementos todo el ancho (PHP solo ocupa la fila entera).
  const leftover = techs.length % perRow;

  return (
    <div className="surface-card py-6 px-4 text-center">
      <h3 className="fs-xl fs-cs-2">{title}</h3>
      <ul className="flex flex-wrap justify-center gap-y-2">
        {techs.map((id, index) => {
          const tech = getTechnology(id);
          const inLastRow = leftover > 0 && index >= techs.length - leftover;
          const width = inLastRow ? ITEM_WIDTH[leftover as 1 | 2] : ITEM_WIDTH[perRow];
          return (
            <li key={id} className={`flex flex-col items-center ${width}`}>
              <button
                type="button"
                className="tech-trigger"
                aria-label={`Más sobre ${tech.modalTitle ?? tech.name}`}
                onClick={() => onSelect(id)}
              >
                <img
                  className={ICON_CLASS[iconSize]}
                  src={tech.icon}
                  alt=""
                  width={ICON_PX[iconSize]}
                  height={ICON_PX[iconSize]}
                  loading="lazy"
                />
              </button>
              <h4 className="fs-md">{tech.name}</h4>
              <p className="fs-xs px-2">{tech.summary}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

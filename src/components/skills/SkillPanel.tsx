import { getTechnology, type SkillCategory, type TechId } from '../../content/skills.ts';

interface SkillPanelProps {
  category: SkillCategory;
  /** Posición del panel, para su número («01», «02»…). */
  index: number;
  onSelect: (id: TechId) => void;
}

/**
 * Un panel de la sección Habilidades: número, título y la lista de tecnologías. Cada tecnología es un
 * botón que abre su modal. Los marcadores `data-skill-*` los usa `useSkillPanels`.
 */
export function SkillPanel({ category, index, onSelect }: SkillPanelProps) {
  const { title, techs } = category;

  return (
    <article data-skill-panel className="skill-panel">
      <p className="skill-number type-label" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </p>
      <h3 className="skill-title type-heading">{title}</h3>
      <ul data-skill-list className="skill-list">
        {techs.map((id) => {
          const tech = getTechnology(id);
          return (
            <li key={id}>
              <button
                type="button"
                className="tech-row"
                aria-label={`Más sobre ${tech.modalTitle ?? tech.name}`}
                onClick={() => onSelect(id)}
              >
                <img src={tech.icon} alt="" width={44} height={44} loading="lazy" />
                <span className="tech-name">{tech.name}</span>
                <span className="tech-summary">{tech.summary}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

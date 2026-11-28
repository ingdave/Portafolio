import { ProjectCard } from '../projects/ProjectCard.tsx';
import { SECTION_ID } from '../../content/navigation.ts';
import { PROJECTS } from '../../content/projects.ts';

const TITLE_ID = `${SECTION_ID.projects}-titulo`;

export function ProjectsSection() {
  return (
    <section id={SECTION_ID.projects} aria-labelledby={TITLE_ID} className="landing-section">
      <h2 id={TITLE_ID} className="section-title">
        Proyectos
      </h2>

      <h3 className="fs-md fs-cs-2 text-center mb-4">Proyectos hechos</h3>
      <div className="flex flex-wrap gap-6 justify-center items-stretch">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <h3 className="fs-md fs-cs-2 text-center mt-12 mb-4">Muestras de código</h3>
      <div className="empty-state">
        <p className="fs-sm">Aquí irán fragmentos de código representativos, con una explicación breve de cada decisión.</p>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import { ProjectRow } from '../projects/ProjectRow.tsx';
import { SECTION_ID } from '../../content/navigation.ts';
import { PROJECTS } from '../../content/projects.ts';
import { getTechnology } from '../../content/skills.ts';
import { useProjectFollower } from '../../hooks/useProjectFollower.ts';

const TITLE_ID = `${SECTION_ID.projects}-titulo`;

export function ProjectsSection() {
  const listRef = useRef<HTMLUListElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  useProjectFollower(listRef, followerRef);

  return (
    <section id={SECTION_ID.projects} aria-labelledby={TITLE_ID} className="section-pad">
      <div className="page-width">
        <h2 id={TITLE_ID} className="section-head type-label" data-reveal>
          Proyectos
        </h2>
        <ul ref={listRef} className="project-list" data-cursor-hide>
          {PROJECTS.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </ul>

        <div className="empty-state" data-reveal>
          <h3 className="type-label">Muestras de código</h3>
          <p className="type-body mt-2">Aquí irán fragmentos de código representativos, con una explicación breve de cada decisión.</p>
        </div>
      </div>

      {/* Vista previa que sigue al cursor: una imagen por proyecto, en el mismo orden que las filas. */}
      <div ref={followerRef} className="project-follower" aria-hidden="true">
        {PROJECTS.map((project) => (
          <div key={project.id} data-follower-visual className="follower-visual">
            <img src={project.logo.src} alt="" width={project.logo.width} height={project.logo.height} />
            <span>{project.kind}</span>
            <span className="follower-techs">{project.technologies.map((id) => getTechnology(id).name).join(' · ')}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

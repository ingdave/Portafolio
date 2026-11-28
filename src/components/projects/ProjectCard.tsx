import { getTechnology, type TechId } from '../../content/skills.ts';
import type { Project } from '../../content/projects.ts';
import { ExternalLink } from '../ui/ExternalLink.tsx';

function TechIcon({ id }: { id: TechId }) {
  const tech = getTechnology(id);
  return <img alt={tech.name} src={tech.icon} width={25} height={25} loading="lazy" />;
}

export function ProjectCard({ project }: { project: Project }) {
  const { name, kind, url, accent, logo, technologies } = project;

  return (
    <article className="project-card" data-accent={accent}>
      <div className="card-top">
        <div className="card-icons">
          <div className="card-tech-icons">
            {technologies.map((id) => (
              <TechIcon key={id} id={id} />
            ))}
          </div>
        </div>
        <div className="card-image">
          <img src={logo.src} alt={`Logo de ${name}`} width={logo.width} height={logo.height} loading="lazy" />
        </div>
      </div>
      <div className="card-bottom">
        <h4 className="card-title">{name}</h4>
        <div className="card-row">
          <span className="card-item">{kind}</span>
          <div className="card-item">
            <ExternalLink href={url} className="btn-action">
              Play<span className="sr-only"> {name}</span>
            </ExternalLink>
          </div>
        </div>
      </div>
    </article>
  );
}

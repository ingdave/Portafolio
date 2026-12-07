import type { Project } from '../../content/projects.ts';
import { ExternalLink } from '../ui/ExternalLink.tsx';

interface ProjectRowProps {
  project: Project;
  /** Posición en la lista, para el número en contorno y para alternar el lado del nombre. */
  index: number;
}

/**
 * Una fila de la lista de proyectos: número en contorno y nombre enorme, alternando de lado. Toda la fila
 * es el enlace al proyecto publicado. En pantallas sin ratón el logo se ve en la propia fila; con ratón lo
 * muestra la vista previa que sigue al cursor (`useProjectFollower`).
 */
export function ProjectRow({ project, index }: ProjectRowProps) {
  const { name, kind, url, logo } = project;

  return (
    <li data-reveal>
      <ExternalLink href={url} className="project-row" data-project-row data-flip={index % 2 === 1}>
        <span className="outline-number" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="project-name-wrap">
          <span className="type-title">{name}</span>
          <span className="type-label">{kind}</span>
          <img className="project-thumb" src={logo.src} alt="" width={logo.width} height={logo.height} loading="lazy" />
        </span>
        <span className="sr-only"> (abre en una pestaña nueva)</span>
      </ExternalLink>
    </li>
  );
}

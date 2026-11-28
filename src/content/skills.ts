import bootstrapIcon from '../assets/technologies/bootstrap.webp';
import vscodeIcon from '../assets/technologies/vscode.webp';
import css3Icon from '../assets/technologies/css3.webp';
import githubIcon from '../assets/technologies/github.webp';
import html5Icon from '../assets/technologies/html5.webp';
import jsIcon from '../assets/technologies/js.webp';
import laravelIcon from '../assets/technologies/laravel.webp';
import phpIcon from '../assets/technologies/php.webp';
import pythonIcon from '../assets/technologies/python.webp';

export interface Technology {
  /** Nombre en la tarjeta. */
  name: string;
  /** Título del modal, si es distinto del nombre de la tarjeta (CSS → CSS3). */
  modalTitle?: string;
  icon: string;
  /** Frase corta de la tarjeta. */
  summary: string;
  /** Descripción del modal. */
  description: string;
}

/**
 * Todas las tecnologías, por `id`. El `id` es también el valor de `data-tech`
 * del modal, que es lo que engancha su color de marca en CSS: no lo cambies
 * sin cambiar `.modal-panel[data-tech="…"]`.
 */
export const TECHNOLOGIES = {
  html5: {
    name: 'HTML5',
    icon: html5Icon,
    summary: 'Correcta aplicación de la estructura básica del documento web.',
    description: 'Lenguaje de marcado de hipertexto que define la estructura y el contenido de las páginas web.',
  },
  css3: {
    name: 'CSS',
    modalTitle: 'CSS3',
    icon: css3Icon,
    summary: 'Estilización del documento web, controlando su apariencia y diseño visual.',
    description: 'Lenguaje de diseño gráfico que permite estilizar y dar formato a documentos HTML o XML.',
  },
  js: {
    name: 'JavaScript',
    icon: jsIcon,
    summary: 'Crear interactividad y dinamismo en las páginas web.',
    description: 'Lenguaje de programación que los desarrolladores utilizan para hacer páginas web interactivas.',
  },
  php: {
    name: 'PHP',
    icon: phpIcon,
    summary: 'Se puede utilizar para crear tanto sitios web estáticos como dinámicos.',
    description: 'Permite generar contenido web dinámico, interactuar con bases de datos y construir aplicaciones complejas.',
  },
  bootstrap: {
    name: 'Bootstrap',
    icon: bootstrapIcon,
    summary: 'Diseño y desarrollo de sitios y aplicaciones web responsivas.',
    description: 'Es una herramienta que combina HTML, CSS y JavaScript para estilizar los elementos de una página.',
  },
  laravel: {
    name: 'Laravel',
    icon: laravelIcon,
    summary: 'Permite crear aplicaciones robustas y escalables de manera rápida y eficiente.',
    description: 'Es un framework de código abierto que se usa para desarrollar aplicaciones web con PHP.',
  },
  python: {
    name: 'Python',
    icon: pythonIcon,
    summary: 'Representa uno de los pilares fundamentales de mi stack tecnológico, un lenguaje versátil y potente.',
    description:
      'Lenguaje de programación de alto nivel, interpretado y multiplataforma. Ampliamente utilizado en desarrollo web, análisis de datos e inteligencia artificial.',
  },
  vscode: {
    name: 'Visual Studio Code',
    icon: vscodeIcon,
    summary: 'Escritura, depuración y mantenimiento de código eficientemente.',
    description: 'Editor de código fuente gratuito, de código abierto y altamente personalizable desarrollado por Microsoft.',
  },
  github: {
    name: 'GitHub',
    icon: githubIcon,
    summary: 'Experiencia trabajando con repositorios Git, gestionando ramas y utilizando GitHub Pages.',
    description: 'Plataforma en la nube que permite almacenar, compartir y trabajar en código fuente.',
  },
} as const satisfies Record<string, Technology>;

export type TechId = keyof typeof TECHNOLOGIES;

/** Devuelve la tecnología con el tipo ancho (`modalTitle` es opcional), que el literal `as const` no deja leer. */
export function getTechnology(id: TechId): Technology {
  return TECHNOLOGIES[id];
}

export interface SkillCategory {
  id: string;
  title: string;
  techs: readonly TechId[];
  /** Tamaño de los íconos: `sm` (64 px) o `lg` (120 px). */
  iconSize: 'sm' | 'lg';
  /** Cuántas tecnologías caben por fila; las que sobran se centran en la fila de abajo. */
  perRow: 1 | 2 | 3;
}

/** Las categorías, en el orden en que se leen. La página las reparte en dos columnas. */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  { id: 'desarrollo-web', title: 'Desarrollo Web', techs: ['html5', 'css3', 'js', 'php'], iconSize: 'sm', perRow: 3 },
  { id: 'frameworks', title: 'Frameworks', techs: ['bootstrap', 'laravel'], iconSize: 'lg', perRow: 2 },
  { id: 'programacion-basica', title: 'Programación Básica', techs: ['python'], iconSize: 'lg', perRow: 1 },
  { id: 'herramientas', title: 'Herramientas', techs: ['vscode', 'github'], iconSize: 'sm', perRow: 2 },
];

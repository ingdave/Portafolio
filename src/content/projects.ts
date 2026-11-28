import cluckSysLogo from '../assets/projects/cluck-sys-logo.png';
import encryptMasterLogo from '../assets/projects/encrypt-master-logo.png';
import ghostNumberLogo from '../assets/projects/ghost-number-logo.png';
import type { TechId } from './skills.ts';

export interface Project {
  id: string;
  name: string;
  /** Qué es, en pocas palabras (bajo el nombre). */
  kind: string;
  /** Proyecto publicado. */
  url: string;
  /** Color de la tarjeta: engancha `.project-card[data-accent]` en CSS. */
  accent: 'cluck' | 'encrypt' | 'ghost';
  /** Logo con sus medidas reales, para reservar el espacio y evitar saltos de layout. */
  logo: { src: string; width: number; height: number };
  /** Tecnologías que se muestran como íconos en la esquina de la tarjeta. */
  technologies: readonly TechId[];
}

/** Para agregar un proyecto basta sumar un objeto aquí (y, si hace falta, un `accent` en CSS). */
export const PROJECTS: readonly Project[] = [
  {
    id: 'cluck-sys',
    name: 'CluckSys',
    kind: 'Sistema de información',
    url: 'https://ingdave.github.io/CluckSys',
    accent: 'cluck',
    logo: { src: cluckSysLogo, width: 900, height: 896 },
    technologies: ['html5', 'css3', 'js'],
  },
  {
    id: 'encrypt-master',
    name: 'EncryptMaster',
    kind: 'Encriptador de Textos',
    url: 'https://ingdave.github.io/EncryptMaster',
    accent: 'encrypt',
    logo: { src: encryptMasterLogo, width: 379, height: 379 },
    technologies: ['html5', 'css3', 'js'],
  },
  {
    id: 'ghost-number',
    name: 'GhostNumber',
    kind: 'the game',
    url: 'https://ingdave.github.io/GhostNumber',
    accent: 'ghost',
    logo: { src: ghostNumberLogo, width: 759, height: 1110 },
    technologies: ['html5', 'css3', 'js'],
  },
];

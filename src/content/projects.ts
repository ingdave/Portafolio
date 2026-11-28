import cluckSysLogo from '../assets/projects/cluck-sys-logo.webp';
import encryptMasterLogo from '../assets/projects/encrypt-master-logo.webp';
import ghostNumberLogo from '../assets/projects/ghost-number-logo.webp';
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
    logo: { src: cluckSysLogo, width: 192, height: 191 },
    technologies: ['html5', 'css3', 'js'],
  },
  {
    id: 'encrypt-master',
    name: 'EncryptMaster',
    kind: 'Encriptador de Textos',
    url: 'https://ingdave.github.io/EncryptMaster',
    accent: 'encrypt',
    logo: { src: encryptMasterLogo, width: 192, height: 192 },
    technologies: ['html5', 'css3', 'js'],
  },
  {
    id: 'ghost-number',
    name: 'GhostNumber',
    kind: 'the game',
    url: 'https://ingdave.github.io/GhostNumber',
    accent: 'ghost',
    logo: { src: ghostNumberLogo, width: 120, height: 175 },
    technologies: ['html5', 'css3', 'js'],
  },
];

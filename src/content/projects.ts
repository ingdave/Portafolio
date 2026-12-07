import cluckSysLogo from '../assets/projects/cluck-sys-logo.webp';
import encryptMasterLogo from '../assets/projects/encrypt-master-logo.webp';
import ghostNumberLogo from '../assets/projects/ghost-number-logo.webp';
import type { TechId } from './skills.ts';

export interface Project {
  id: string;
  name: string;
  /** Qué es, en pocas palabras (bajo el nombre y en la vista previa). */
  kind: string;
  /** Proyecto publicado. */
  url: string;
  /** Logo con sus medidas reales, para reservar el espacio y evitar saltos de layout. */
  logo: { src: string; width: number; height: number };
  /** Tecnologías del proyecto. */
  technologies: readonly TechId[];
}

/** Para agregar un proyecto basta sumar un objeto aquí. */
export const PROJECTS: readonly Project[] = [
  {
    id: 'cluck-sys',
    name: 'CluckSys',
    kind: 'Sistema de información',
    url: 'https://ingdave.github.io/CluckSys',
    logo: { src: cluckSysLogo, width: 192, height: 191 },
    technologies: ['html5', 'css3', 'js'],
  },
  {
    id: 'encrypt-master',
    name: 'EncryptMaster',
    kind: 'Encriptador de Textos',
    url: 'https://ingdave.github.io/EncryptMaster',
    logo: { src: encryptMasterLogo, width: 192, height: 192 },
    technologies: ['html5', 'css3', 'js'],
  },
  {
    id: 'ghost-number',
    name: 'GhostNumber',
    kind: 'the game',
    url: 'https://ingdave.github.io/GhostNumber',
    logo: { src: ghostNumberLogo, width: 120, height: 175 },
    technologies: ['html5', 'css3', 'js'],
  },
];

/**
 * Las cuatro secciones del landing, en el orden en que aparecen.
 * Cada `id` es el ancla de la sección (`<section id="…">`) y el destino del
 * enlace del menú, así que header y secciones comparten esta única fuente.
 */
export const NAV_ITEMS = [
  { id: 'acerca-de-mi', label: 'Acerca de mí' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'hablemos', label: 'Hablemos' },
] as const;

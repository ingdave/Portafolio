/**
 * Anclas de las cuatro secciones del landing. Cada sección usa su `id` en el
 * `<section id="…">` y el menú apunta a él, así que un solo cambio aquí mueve
 * las dos puntas y un error de tipeo no compila.
 */
export const SECTION_ID = {
  about: 'acerca-de-mi',
  skills: 'habilidades',
  projects: 'proyectos',
  contact: 'hablemos',
} as const;

/** Entradas del menú, en el orden en que aparecen las secciones en la página. */
export const NAV_ITEMS = [
  { id: SECTION_ID.about, label: 'Acerca de mí' },
  { id: SECTION_ID.skills, label: 'Habilidades' },
  { id: SECTION_ID.projects, label: 'Proyectos' },
  { id: SECTION_ID.contact, label: 'Hablemos' },
] as const;

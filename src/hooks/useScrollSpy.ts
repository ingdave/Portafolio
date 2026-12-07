import { useEffect, useState } from 'react';

/**
 * Franja de 5% en el centro del viewport (de 45% a 50% desde arriba):
 * una sola sección la cruza a la vez, así que siempre hay una "actual".
 */
const CENTER_BAND = '-45% 0px -50% 0px';

/**
 * Devuelve el `id` de la sección que cruza el centro de la pantalla.
 * Solo refleja el estado: la navegación son anclas nativas (Lenis solo suaviza
 * el recorrido) y este hook no mueve el scroll.
 *
 * Los `id` se comparan por valor, así que no importa si el llamador pasa un
 * arreglo nuevo en cada render.
 */
export function useScrollSpy(ids: readonly string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '');
  const key = ids.join(',');

  useEffect(() => {
    if (!key || typeof IntersectionObserver === 'undefined') return;

    const sections = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: CENTER_BAND },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [key]);

  return activeId;
}

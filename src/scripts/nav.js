/**
 * Scrollspy del menú: marca con aria-current="location" el enlace de la
 * sección que cruza el centro del viewport. La navegación en sí es nativa
 * (anclas + CSS scroll-behavior), este módulo solo refleja el estado.
 */
export function initNav() {
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const byId = new Map(links.map((link) => [link.getAttribute('href').slice(1), link]));
  const sections = [...byId.keys()]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length || !('IntersectionObserver' in window)) return;

  const setCurrent = (id) => {
    links.forEach((link) => link.removeAttribute('aria-current'));
    byId.get(id)?.setAttribute('aria-current', 'location');
  };

  // Franja de 5% en el centro del viewport: una sola sección la cruza a la vez.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );

  sections.forEach((section) => observer.observe(section));
  setCurrent(sections[0].id);
}

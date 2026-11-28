import { NAV_ITEMS } from '../../content/navigation.ts';
import { useScrollSpy } from '../../hooks/useScrollSpy.ts';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function SiteHeader() {
  const activeId = useScrollSpy(SECTION_IDS);

  return (
    <header className="site-header">
      <nav aria-label="Principal" className="max-w-7xl mx-auto px-4">
        <ul className="nav-pills flex justify-center flex-wrap gap-1 rounded-brand p-2">
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <a
                className="nav-pill-link fs-sm fs-cs-7"
                href={`#${id}`}
                aria-current={id === activeId ? 'location' : undefined}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

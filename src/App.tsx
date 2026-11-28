import { SiteHeader } from './components/layout/SiteHeader.tsx';
import { NAV_ITEMS } from './content/navigation.ts';

// Las secciones son de relleno hasta la Fase 4, que las reemplaza por las reales.
export default function App() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-4">
        <h1 className="sr-only">David Tejada</h1>
        {NAV_ITEMS.map(({ id, label }) => (
          <section key={id} id={id} aria-labelledby={`${id}-titulo`} className="landing-section">
            <h2 id={`${id}-titulo`} className="section-title">
              {label}
            </h2>
            <p className="fs-sm text-center">Sección de relleno: la Fase 4 pone aquí el contenido real.</p>
          </section>
        ))}
      </main>
    </>
  );
}

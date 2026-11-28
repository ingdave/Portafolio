import { SiteHeader } from './components/layout/SiteHeader.tsx';
import { AboutSection } from './components/sections/AboutSection.tsx';
import { ContactSection } from './components/sections/ContactSection.tsx';
import { ProjectsSection } from './components/sections/ProjectsSection.tsx';
import { SkillsSection } from './components/sections/SkillsSection.tsx';

// El orden de las secciones es el del menú (ver content/navigation.ts).
export default function App() {
  return (
    <>
      <SiteHeader />
      <main className="max-w-7xl mx-auto px-4">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}

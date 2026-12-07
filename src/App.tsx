import { useRef, useState } from 'react';
import { IntroLoader } from './components/layout/IntroLoader.tsx';
import { SiteFooter } from './components/layout/SiteFooter.tsx';
import { SiteHeader } from './components/layout/SiteHeader.tsx';
import { AboutSection } from './components/sections/AboutSection.tsx';
import { ProjectsSection } from './components/sections/ProjectsSection.tsx';
import { SkillsSection } from './components/sections/SkillsSection.tsx';
import { BackToTop } from './components/ui/BackToTop.tsx';
import { CursorDot } from './components/ui/CursorDot.tsx';
import { SECTION_ID } from './content/navigation.ts';
import { useMagneticButtons } from './hooks/useMagneticButtons.ts';
import { MotionReadyContext, useAfterFirstPaint } from './hooks/useMotionReady.ts';
import { useReveal } from './hooks/useReveal.ts';
import { useScrollbarActivity } from './hooks/useScrollbarActivity.ts';
import { useSmoothScroll } from './hooks/useSmoothScroll.ts';
import { shouldPlayIntro, type IntroPhase } from './lib/intro.ts';

/** Los efectos que no hacen falta para el primer pintado esperan a `useAfterFirstPaint` (ver useMotionReady.ts). */
export default function App() {
  const motionReady = useAfterFirstPaint();
  return (
    <MotionReadyContext value={motionReady}>
      <Page />
    </MotionReadyContext>
  );
}

// El orden de las secciones es el del menú (ver content/navigation.ts); «Hablemos» es el pie.
function Page() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<IntroPhase>(() => (shouldPlayIntro() ? 'loading' : 'done'));

  useScrollbarActivity();
  useSmoothScroll();
  useReveal(pageRef);
  useMagneticButtons(pageRef);

  return (
    <>
      {phase !== 'done' && <IntroLoader onReveal={() => setPhase('revealing')} onDone={() => setPhase('done')} />}
      <div ref={pageRef}>
        <SiteHeader />
        <main>
          <AboutSection introReady={phase !== 'loading'} />
          <SkillsSection />
          <ProjectsSection />
          <BackToTop href={`#${SECTION_ID.about}`} />
        </main>
        <SiteFooter />
      </div>
      <CursorDot />
    </>
  );
}

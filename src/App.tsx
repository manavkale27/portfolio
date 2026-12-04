import { useEffect, useState } from 'react';
import { LayoutGroup } from 'framer-motion';
import { CinematicIntro } from './components/CinematicIntro';
import { CustomCursor } from './components/CustomCursor';
import { HighTechHUD } from './components/HighTechHUD';
import { MobileDock } from './components/MobileDock';
import { NightSkyBackground } from './components/NightSkyBackground';
import { Constellation } from './components/Constellation';
import { TouchParticleField } from './components/TouchParticleField';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Achievements } from './components/Achievements';
import { Interests } from './components/Interests';
import { Projects } from './components/Projects';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 2850);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Native compositor scrolling for wheel/trackpad; smooth scroll on anchor links only
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = document.querySelector(href);
      if (targetEl instanceof HTMLElement) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050A14] text-[#B0C4DE] overflow-x-hidden">
      <NightSkyBackground />
      <Constellation />
      <TouchParticleField />
      <HighTechHUD />
      <CustomCursor />
      <LayoutGroup>
        <CinematicIntro introDone={introDone} />
        <Navbar introDone={introDone} />
      </LayoutGroup>
      <MobileDock />
      <main className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Achievements />
        <Interests />
        <Projects />
        <ContactFooter />
      </main>
    </div>
  );
}

export default App;

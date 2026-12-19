import { useCallback, useEffect, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { CurtainMenu } from './components/CurtainMenu';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsGrid } from './components/ProjectsGrid';
import { MarqueeStrip } from './components/MarqueeStrip';
import { ActivitiesGrid } from './components/ActivitiesGrid';
import { ProcessAccordion } from './components/ProcessAccordion';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactFooter } from './components/ContactFooter';
import { ProjectModal, type ModalDetail } from './components/ProjectModal';

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [modalDetail, setModalDetail] = useState<ModalDetail>(null);

  const handlePreloaderDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('fermo', reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    document.documentElement.classList.toggle('testo-grande', largeText);
  }, [largeText]);

  return (
    <div className="foglio-canvas">
      {showPreloader && <Preloader onDone={handlePreloaderDone} />}

      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        reducedMotion={reducedMotion}
        onToggleMotion={() => setReducedMotion((prev) => !prev)}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
      />

      <CurtainMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main>
        <Hero />
        <AboutSection />
        <ProjectsGrid
          onSelectProject={(item) => setModalDetail({ kind: 'project', item })}
        />
        <MarqueeStrip />
        <ActivitiesGrid
          onSelectActivity={(item) => setModalDetail({ kind: 'activity', item })}
        />
        <ProcessAccordion />
        <TestimonialsSection />
      </main>

      <ContactFooter />

      <ProjectModal detail={modalDetail} onClose={() => setModalDetail(null)} />
    </div>
  );
}

export default App;

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { BlueprintPreloader } from './components/BlueprintPreloader';
import { CustomCursor } from './components/CustomCursor';
import { CursorFlockCanvas } from './components/CursorFlockCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Capabilities } from './components/Capabilities';
import { ShowcaseMarquee } from './components/ShowcaseMarquee';
import { AboutExperience } from './components/AboutExperience';
import { Footer } from './components/Footer';
import type { ProjectItem } from './data/portfolioData';

const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ZaloModal = lazy(() => import('./components/ZaloModal'));

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [zaloOpen, setZaloOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -74 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (window.location.hash !== href) {
      window.history.pushState(null, '', href);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash) {
        const id = window.location.hash.replace(/^#/, '');
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };
    window.addEventListener('hashchange', syncHash);
    const timer = window.setTimeout(syncHash, 80);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="bg-studio-grain relative min-h-screen bg-[#050507] text-[#F8FAFC]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Bỏ qua menu
      </a>

      <BlueprintPreloader />
      <CustomCursor />
      <CursorFlockCanvas />
      <Navbar onNavigate={scrollToTarget} />

      <main id="main" tabIndex={-1} className="relative z-10">
        <Hero onExploreProjects={() => scrollToTarget('#projects')} />
        <Projects onSelectProject={setSelectedProject} />
        <Capabilities />
        <ShowcaseMarquee />
        <AboutExperience />
      </main>

      <Footer
        onOpenZaloModal={() => setZaloOpen(true)}
        onScrollTop={scrollToTop}
      />

      <Suspense fallback={null}>
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ZaloModal open={zaloOpen} onClose={() => setZaloOpen(false)} />
      </Suspense>
    </div>
  );
}

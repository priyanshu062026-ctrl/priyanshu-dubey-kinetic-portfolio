import { useCallback, useRef, useState } from 'react';
import type { ProjectItem } from './data/portfolioData';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenis } from './hooks/useLenis';
import { TopNav } from './components/layout/TopNav';
import { Footer } from './components/layout/Footer';
import { Preloader } from './components/sections/Preloader';
import { HeroSection } from './components/sections/HeroSection';
import { AboutExperienceStage } from './components/sections/AboutExperienceStage';
import { CertificationsSection } from './components/sections/CertificationsSection';
import { LandingPagesShowcaseSection } from './components/sections/LandingPagesShowcaseSection';
import { DesignsShowcaseSection } from './components/sections/DesignsShowcaseSection';
import { LetsWorkSection } from './components/sections/LetsWorkSection';
import { WorksShowcaseSection } from './components/sections/WorksShowcaseSection';
import { GallerySection } from './components/sections/GallerySection';
import { ProjectModal } from './components/modals/ProjectModal';
import { ContactModal } from './components/modals/ContactModal';

export default function App() {
  const reducedMotion = useReducedMotion();
  const [preloaderActive, setPreloaderActive] = useState(!reducedMotion);
  const [heroRevealReady, setHeroRevealReady] = useState(reducedMotion);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [contactState, setContactState] = useState<{
    open: boolean;
    prefilledService?: string;
  }>({ open: false });

  const jumpExperienceRef = useRef<(() => void) | null>(null);

  const isScrollLocked =
    preloaderActive || activeProject !== null || contactState.open;

  const { scrollTo } = useLenis({
    locked: isScrollLocked,
    disabled: reducedMotion,
  });

  const handleRevealStart = useCallback(() => {
    setHeroRevealReady(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderActive(false);
  }, []);

  const handleRegisterExperienceJump = useCallback(
    (jumpFn: (() => void) | null) => {
      jumpExperienceRef.current = jumpFn;
    },
    []
  );

  const handleNavigate = useCallback(
    (href: string) => {
      if (href === '#experience' && jumpExperienceRef.current) {
        jumpExperienceRef.current();
        return;
      }
      scrollTo(href, 0);
    },
    [scrollTo]
  );

  const handleScrollToOffset = useCallback(
    (y: number) => {
      scrollTo(y, 0);
    },
    [scrollTo]
  );

  const handleOpenContact = useCallback((prefilledService?: string) => {
    setContactState({ open: true, prefilledService });
  }, []);

  const handleCloseContact = useCallback(() => {
    setContactState({ open: false });
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F4F2] text-[#121212]">
      {/* Sequence 1: Organic Waveform Preloader */}
      {preloaderActive && (
        <Preloader
          reducedMotion={reducedMotion}
          onRevealStart={handleRevealStart}
          onComplete={handlePreloaderComplete}
        />
      )}

      {/* Persistent Minimal 3-Zone Top Navigation */}
      <TopNav
        onNavigate={handleNavigate}
        onOpenContact={() => handleOpenContact()}
      />

      <main>
        {/* Sequence 2: Minimalist Editorial Hero with Parallax Exit */}
        <HeroSection
          revealReady={heroRevealReady}
          reducedMotion={reducedMotion}
        />

        {/* Unified ABOUT ME: Static Center Square + Outward Black Expansion -> Simultaneous Fade into New Layout */}
        <AboutExperienceStage
          reducedMotion={reducedMotion}
          onScrollToOffset={handleScrollToOffset}
          onRegisterExperienceJump={handleRegisterExperienceJump}
        />

        {/* Certifications: 2 Large Static Cards */}
        <CertificationsSection />

        {/* Primary Landing Pages Showcase -> Slide-in Games I Have Built */}
        <LandingPagesShowcaseSection reducedMotion={reducedMotion} />

        {/* Designs I Have Made Showcase: Vertical Scroll-Pinned WebGL Curved Ribbon */}
        <DesignsShowcaseSection reducedMotion={reducedMotion} />

        {/* LET'S WORK TOGETHER: Expanding Social Pill -> Horizontal Cards */}
        <LetsWorkSection
          reducedMotion={reducedMotion}
          onOpenContact={() => handleOpenContact()}
        />

        {/* Sequence 6: Hexagonal Orbit -> Vertical Sticky Showcase Morph ("WORKS '26") */}
        <WorksShowcaseSection
          reducedMotion={reducedMotion}
          onSelectProject={setActiveProject}
          onScrollToOffset={handleScrollToOffset}
        />

        {/* Vertically Scrollable 3x6 Gallery with Cursive THANK YOU ! Watermark */}
        <GallerySection />
      </main>

      {/* Editorial Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenContact={() => handleOpenContact()}
      />

      {/* Editorial Case Study Viewer & Direct Inquiry Modals */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onInquire={(label) => handleOpenContact(label)}
      />

      <ContactModal
        open={contactState.open}
        prefilledService={contactState.prefilledService}
        onClose={handleCloseContact}
      />
    </div>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CurvedRibbonStage,
  StaticShowcaseSection,
  type ShowcaseImageItem,
} from './CurvedRibbonStage';

gsap.registerPlugin(ScrollTrigger);

const DESIGNS_MADE_IMAGES: readonly ShowcaseImageItem[] = [
  { id: 'design-1', src: '/designs/Screenshot%202026-08-14%20004446.png', alt: 'Design work 1' },
  { id: 'design-2', src: '/designs/Screenshot%202026-11-16%20185839.png', alt: 'Design work 2' },
  { id: 'design-3', src: '/designs/Screenshot%202026-12-12%20003026.png', alt: 'Design work 3' },
  { id: 'design-4', src: '/designs/Screenshot%202026-12-12%20003455.png', alt: 'Design work 4' },
] as const;

interface DesignsShowcaseSectionProps {
  reducedMotion: boolean;
}

export function DesignsShowcaseSection({
  reducedMotion,
}: DesignsShowcaseSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    if (reducedMotion) return;

    const stage = stageRef.current;
    if (!stage) return;

    const st = ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * 2.4)}`,
      pin: true,
      scrub: true,
      refreshPriority: 7,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    return () => {
      st.kill();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <StaticShowcaseSection
        id="designs-made"
        title="DESIGNS I HAVE MADE"
        images={DESIGNS_MADE_IMAGES}
      />
    );
  }

  return (
    <section
      id="designs-made"
      className="relative w-full bg-[#F4F4F2] text-[#121212] overflow-hidden"
    >
      <div
        ref={stageRef}
        className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
      >
        <CurvedRibbonStage
          title="DESIGNS I HAVE MADE"
          images={DESIGNS_MADE_IMAGES}
          direction="top-left-to-bottom-right"
          scrollProgressRef={scrollProgressRef}
        />
      </div>
    </section>
  );
}

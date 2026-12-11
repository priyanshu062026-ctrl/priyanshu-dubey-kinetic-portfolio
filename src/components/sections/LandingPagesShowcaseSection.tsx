import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CurvedRibbonStage,
  SHOWCASE_TEMP_IMAGES,
  StaticShowcaseSection,
  type ShowcaseImageItem,
} from './CurvedRibbonStage';

gsap.registerPlugin(ScrollTrigger);

interface LandingPagesShowcaseSectionProps {
  reducedMotion: boolean;
}

const GAMES_BUILT_IMAGES: readonly ShowcaseImageItem[] = [
  { id: 'game-1', src: '/games%20ss/Screenshot%202026-12-12%20001818.png', alt: 'Game screenshot 1' },
  { id: 'game-2', src: '/games%20ss/Screenshot%202026-12-12%20001907.png', alt: 'Game screenshot 2' },
  { id: 'game-3', src: '/games%20ss/Screenshot%202026-12-12%20002048.png', alt: 'Game screenshot 3' },
  { id: 'game-4', src: '/games%20ss/Screenshot%202026-12-12%20002132.png', alt: 'Game screenshot 4' },
] as const;

const STAGE1_END = 0.44;
const STAGE2_START = 0.56;

export function LandingPagesShowcaseSection({
  reducedMotion,
}: LandingPagesShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stage1PanelRef = useRef<HTMLDivElement>(null);
  const stage2PanelRef = useRef<HTMLDivElement>(null);
  const stage1ProgressRef = useRef(0);
  const stage2ProgressRef = useRef(0);
  const [activeStage, setActiveStage] = useState<'1' | 'both' | '2'>('1');

  useEffect(() => {
    if (reducedMotion) return;

    const stage = stageRef.current;
    const panel1 = stage1PanelRef.current;
    const panel2 = stage2PanelRef.current;
    if (!stage || !panel1 || !panel2) return;

    const setPanel1X = gsap.quickSetter(panel1, 'xPercent');
    const setPanel2X = gsap.quickSetter(panel2, 'xPercent');

    setPanel1X(0);
    setPanel2X(100);

    const st = ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * 5.4)}`,
      pin: true,
      scrub: true,
      refreshPriority: 8,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress;

        if (p <= STAGE1_END) {
          stage1ProgressRef.current = Math.min(1, Math.max(0, p / STAGE1_END));
          stage2ProgressRef.current = 0;
          setPanel1X(0);
          setPanel2X(100);
          setActiveStage((prev) => (prev === '1' ? prev : '1'));
        } else if (p < STAGE2_START) {
          const rawT = (p - STAGE1_END) / (STAGE2_START - STAGE1_END);
          const easedT = rawT * rawT * (3 - 2 * rawT);
          stage1ProgressRef.current = 1;
          stage2ProgressRef.current = 0;
          setPanel1X(-easedT * 100);
          setPanel2X((1 - easedT) * 100);
          setActiveStage((prev) => (prev === 'both' ? prev : 'both'));
        } else {
          stage1ProgressRef.current = 1;
          stage2ProgressRef.current = Math.min(
            1,
            Math.max(0, (p - STAGE2_START) / (1 - STAGE2_START))
          );
          setPanel1X(-100);
          setPanel2X(0);
          setActiveStage((prev) => (prev === '2' ? prev : '2'));
        }
      },
    });

    return () => {
      st.kill();
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <>
        <StaticShowcaseSection
          id="landing-pages"
          title="LANDING PAGES I HAVE DESIGNED"
          images={SHOWCASE_TEMP_IMAGES}
        />
        <StaticShowcaseSection
          id="games-built"
          title="GAMES I HAVE BUILT"
          images={GAMES_BUILT_IMAGES}
        />
      </>
    );
  }

  return (
    <section
      id="landing-pages"
      ref={sectionRef}
      className="relative w-full bg-[#F4F4F2] text-[#121212] overflow-hidden"
    >
      <div
        ref={stageRef}
        className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
      >
        {/* Stage 1: Landing Pages I Have Designed */}
        <div
          ref={stage1PanelRef}
          className="absolute inset-0 bg-[#F4F4F2] will-change-transform"
        >
          <CurvedRibbonStage
            title="LANDING PAGES I HAVE DESIGNED"
            images={SHOWCASE_TEMP_IMAGES}
            scrollProgressRef={stage1ProgressRef}
            active={activeStage !== '2'}
          />
        </div>

        {/* Stage 2: Games I Have Built (Slides in from right) */}
        <div
          id="games-built"
          ref={stage2PanelRef}
          className="absolute inset-0 bg-[#F4F4F2] will-change-transform"
        >
          <CurvedRibbonStage
            title="GAMES I HAVE BUILT"
            images={GAMES_BUILT_IMAGES}
            scrollProgressRef={stage2ProgressRef}
            active={activeStage !== '1'}
          />
        </div>
      </div>
    </section>
  );
}

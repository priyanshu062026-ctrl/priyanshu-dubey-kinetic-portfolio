import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/portfolioData';
import { ProjectMockupCard } from '../ui/ProjectMockupCard';

gsap.registerPlugin(ScrollTrigger);

interface WorksShowcaseSectionProps {
  reducedMotion: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onScrollToOffset: (y: number) => void;
}

const PHASE_A_END = 0.34;

export function WorksShowcaseSection({
  reducedMotion,
  onSelectProject,
  onScrollToOffset,
}: WorksShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const centerLabelRef = useRef<HTMLDivElement>(null);
  const leftRailRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [unfolded, setUnfolded] = useState(false);

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  useEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const stage = desktopStageRef.current;
      const centerLabel = centerLabelRef.current;
      const leftRail = leftRailRef.current;
      const cards = cardRefs.current.filter(Boolean) as HTMLButtonElement[];

      if (!stage || cards.length !== PROJECTS.length) return;

      const totalCards = PROJECTS.length;
      const easeMorph = gsap.parseEase('power2.inOut');

      const computeLayout = () => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cardW = cards[0]?.offsetWidth || Math.min(vw * 0.56, 780);
        const cardH = cardW * 0.625;
        const radius = Math.min(235, vh * 0.3, vw * 0.19);
        const hexScale = Math.min(0.28, (radius * 0.86) / Math.max(1, cardW));
        const pitch = cardH + 72;
        return { radius, hexScale, pitch };
      };

      let cachedLayout = computeLayout();

      const applyStateAtProgress = (progress: number) => {
        const { radius, hexScale, pitch } = cachedLayout;

        // Phase A (0 -> 0.34): Hexagonal orbit morphs smoothly into upright vertical column
        const morphT = gsap.utils.clamp(0, 1, progress / PHASE_A_END);
        const easedMorph = easeMorph(morphT);

        // Phase B (0.34 -> 1.0): Vertical editorial feed scroll through all 6 cards
        const feedT = gsap.utils.clamp(
          0,
          1,
          (progress - PHASE_A_END) / (1 - PHASE_A_END)
        );
        const feedFloat = feedT * (totalCards - 1);
        const feedOffsetY = feedFloat * pitch;

        const nearestIdx = Math.round(feedFloat);
        setActiveIndex((prev) => (prev === nearestIdx ? prev : nearestIdx));
        setUnfolded((prev) => {
          const next = morphT > 0.68;
          return prev === next ? prev : next;
        });

        if (centerLabel) {
          const labelAlpha = gsap.utils.clamp(0, 1, 1 - morphT * 1.45);
          gsap.set(centerLabel, {
            opacity: labelAlpha,
            scale: 1 - morphT * 0.08,
          });
        }

        if (leftRail) {
          const railAlpha = gsap.utils.clamp(0, 1, (morphT - 0.55) / 0.45);
          gsap.set(leftRail, {
            opacity: railAlpha,
            y: (1 - railAlpha) * 18,
          });
        }

        cards.forEach((card, i) => {
          const angleDeg = i * 60 - 90;
          const angleRad = (angleDeg * Math.PI) / 180;

          // Hexagonal orbit coordinates (rotated tangentially θ + 90°)
          const hexX = Math.cos(angleRad) * radius;
          const hexY = Math.sin(angleRad) * radius;
          const hexRot = i * 60;

          // Vertical feed target coordinates
          const stackX = 0;
          const stackY = i * pitch - feedOffsetY;
          const stackRot = 0;

          // Subtle focus depth in vertical feed
          const distFromActive = Math.abs(i - feedFloat);
          const feedScale = gsap.utils.clamp(0.92, 1, 1 - distFromActive * 0.06);
          const feedOpacity = gsap.utils.clamp(0.45, 1, 1 - distFromActive * 0.35);

          const x = gsap.utils.interpolate(hexX, stackX, easedMorph);
          const y = gsap.utils.interpolate(hexY, stackY, easedMorph);
          const rotation = gsap.utils.interpolate(hexRot, stackRot, easedMorph);
          const scale = gsap.utils.interpolate(hexScale, feedScale, easedMorph);
          const opacity = gsap.utils.interpolate(1, feedOpacity, easedMorph);

          gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            x,
            y,
            rotation,
            scale,
            opacity,
            zIndex: Math.round(20 - distFromActive * 4),
            force3D: true,
          });
        });
      };

      // Initialize hexagonal orbit cleanly before pinning
      applyStateAtProgress(0);

      const st = ScrollTrigger.create({
        trigger: stage,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * 4.2)}`,
        pin: true,
        scrub: 1,
        refreshPriority: 5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          applyStateAtProgress(self.progress);
        },
        onRefresh: (self) => {
          cachedLayout = computeLayout();
          applyStateAtProgress(self.progress);
        },
      });

      scrollTriggerRef.current = st;
    });

    return () => {
      scrollTriggerRef.current = null;
      mm.revert();
    };
  }, [reducedMotion]);

  const handleJumpProject = useCallback(
    (index: number) => {
      setActiveIndex(index);
      const st = scrollTriggerRef.current;
      if (st) {
        const targetProgress =
          PHASE_A_END +
          (index / Math.max(1, PROJECTS.length - 1)) * (1 - PHASE_A_END);
        const targetY = st.start + (st.end - st.start) * targetProgress;
        onScrollToOffset(targetY);
        return;
      }
      const mobileCard = document.getElementById(`work-card-${index}`);
      if (mobileCard) {
        mobileCard.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [onScrollToOffset, reducedMotion]
  );

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative z-10 w-full bg-[#F4F4F2] text-[#121212] isolation-auto"
    >
      {/* Desktop Pinned Three-Column Hexagonal -> Vertical Morph Stage */}
      {!reducedMotion && (
        <div
          ref={desktopStageRef}
          className="hidden md:block relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
        >
          <div className="relative h-full max-w-[1440px] mx-auto px-8 lg:px-12 grid grid-cols-12 grid-rows-1 items-center">
            {/* Left Rail: Sticky Active Project Title with Masked Vertical Slide */}
            <div
              ref={leftRailRef}
              className="col-span-4 relative z-30 pr-6 lg:pr-10 opacity-0 will-change-transform"
            >
              <span className="font-mono-tech text-[10px] font-medium tracking-[0.22em] uppercase text-[#525252] block mb-3">
                SELECTED BUILD · {activeProject.index} / 0{PROJECTS.length}
              </span>
              <div className="overflow-hidden min-h-[96px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <h3 className="text-2xl lg:text-[2rem] font-extrabold tracking-[-0.03em] uppercase leading-[1.06] text-[#121212]">
                      {activeProject.title}
                    </h3>
                    <p className="text-[13px] leading-snug text-[#525252] mt-2.5">
                      {activeProject.category}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="mt-6 inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.16em] uppercase text-[#121212] border-b border-black/35 hover:border-black pb-1 transition-colors"
              >
                OPEN CASE STUDY
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Right/Center Stage: Full-Height Morphing 6-Card Hexagonal -> Vertical Stack */}
            <div className="col-span-8 relative h-screen flex items-center justify-center">
              {/* Centered WORKS '26 Label inside Hexagonal Ring */}
              <div
                ref={centerLabelRef}
                className="pointer-events-none select-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 will-change-transform"
              >
                <span className="font-mono-tech text-[10px] font-medium tracking-[0.26em] uppercase text-[#525252] mb-2">
                  SELECTED ARCHIVE
                </span>
                <h2 className="text-3xl lg:text-[2.25rem] font-extrabold tracking-[-0.03em] leading-none uppercase text-[#121212]">
                  WORKS &apos;26
                </h2>
                <span className="font-mono-tech text-[9px] tracking-[0.22em] uppercase text-[#737373] mt-3">
                  0{PROJECTS.length} BUILDS · SCROLL
                </span>
              </div>

              {/* 6 Morphing Project Cards (centered exclusively via GSAP xPercent/yPercent) */}
              {PROJECTS.map((project, index) => (
                <button
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => {
                    if (unfolded && index === activeIndex) {
                      onSelectProject(project);
                    } else {
                      handleJumpProject(index);
                    }
                  }}
                  aria-label={`Inspect ${project.title}`}
                  className="absolute left-1/2 top-1/2 w-[min(56vw,780px)] text-left rounded-xl focus-visible:outline-2 focus-visible:outline-black will-change-transform group"
                >
                  <ProjectMockupCard
                    project={project}
                    className="transition-shadow duration-200 group-hover:border-black/40"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile (<768px) & Reduced Motion Clean Editorial Vertical Feed */}
      <div
        className={`${
          reducedMotion ? 'block' : 'block md:hidden'
        } max-w-[1200px] mx-auto px-6 py-20`}
      >
        <div className="mb-12 flex items-end justify-between border-b border-black/12 pb-6">
          <div>
            <span className="font-mono-tech text-[10px] font-medium tracking-[0.24em] uppercase text-[#525252] block mb-2.5">
              SELECTED ARCHIVE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-none uppercase text-[#121212]">
              WORKS &apos;26
            </h2>
          </div>
          <span className="font-mono-tech text-[11px] font-medium tracking-[0.16em] text-[#525252]">
            0{PROJECTS.length} BUILDS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          {PROJECTS.map((project, index) => (
            <button
              key={project.id}
              id={`work-card-${index}`}
              type="button"
              onClick={() => onSelectProject(project)}
              className="text-left group"
            >
              <ProjectMockupCard project={project} />
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold tracking-[-0.025em] uppercase text-[#121212]">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#525252] mt-1">
                    {project.category}
                  </p>
                </div>
                <span className="font-mono-tech text-[11px] font-medium tracking-[0.16em] uppercase text-[#121212] shrink-0">
                  {project.index} ↗
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

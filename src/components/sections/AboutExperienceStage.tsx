import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ABOUT_SLIDES,
  PORTFOLIO_ASSETS,
  PORTFOLIO_IDENTITY,
} from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface AboutExperienceStageProps {
  reducedMotion: boolean;
  onScrollToOffset: (y: number) => void;
  onRegisterExperienceJump?: (jumpFn: (() => void) | null) => void;
}

const PHASE_1_END = 0.2;

export function AboutExperienceStage({
  reducedMotion,
  onScrollToOffset,
  onRegisterExperienceJump,
}: AboutExperienceStageProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Phase 1 refs: Woodcut castle backdrop blur+fade + ABOUT/ME split left/right
  const woodcutLayerRef = useRef<HTMLDivElement>(null);
  const wordAboutRef = useRef<HTMLSpanElement>(null);
  const wordMeRef = useRef<HTMLSpanElement>(null);

  // Mobile Phase 1 refs
  const mobileIntroRef = useRef<HTMLDivElement>(null);
  const mobileWoodcutRef = useRef<HTMLDivElement>(null);
  const mobileWordAboutRef = useRef<HTMLSpanElement>(null);
  const mobileWordMeRef = useRef<HTMLSpanElement>(null);

  // Phase 2 refs: New ABOUT ME layout (28% static portrait | 72% horizontal 5-slide track)
  const newLayoutStageRef = useRef<HTMLDivElement>(null);
  const rightViewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const watermarkTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [woodcutError, setWoodcutError] = useState(false);
  const [spotlightError, setSpotlightError] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const section = sectionRef.current;
      const woodcutLayer = woodcutLayerRef.current;
      const wordAbout = wordAboutRef.current;
      const wordMe = wordMeRef.current;
      const newLayoutStage = newLayoutStageRef.current;
      const rightViewport = rightViewportRef.current;
      const track = trackRef.current;
      const watermark = watermarkTrackRef.current;
      const progressBar = progressBarRef.current;

      if (
        !section ||
        !woodcutLayer ||
        !wordAbout ||
        !wordMe ||
        !newLayoutStage ||
        !rightViewport ||
        !track
      ) {
        return;
      }

      const getHorizontalScrollAmount = () =>
        Math.max(0, track.scrollWidth - rightViewport.clientWidth);

      const totalSteps = Math.max(1, ABOUT_SLIDES.length - 1);

      // Initial states
      gsap.set(woodcutLayer, {
        opacity: 1,
        scale: 1.06,
      });
      gsap.set(wordAbout, { x: 0, opacity: 1 });
      gsap.set(wordMe, { x: 0, opacity: 1 });

      gsap.set(newLayoutStage, { opacity: 0, pointerEvents: 'none' });
      gsap.set(track, { x: 0 });
      if (watermark) gsap.set(watermark, { x: 0 });
      if (progressBar) gsap.set(progressBar, { scaleX: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () =>
            `+=${Math.round(
              window.innerHeight * 0.9 +
                Math.max(window.innerHeight * 1.4, getHorizontalScrollAmount() * 0.85)
            )}`,
          pin: true,
          scrub: 1,
          refreshPriority: 10,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            newLayoutStage.style.pointerEvents =
              p >= PHASE_1_END * 0.65 ? 'auto' : 'none';

            const phase2Progress = gsap.utils.clamp(
              0,
              1,
              (p - PHASE_1_END) / (1 - PHASE_1_END)
            );
            if (progressBar) {
              gsap.set(progressBar, { scaleX: phase2Progress });
            }
            const nextIdx = Math.min(
              ABOUT_SLIDES.length - 1,
              Math.max(0, Math.round(phase2Progress * totalSteps))
            );
            setActiveSlideIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      // ================================================================
      // PHASE 1 (0.00 -> 0.20):
      // - ABOUT glides left & fades, ME glides right & fades
      // - Castle woodcut background blurs & fades out
      // - New ABOUT ME 5-section layout fades in simultaneously
      // ================================================================
      tl.to(
        wordAbout,
        {
          x: '-42vw',
          opacity: 0,
          duration: PHASE_1_END,
          ease: 'power2.inOut',
        },
        0
      );

      tl.to(
        wordMe,
        {
          x: '42vw',
          opacity: 0,
          duration: PHASE_1_END,
          ease: 'power2.inOut',
        },
        0
      );

      tl.to(
        woodcutLayer,
        {
          opacity: 0,
          scale: 1.12,
          duration: PHASE_1_END,
          ease: 'power2.inOut',
        },
        0
      );

      tl.to(
        newLayoutStage,
        {
          opacity: 1,
          duration: PHASE_1_END,
          ease: 'power2.inOut',
        },
        0
      );

      // ================================================================
      // PHASE 2 (0.20 -> 1.00):
      // Static Bottom-Left Portrait (28%) | Horizontal Scrub Track (72%)
      // 5 Sections: PRIYANSHU DUBEY -> FRONTEND DEVELOPER -> SKILL SET
      //             -> WHAT I CAN DO -> WHAT I CAN NOT DO
      // ================================================================
      tl.to(
        track,
        {
          x: () => -getHorizontalScrollAmount(),
          duration: 1 - PHASE_1_END,
          ease: 'none',
        },
        PHASE_1_END
      );

      if (watermark) {
        tl.to(
          watermark,
          {
            x: () => -getHorizontalScrollAmount() * 0.55,
            duration: 1 - PHASE_1_END,
            ease: 'none',
          },
          PHASE_1_END
        );
      }
    });

    mm.add('(max-width: 767px)', () => {
      const mobileIntro = mobileIntroRef.current;
      const mobileWoodcut = mobileWoodcutRef.current;
      const mobileAbout = mobileWordAboutRef.current;
      const mobileMe = mobileWordMeRef.current;

      if (mobileIntro && mobileWoodcut && mobileAbout && mobileMe) {
        gsap.set(mobileWoodcut, { opacity: 1, scale: 1.06 });
        gsap.set(mobileAbout, { x: 0, opacity: 1 });
        gsap.set(mobileMe, { x: 0, opacity: 1 });

        const mobileTl = gsap.timeline({
          scrollTrigger: {
            trigger: mobileIntro,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 0.7)}`,
            pin: true,
            scrub: 1,
            refreshPriority: 10,
            invalidateOnRefresh: true,
          },
        });

        mobileTl.to(
          mobileAbout,
          { x: '-38vw', opacity: 0, duration: 1, ease: 'power2.inOut' },
          0
        );
        mobileTl.to(
          mobileMe,
          { x: '38vw', opacity: 0, duration: 1, ease: 'power2.inOut' },
          0
        );
        mobileTl.to(
          mobileWoodcut,
          {
            opacity: 0,
            scale: 1.12,
            duration: 1,
            ease: 'power2.inOut',
          },
          0
        );
      }

      const slideCards = sectionRef.current?.querySelectorAll('.about-slide-card');
      slideCards?.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    });

    return () => {
      scrollTriggerRef.current = null;
      mm.revert();
    };
  }, [reducedMotion]);

  const handleJumpToSkillSet = useCallback(() => {
    const st = scrollTriggerRef.current;
    if (st) {
      const skillIndex = ABOUT_SLIDES.findIndex((s) => s.id === 'skill-set');
      const idx = skillIndex >= 0 ? skillIndex : 0;
      const phase2Target = idx / Math.max(1, ABOUT_SLIDES.length - 1);
      const totalProgress = PHASE_1_END + phase2Target * (1 - PHASE_1_END);
      const targetY = st.start + (st.end - st.start) * totalProgress;
      onScrollToOffset(targetY);
      return;
    }
    const mobileAnchor = document.getElementById('about-slide-skill-set');
    if (mobileAnchor) {
      mobileAnchor.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [onScrollToOffset, reducedMotion]);

  useEffect(() => {
    if (!onRegisterExperienceJump) return;
    onRegisterExperienceJump(handleJumpToSkillSet);
    return () => onRegisterExperienceJump(null);
  }, [onRegisterExperienceJump, handleJumpToSkillSet]);

  const handleJumpSlide = useCallback(
    (index: number) => {
      setActiveSlideIndex(index);
      const st = scrollTriggerRef.current;
      if (st) {
        const phase2Target = index / Math.max(1, ABOUT_SLIDES.length - 1);
        const totalProgress = PHASE_1_END + phase2Target * (1 - PHASE_1_END);
        const targetY = st.start + (st.end - st.start) * totalProgress;
        onScrollToOffset(targetY);
        return;
      }

      const slide = ABOUT_SLIDES[index];
      if (!slide) return;
      const targetEl = document.getElementById(`about-slide-${slide.id}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [onScrollToOffset, reducedMotion]
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen md:h-screen overflow-hidden bg-[#0B0B0B] text-[#F5F5F5]"
    >
      {/* =====================================================================
          DESKTOP PHASE 1 LAYERS:
          Woodcut Castle Backdrop (blurs + fades) + Split ABOUT / ME (left / right)
         ===================================================================== */}
      {!reducedMotion && (
        <>
          <div
            ref={woodcutLayerRef}
            className="hidden md:block pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0B0B0B] will-change-[transform,opacity,filter]"
            aria-hidden="true"
          >
            {!woodcutError ? (
              <img
                src={PORTFOLIO_ASSETS.aboutWoodcut}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setWoodcutError(true)}
                className="w-full h-full object-cover scale-[1.12] opacity-85 grayscale contrast-125"
              />
            ) : (
              <div className="w-full h-full bg-[#111111]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/75" />
          </div>

          <div
            aria-hidden="true"
            className="hidden md:flex pointer-events-none absolute inset-0 z-20 flex-col items-center justify-center select-none"
          >
            <span
              ref={wordAboutRef}
              className="block font-extrabold uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(3rem,6.5vw,6rem)] text-white will-change-transform"
            >
              ABOUT
            </span>
            <span
              ref={wordMeRef}
              className="block font-extrabold uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(3rem,6.5vw,6rem)] text-white will-change-transform"
            >
              ME
            </span>
          </div>
          {/* MOBILE PHASE 1 INTRO: Woodcut Backdrop Blur+Fade & ABOUT/ME Split */}
          <div
            ref={mobileIntroRef}
            className="md:hidden relative h-screen w-full overflow-hidden bg-[#0B0B0B]"
          >
            <div
              ref={mobileWoodcutRef}
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0B0B0B] will-change-[transform,opacity,filter]"
              aria-hidden="true"
            >
              {!woodcutError ? (
                <img
                  src={PORTFOLIO_ASSETS.aboutWoodcut}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setWoodcutError(true)}
                  className="w-full h-full object-cover scale-[1.12] opacity-85 grayscale contrast-125"
                />
              ) : (
                <div className="w-full h-full bg-[#111111]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/75" />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center select-none"
            >
              <span
                ref={mobileWordAboutRef}
                className="block font-extrabold uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(3.25rem,14vw,5.5rem)] text-white will-change-transform"
              >
                ABOUT
              </span>
              <span
                ref={mobileWordMeRef}
                className="block font-extrabold uppercase tracking-[-0.045em] leading-[0.95] text-[clamp(3.25rem,14vw,5.5rem)] text-white will-change-transform"
              >
                ME
              </span>
            </div>
          </div>
        </>
      )}

      {/* =====================================================================
          ABOUT ME LAYOUT (Fades in simultaneously as castle blurs/fades & ABOUT/ME split):
          STATIC BOTTOM-LEFT PORTRAIT (28%) | HORIZONTAL 5-SLIDE TRACK (72%)
          PRIYANSHU DUBEY -> FRONTEND DEVELOPER -> SKILL SET -> WHAT I CAN DO -> WHAT I CAN NOT DO
         ===================================================================== */}
      <div
        id="experience-mobile-anchor"
        ref={newLayoutStageRef}
        className={`relative z-10 flex flex-col md:flex-row min-h-screen md:h-screen w-full bg-transparent overflow-hidden will-change-[opacity] ${
          reducedMotion ? '' : 'md:opacity-0'
        }`}
      >
        {/* LEFT 28% — STATIC BOTTOM-ANCHORED PORTRAIT WITH TOP BREATHING ROOM */}
        <aside className="w-full md:w-[28%] md:flex-[0_0_28%] md:h-full relative shrink-0 z-10 flex items-end justify-center pt-20 md:pt-28 border-b md:border-b-0 md:border-r border-white/10 bg-transparent overflow-hidden">
          <div className="relative w-full h-72 sm:h-80 md:h-[82%] overflow-hidden">
            {!spotlightError ? (
              <img
                src={PORTFOLIO_ASSETS.aboutSpotlight}
                alt={PORTFOLIO_IDENTITY.fullName}
                referrerPolicy="no-referrer"
                onError={() => setSpotlightError(true)}
                className="w-full h-full object-cover object-top select-none pointer-events-none"
              />
            ) : (
              <div className="w-full h-full bg-[#121212]" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0B0B0B] to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#0B0B0B] to-transparent pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0B0B0B]/70 to-transparent pointer-events-none"
            />
          </div>
        </aside>

        {/* RIGHT 72% — CLIPPED HORIZONTAL SCROLL-JACKED 5-SECTION VIEWPORT */}
        <div
          ref={rightViewportRef}
          className="w-full md:w-[72%] md:flex-[0_0_72%] flex-1 md:h-full relative overflow-hidden flex flex-col justify-between pt-8 md:pt-20 bg-transparent"
        >
          {/* Background Watermark Track (0.55x Parallax) */}
          <div
            aria-hidden="true"
            className="hidden md:flex pointer-events-none select-none absolute inset-0 z-0 items-center overflow-hidden"
          >
            <div
              ref={watermarkTrackRef}
              className="flex items-center whitespace-nowrap gap-32 pl-16 will-change-transform"
            >
              {ABOUT_SLIDES.map((slide) => (
                <span
                  key={`wm-${slide.id}`}
                  className="font-extrabold uppercase tracking-[-0.04em] text-[clamp(6rem,14vw,12rem)] text-white/[0.04] leading-none"
                >
                  {slide.watermarkLabel}
                </span>
              ))}
            </div>
          </div>

          {/* Foreground Horizontal 5-Slide Track */}
          <div className="relative z-10 flex-1 flex items-center overflow-visible md:overflow-hidden py-10 md:py-0">
            <div
              ref={trackRef}
              className="flex flex-col md:flex-row w-full md:w-max will-change-transform gap-16 md:gap-0"
            >
              {ABOUT_SLIDES.map((slide) => (
                <div
                  key={slide.id}
                  id={`about-slide-${slide.id}`}
                  className="about-slide-card w-full md:w-[72vw] shrink-0 px-6 sm:px-10 md:px-14 lg:px-20 flex flex-col justify-center"
                >
                  <div className="max-w-[780px] mx-auto w-full">
                    {/* Centered Monumental Heading */}
                    <div className="text-center">
                      <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-white/45 block mb-3">
                        {slide.index} / 0{ABOUT_SLIDES.length} · ABOUT ME
                      </span>
                      <h3 className="font-extrabold uppercase tracking-[0.06em] leading-[0.98] text-[clamp(2.1rem,4.8vw,4.25rem)] text-[#F5F5F5]">
                        {slide.heading}
                      </h3>
                    </div>

                    {/* Intro paragraph left-aligned directly beneath centered heading */}
                    <p className="mt-6 md:mt-7 text-left text-sm sm:text-[15px] md:text-[17px] leading-relaxed text-white/75">
                      {slide.intro}
                    </p>

                    {slide.statement ? (
                      <div className="mt-7 md:mt-8 pt-6 border-t border-white/12">
                        <p className="text-base sm:text-lg md:text-[19px] font-bold leading-[1.65] tracking-[-0.01em] text-[#F5F5F5]">
                          {slide.statement}
                        </p>
                        {slide.quote && (
                          <p
                            className="mt-8 text-center text-lg sm:text-xl md:text-2xl italic text-white/85"
                            style={{ fontFamily: "'Georgia', 'Times New Roman', cursive, serif" }}
                          >
                            {slide.quote}
                          </p>
                        )}
                      </div>
                    ) : (
                      /* Clean 2-Column Bulleted List aligned beneath intro */
                      <div className="mt-7 md:mt-8 pt-6 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-3">
                        <ul className="space-y-3">
                          {slide.leftColumn.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 font-mono-tech text-[11px] md:text-[12.5px] tracking-[0.08em] uppercase text-white/90 leading-snug"
                            >
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-white/80 shrink-0 mt-[6px]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <ul className="space-y-3">
                          {slide.rightColumn.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 font-mono-tech text-[11px] md:text-[12.5px] tracking-[0.08em] uppercase text-white/90 leading-snug"
                            >
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-white/80 shrink-0 mt-[6px]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Progress Hairline confined cleanly to Right 72% Pane */}
          <div className="relative z-20 w-full px-6 sm:px-10 md:px-14 lg:px-20 pb-6 md:pb-8 shrink-0">
            <div className="h-[1px] w-full bg-white/10 overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-white origin-left scale-x-0 will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

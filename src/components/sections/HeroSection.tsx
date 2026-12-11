import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_ASSETS, PORTFOLIO_IDENTITY } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  revealReady: boolean;
  reducedMotion: boolean;
}

export function HeroSection({ revealReady, reducedMotion }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const metaLeftRef = useRef<HTMLDivElement>(null);
  const metaRightRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  // Entrance stagger (overlaps 0.15s with Preloader exit)
  useEffect(() => {
    if (!revealReady || reducedMotion) return;

    const ctx = gsap.context(() => {
      const lines = headlineRef.current?.querySelectorAll('.hero-line');
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { yPercent: 32, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
          }
        );
      }

      if (portraitRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { y: 36, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.95,
            delay: 0.1,
            ease: 'power3.out',
          }
        );
      }

      gsap.fromTo(
        [metaLeftRef.current, metaRightRef.current],
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.25,
          stagger: 0.08,
          ease: 'power2.out',
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [revealReady, reducedMotion]);

  // Scrubbed parallax scroll exit
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (!sectionRef.current || !headlineRef.current || !portraitRef.current) return;

      const exitTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      exitTl.to(
        headlineRef.current,
        {
          y: -80,
          opacity: 0.35,
          ease: 'none',
        },
        0
      );

      exitTl.to(
        portraitRef.current,
        {
          y: -30,
          opacity: 0.5,
          ease: 'none',
        },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen lg:h-screen lg:min-h-[580px] w-full bg-[#F4F4F2] text-[#121212] overflow-hidden flex flex-col justify-between pt-16 md:pt-20 pb-4 md:pb-6 px-6 md:px-12"
    >
      {/* Monumental Centerpiece: Two-Line Display Heading + Anchored Cutout Portrait */}
      <div className="relative flex-1 min-h-0 flex flex-col items-center justify-start max-w-[1440px] w-full mx-auto pt-2 sm:pt-3 md:pt-4">
        <div
          ref={headlineRef}
          className="relative z-10 text-center select-none will-change-transform"
        >
          <p className="hero-line font-mono-tech text-[10px] sm:text-[11px] font-medium tracking-[0.26em] uppercase text-[#525252] mb-3 md:mb-4">
            {PORTFOLIO_IDENTITY.fullName} · {PORTFOLIO_IDENTITY.roleTitle} · {PORTFOLIO_IDENTITY.subtitleTag}
          </p>
          <h1 className="font-extrabold uppercase tracking-[-0.035em] [word-spacing:0.06em] leading-[0.9] text-[clamp(2.65rem,8vw,7.25rem)] text-[#121212] editorial-balance">
            <span className="hero-line block">{PORTFOLIO_IDENTITY.heroHeadline[0]}</span>
            <span className="hero-line block">{PORTFOLIO_IDENTITY.heroHeadline[1]}</span>
          </h1>
        </div>

        {/* Cutout Portrait anchored to bottom rail, overlapping lower headline */}
        <div className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
          <div
            ref={portraitRef}
            className="w-[250px] sm:w-[300px] md:w-[360px] lg:w-[410px] h-[40vh] sm:h-[44vh] md:h-[48vh] lg:h-[51vh] max-h-[500px] will-change-transform flex items-end justify-center"
          >
            {!imgError ? (
              <img
                src={PORTFOLIO_ASSETS.heroSilhouette}
                alt="Portrait of Priyanshu Dubey"
                referrerPolicy="no-referrer"
                decoding="async"
                onError={() => setImgError(true)}
                style={{
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 93%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 93%, rgba(0,0,0,0) 100%)',
                }}
                className="w-full h-full object-contain object-bottom contrast-[1.03] drop-shadow-[0_14px_30px_rgba(0,0,0,0.14)]"
              />
            ) : (
              <div className="w-full h-full flex items-end justify-center hero-portrait-mask">
                <svg
                  viewBox="0 0 320 420"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="rimGlow" cx="50%" cy="42%" r="48%">
                      <stop offset="65%" stopColor="#121212" />
                      <stop offset="94%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#F4F4F2" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <ellipse cx="160" cy="175" rx="68" ry="86" fill="#0B0B0B" />
                  <path
                    d="M42 420 C52 318, 95 280, 160 280 C225 280, 268 318, 278 420 Z"
                    fill="#0B0B0B"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Corner Metadata Rail */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8 pt-4 md:pt-5 border-t border-black/12">
        <div
          ref={metaLeftRef}
          className="flex flex-col gap-1.5"
        >
          <span className="font-mono-tech text-[11px] font-semibold tracking-[0.16em] uppercase text-[#121212]">
            {PORTFOLIO_IDENTITY.location} · {PORTFOLIO_IDENTITY.year}
          </span>
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#525252]">
            {PORTFOLIO_IDENTITY.experienceYears} · SCROLL TO EXPLORE
          </span>
        </div>

        <div
          ref={metaRightRef}
          className="flex flex-col sm:flex-row sm:items-end gap-5 md:gap-10 max-w-xl"
        >
          <p className="text-[13px] leading-[1.55] text-[#404040] max-w-[320px]">
            {PORTFOLIO_IDENTITY.heroBio}
          </p>
          <div className="flex flex-col gap-1.5 shrink-0 sm:text-right">
            {PORTFOLIO_IDENTITY.disciplines.map((item) => (
              <span
                key={item}
                className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase text-[#121212]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

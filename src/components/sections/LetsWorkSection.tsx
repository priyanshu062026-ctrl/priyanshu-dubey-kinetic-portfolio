import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface LetsWorkSectionProps {
  reducedMotion: boolean;
  onOpenContact: () => void;
}

interface SocialCardItem {
  id: string;
  index: string;
  platform: string;
  handle: string;
  description: string;
  cta: string;
  href: string;
  accent: string;
  icon: 'instagram' | 'youtube' | 'email' | 'web';
}

const SOCIAL_CARDS: SocialCardItem[] = [
  {
    id: 'instagram',
    index: '01',
    platform: 'INSTAGRAM',
    handle: '@the_priyanhu_dubey_',
    description:
      'Behind-the-scenes UI experiments, motion studies, and direct DMs — we respond within 24 hours.',
    cta: 'FOLLOW ON INSTAGRAM',
    href: 'https://www.instagram.com/the_priyanhu_dubey_/',
    accent: 'from-pink-500/20 to-orange-400/10',
    icon: 'instagram',
  },
  {
    id: 'youtube',
    index: '02',
    platform: 'YOUTUBE',
    handle: '@PromptXPriyanshuDubey',
    description:
      'Product walkthroughs, PromptX AI workflows, and kinetic frontend build breakdowns.',
    cta: 'VISIT CHANNEL',
    href: 'https://www.youtube.com/@PromptXPriyanshuDubey',
    accent: 'from-red-500/20 to-rose-500/10',
    icon: 'youtube',
  },
  {
    id: 'email',
    index: '03',
    platform: 'DIRECT EMAIL',
    handle: PORTFOLIO_IDENTITY.email,
    description:
      'For freelance builds, creative direction, or project collaborations. Typical response under 4 hours.',
    cta: 'SEND AN EMAIL',
    href: `mailto:${PORTFOLIO_IDENTITY.email}`,
    accent: 'from-cyan-400/20 to-sky-500/10',
    icon: 'email',
  },
  {
    id: 'showcase-hub',
    index: '04',
    platform: 'PROJECT ARCHIVE',
    handle: 'prid-labs.vercel.app',
    description:
      'Explore live production builds, interactive experiments, and shipped web apps in my project archive.',
    cta: 'OPEN ARCHIVE',
    href: PORTFOLIO_IDENTITY.infraUrl,
    accent: 'from-emerald-400/20 to-teal-500/10',
    icon: 'web',
  },
];

function SocialIcon({
  type,
  size = 'md',
}: {
  type: SocialCardItem['icon'];
  size?: 'sm' | 'md';
}) {
  const dim = size === 'sm' ? 'w-6 h-6' : 'w-10 h-10';

  switch (type) {
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className={dim}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`ig-grad-${size}`} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="50%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="6" fill={`url(#ig-grad-${size})`} />
          <rect
            x="6"
            y="6"
            width="12"
            height="12"
            rx="3.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="2.8" fill="none" stroke="#FFFFFF" strokeWidth="1.75" />
          <circle cx="15.8" cy="8.2" r="0.95" fill="#FFFFFF" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={dim} aria-hidden="true">
          <rect x="1.5" y="4.5" width="21" height="15" rx="4.2" fill="#FF0000" />
          <path d="M10 9.2L15.6 12L10 14.8V9.2Z" fill="#FFFFFF" />
        </svg>
      );
    case 'email':
      return (
        <svg viewBox="0 0 24 24" className={dim} aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="3" fill="#FFFFFF" />
          <path d="M2 7.5L12 14L22 7.5V6.5C22 5.12 20.88 4 19.5 4H18.5L12 9L5.5 4H4.5C3.12 4 2 5.12 2 6.5V7.5Z" fill="#EA4335" />
          <path d="M2 7.5V17.5C2 18.88 3.12 20 4.5 20H6V10.1L2 7.5Z" fill="#4285F4" />
          <path d="M22 7.5V17.5C22 18.88 20.88 20 19.5 20H18V10.1L22 7.5Z" fill="#34A853" />
          <path d="M6 10.1V4.4L12 9L6 10.1Z" fill="#C5221F" />
          <path d="M18 10.1V4.4L12 9L18 10.1Z" fill="#FBBC05" />
        </svg>
      );
    case 'web':
      return (
        <svg viewBox="0 0 24 24" className={dim} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#10B981" />
          <circle cx="12" cy="12" r="7.5" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="3.6" ry="7.5" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="4.8" y1="12" x2="19.2" y2="12" stroke="#FFFFFF" strokeWidth="1.4" />
          <line x1="6" y1="8.5" x2="18" y2="8.5" stroke="#FFFFFF" strokeWidth="1.2" />
          <line x1="6" y1="15.5" x2="18" y2="15.5" stroke="#FFFFFF" strokeWidth="1.2" />
        </svg>
      );
  }
}

export function LetsWorkSection({
  reducedMotion,
  onOpenContact,
}: LetsWorkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const stage = desktopStageRef.current;
      const pill = pillRef.current;
      const drawer = drawerRef.current;
      const track = trackRef.current;
      const progress = progressRef.current;

      if (!stage || !pill || !drawer || !track) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 2.6)}`,
          pin: true,
          scrub: true,
          refreshPriority: 6,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: Right social pill fades/shrinks before the horizontal social cards drawer expands
      tl.to(
        pill,
        {
          x: 60,
          opacity: 0,
          duration: 0.14,
          ease: 'power2.in',
        },
        0
      );

      tl.fromTo(
        drawer,
        {
          xPercent: 100,
          opacity: 0,
        },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.42,
          ease: 'power3.out',
        },
        0.12
      );

      // Phase 2: Horizontal card track scrolls just like AboutExperienceStage
      tl.to(
        track,
        {
          x: () => -(track.scrollWidth - drawer.clientWidth + 48),
          duration: 1.2,
          ease: 'none',
        },
        0.55
      );

      if (progress) {
        tl.to(
          progress,
          {
            scaleX: 1,
            duration: 1.2,
            ease: 'none',
          },
          0.55
        );
      }
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="lets-work"
      ref={sectionRef}
      className="relative w-full bg-[#0B0B0B] text-[#F5F5F5] overflow-hidden"
    >
      {/* Desktop Pinned Stage (background locked statically inside pinned viewport) */}
      {!reducedMotion && (
        <div
          ref={desktopStageRef}
          className="hidden md:flex relative h-screen w-full items-center overflow-hidden bg-[#0B0B0B]"
        >
          <img
            src="/works_starry_woodcut_1796585408104.jpg"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-35 pointer-events-none select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/75 via-[#0B0B0B]/55 to-[#0B0B0B]/85 pointer-events-none"
          />
          {/* Main Left Editorial Prompt (sized to stay unclipped beside the right drawer) */}
          <div className="relative z-10 w-full md:w-[36vw] lg:w-[42vw] px-6 md:px-10 lg:px-12 shrink-0">
            <h2 className="font-extrabold uppercase tracking-[-0.04em] leading-[0.92] text-[clamp(2.25rem,4.3vw,4.5rem)] select-none">
              <span className="block text-[#F5F5F5]">LET&apos;S WORK</span>
              <span className="block bg-gradient-to-r from-[#E0F7FA] via-[#67E8F9] to-[#06B6D4] bg-clip-text text-transparent">
                TOGETHER.
              </span>
            </h2>

            <div className="mt-8 lg:mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm sm:text-base font-medium text-white/85">
                Have a channel or creative project in mind?
              </p>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-3 font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase text-[#F5F5F5] hover:text-[#67E8F9] transition-colors shrink-0 group"
              >
                <span>SAY HELLO</span>
                <span className="w-9 h-9 rounded-full border border-white/25 group-hover:border-[#67E8F9] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Floating Social Pill Bar (initial state) */}
          <div
            ref={pillRef}
            className="absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20 bg-white text-[#121212] rounded-full py-3.5 px-2.5 flex flex-col items-center gap-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] will-change-transform"
          >
            {SOCIAL_CARDS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={item.platform}
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/8 transition-colors"
              >
                <SocialIcon type={item.icon} size="sm" />
              </a>
            ))}
          </div>

          {/* Expanded Social Cards Drawer (slides in from right & scrolls horizontally) */}
          <div
            ref={drawerRef}
            className="absolute inset-y-0 right-0 w-full md:w-[64vw] lg:w-[58vw] z-30 bg-[#0B0B0B]/98 border-l border-white/15 flex flex-col justify-center px-8 lg:px-14 opacity-0 will-change-transform"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.22em] uppercase text-white/50">
                CONNECT · DIRECT CHANNELS
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#67E8F9]">
                0{SOCIAL_CARDS.length} CHANNELS
              </span>
            </div>

            <div className="overflow-hidden">
              <div
                ref={trackRef}
                className="flex items-stretch gap-6 w-max will-change-transform"
              >
                {SOCIAL_CARDS.map((card) => (
                  <a
                    key={card.id}
                    href={card.href}
                    target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`w-[320px] lg:w-[360px] shrink-0 rounded-2xl border border-white/15 bg-gradient-to-br ${card.accent} p-7 flex flex-col justify-between hover:border-white/40 transition-colors group`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="flex items-center justify-center">
                          <SocialIcon type={card.icon} size="md" />
                        </span>
                        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-white/50">
                          {card.index}
                        </span>
                      </div>
                      <h3 className="text-xl font-extrabold tracking-[-0.02em] uppercase text-[#F5F5F5]">
                        {card.platform}
                      </h3>
                      <p className="font-mono-tech text-xs text-[#67E8F9] mt-1">
                        {card.handle}
                      </p>
                      <p className="text-sm leading-relaxed text-white/75 mt-4">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-white/12 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] uppercase text-white/85 group-hover:text-white">
                      <span>{card.cta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 h-[1px] w-full bg-white/12 overflow-hidden">
              <div
                ref={progressRef}
                className="h-full w-full bg-[#67E8F9] origin-left scale-x-0 will-change-transform"
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Reduced Motion Fallback */}
      <div
        className={`${
          reducedMotion ? 'block' : 'block md:hidden'
        } relative z-10 max-w-[1200px] mx-auto px-6 py-20 overflow-hidden`}
      >
        <img
          src="/works_starry_woodcut_1796585408104.jpg"
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35 pointer-events-none select-none -z-10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/75 via-[#0B0B0B]/55 to-[#0B0B0B]/85 pointer-events-none -z-10"
        />
        <h2 className="font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-[clamp(2.5rem,11vw,4.5rem)]">
          <span className="block text-[#F5F5F5]">LET&apos;S WORK</span>
          <span className="block bg-gradient-to-r from-[#E0F7FA] via-[#67E8F9] to-[#06B6D4] bg-clip-text text-transparent">
            TOGETHER.
          </span>
        </h2>

        <div className="mt-8 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-white/80">
            Have a channel or creative project in mind?
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2.5 font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase text-[#F5F5F5]"
          >
            <span>SAY HELLO</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SOCIAL_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.href}
              target={card.href.startsWith('http') ? '_blank' : undefined}
              rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="rounded-xl border border-white/15 bg-white/5 p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center justify-center">
                  <SocialIcon type={card.icon} size="md" />
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/60" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold uppercase text-[#F5F5F5]">
                  {card.platform}
                </h3>
                <p className="font-mono-tech text-[11px] text-[#67E8F9] mt-0.5">
                  {card.handle}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

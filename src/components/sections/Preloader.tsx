import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { PORTFOLIO_IDENTITY } from '../../data/portfolioData';

interface PreloaderProps {
  reducedMotion: boolean;
  onRevealStart: () => void;
  onComplete: () => void;
}

/**
 * Generates a closed radial sine-wave ring path (9 organic lobes)
 * around (cx, cy) with smooth cubic-like sampling for seamless stroke drawing.
 */
function buildOrganicWaveRingPath(
  cx: number,
  cy: number,
  baseRadius: number,
  amplitude: number,
  lobes: number,
  samples = 240
): string {
  const parts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const theta = (i / samples) * Math.PI * 2 - Math.PI / 2;
    const r = baseRadius + Math.sin(theta * lobes) * amplitude;
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r;
    parts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

export function Preloader({
  reducedMotion,
  onRevealStart,
  onComplete,
}: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const periodRef = useRef<HTMLSpanElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);

  const wavePath = useMemo(
    () => buildOrganicWaveRingPath(220, 220, 178, 12, 9, 260),
    []
  );

  useEffect(() => {
    if (reducedMotion) {
      onRevealStart();
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const pathEl = pathRef.current;
      const svgEl = svgRef.current;
      const periodEl = periodRef.current;
      const containerEl = containerRef.current;
      const lockupEl = lockupRef.current;

      if (!pathEl || !svgEl || !periodEl || !containerEl || !lockupEl) return;

      const totalLength = pathEl.getTotalLength();

      gsap.set(pathEl, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
      });
      gsap.set(periodEl, { scale: 0, opacity: 0, transformOrigin: 'center bottom' });

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      // 0.0s - 1.55s: Draw organic waveform ring while rotating smoothly
      tl.to(
        pathEl,
        {
          strokeDashoffset: 0,
          duration: 1.55,
          ease: 'power2.inOut',
        },
        0
      );
      tl.to(
        svgEl,
        {
          rotation: 30,
          duration: 3.1,
          ease: 'power1.inOut',
        },
        0
      );

      // 1.55s - 2.15s: Hold on completed ring as terminal period pops into place
      tl.to(
        periodEl,
        {
          scale: 1,
          opacity: 1,
          duration: 0.42,
          ease: 'back.out(1.7)',
        },
        1.6
      );

      // 2.15s - 3.05s: Smoothly retract waveform stroke out
      tl.to(
        pathEl,
        {
          strokeDashoffset: -totalLength,
          duration: 0.9,
          ease: 'power2.inOut',
        },
        2.15
      );

      // 3.1s - 3.83s: Trigger hero overlap and lift preloader curtain
      tl.call(
        () => {
          onRevealStart();
        },
        undefined,
        3.18
      );
      tl.to(
        lockupEl,
        {
          y: -22,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
        },
        3.1
      );
      tl.to(
        containerEl,
        {
          yPercent: -100,
          duration: 0.68,
          ease: 'power3.inOut',
        },
        3.15
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, onRevealStart, onComplete]);

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading Priyanshu Dubey Portfolio"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B] text-[#F5F5F5] select-none will-change-transform"
    >
      <div className="relative flex items-center justify-center w-[min(90vw,540px)] aspect-square">
        <svg
          ref={svgRef}
          viewBox="0 0 440 440"
          className="absolute inset-0 w-full h-full will-change-transform"
          aria-hidden="true"
        >
          <path
            ref={pathRef}
            d={wavePath}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div
          ref={lockupRef}
          className="relative z-10 flex flex-col items-center text-center px-8"
        >
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-white/55 mb-2.5">
            {PORTFOLIO_IDENTITY.preloaderTopTag}
          </span>
          <div className="flex items-baseline justify-center">
            <span className="text-2xl sm:text-3xl md:text-[34px] font-extrabold tracking-[0.14em] uppercase text-white whitespace-nowrap">
              {PORTFOLIO_IDENTITY.preloaderName}
            </span>
            <span
              ref={periodRef}
              className="inline-block ml-1 text-3xl sm:text-4xl font-extrabold text-white leading-none"
            >
              .
            </span>
          </div>
          <span className="font-mono-tech text-[11px] tracking-[0.28em] text-white/55 mt-2.5">
            {PORTFOLIO_IDENTITY.preloaderSubTag}
          </span>
        </div>
      </div>
    </div>
  );
}

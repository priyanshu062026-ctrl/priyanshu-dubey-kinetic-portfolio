import { useCallback, useRef, useState } from 'react';

const GALLERY_SOURCES = [
  '/screenshots/Screenshot%202026-12-12%20003853.png',
  '/designs/Screenshot%202026-12-12%20003455.png',
  '/designs/Screenshot%202026-12-12%20003026.png',
  '/designs/Screenshot%202026-11-16%20185839.png',
  '/designs/Screenshot%202026-08-14%20004446.png',
  '/games%20ss/Screenshot%202026-12-12%20001907.png',
  '/games%20ss/Screenshot%202026-12-12%20002048.png',
  '/games%20ss/Screenshot%202026-12-12%20001818.png',
  '/games%20ss/Screenshot%202026-12-12%20002132.png',
  '/certificates/outskill-genai-mastermind.png',
  '/certificates/codebasehub-vibe-coding.png',
  '/582886754_1797004002019594.png',
  '/Cinematic%20Portrait%20in%20Golden%20Rim%20Light.png',
  '/works_starry_woodcut_1796585408104.jpg',
  '/screenshots/promptx-site.png',
  '/screenshots/catchy-world-site.png',
  '/screenshots/whereishumour-site.png',
  '/screenshots/prid-infra-showcase.png',
] as const;

export function GallerySection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [watermarkOpacity, setWatermarkOpacity] = useState(0);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    const ratio = el.scrollTop / maxScroll;
    // Fade in the cursive THANK YOU ! watermark smoothly as the 6th row rises
    const nextOpacity = Math.min(1, Math.max(0, (ratio - 0.58) / 0.34));
    setWatermarkOpacity(nextOpacity);
  }, []);

  return (
    <section
      id="gallery"
      className="relative w-full bg-[#F4F4F2] text-[#121212] py-20 md:py-28 px-6 md:px-12 border-t border-black/10"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Centered Bold Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-[-0.03em] leading-none text-[#121212]">
            GALLERY
          </h2>
        </div>

        {/* Vertically Scrollable 3x6 Grid (~2.5 rows visible initially + bottom white fade) */}
        <div className="relative">
          {/* Cursive Background Watermark revealed as last row comes up */}
          <div
            aria-hidden="true"
            style={{ opacity: watermarkOpacity }}
            className="pointer-events-none select-none absolute inset-x-0 bottom-8 md:bottom-12 z-0 flex items-center justify-center transition-opacity duration-200 overflow-hidden"
          >
            <p
              className="text-[clamp(3.25rem,10vw,8.5rem)] font-bold italic leading-none text-[#121212]/[0.16] whitespace-nowrap tracking-wide"
              style={{
                fontFamily: "'Brush Script MT', 'Segoe Script', 'Georgia', cursive",
              }}
            >
              THANK YOU !
            </p>
          </div>

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            data-lenis-prevent
            className="relative z-10 h-[360px] sm:h-[460px] md:h-[580px] overflow-y-auto pr-1 sm:pr-2"
          >
            <div className="grid grid-cols-3 gap-3 sm:gap-5 md:gap-6 pb-32 md:pb-44">
              {GALLERY_SOURCES.map((src, index) => (
                <div
                  key={`gallery-${index}`}
                  className="aspect-[16/10] w-full overflow-hidden rounded-lg sm:rounded-xl border border-black/12 bg-[#ECECE8]"
                >
                  <img
                    src={src}
                    alt={`Gallery frame ${index + 1}`}
                    decoding="async"
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Lowest White/Light Fade Overlay (~0.5 row fade) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 md:h-44 z-20 bg-gradient-to-t from-[#F4F4F2] via-[#F4F4F2]/85 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}

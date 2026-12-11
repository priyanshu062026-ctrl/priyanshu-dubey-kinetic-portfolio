import { useEffect, useState } from 'react';
import { NAV_LINKS, PORTFOLIO_IDENTITY } from '../../data/portfolioData';

interface TopNavProps {
  onNavigate: (href: string) => void;
  onOpenContact: () => void;
}

export function TopNav({ onNavigate, onOpenContact }: TopNavProps) {
  const [isDarkZone, setIsDarkZone] = useState(false);

  useEffect(() => {
    const darkIds = ['about', 'experience'];
    const handleScroll = () => {
      const probeY = 36;
      let overDark = false;
      for (const id of darkIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDark = true;
          break;
        }
      }
      setIsDarkZone(overDark);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isDarkZone
          ? 'bg-[#0B0B0B]/92 text-[#F5F5F5] border-b border-white/10'
          : 'bg-[#F4F4F2]/92 text-[#121212] border-b border-black/10'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-14 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#hero');
          }}
          className="text-sm md:text-[15px] font-extrabold tracking-[0.1em] uppercase whitespace-nowrap shrink-0"
        >
          {PORTFOLIO_IDENTITY.wordmark}
          <span className="opacity-70">.</span>
        </a>

        {/* Zone 2: Clean single-line editorial nav links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.href);
              }}
              className={`relative text-[11px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 py-1 transition-opacity duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 ${
                isDarkZone
                  ? 'text-[#F5F5F5]/80 hover:text-[#F5F5F5] after:bg-[#F5F5F5]'
                  : 'text-[#121212]/75 hover:text-[#121212] after:bg-[#121212]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className={`px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase rounded-full whitespace-nowrap shrink-0 transition-colors duration-200 ${
              isDarkZone
                ? 'bg-[#F5F5F5] text-[#0B0B0B] hover:bg-white'
                : 'bg-[#121212] text-[#F4F4F2] hover:bg-black'
            }`}
          >
            LET&apos;S TALK
          </button>
        </div>
      </div>
    </header>
  );
}

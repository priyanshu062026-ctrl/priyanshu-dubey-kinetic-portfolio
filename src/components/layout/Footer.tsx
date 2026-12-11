import { PORTFOLIO_ASSETS, PORTFOLIO_IDENTITY } from '../../data/portfolioData';

interface FooterProps {
  onNavigate: (href: string) => void;
  onOpenContact: () => void;
}

const SELECTED_WORK_LINKS = [
  { label: 'PromptX', href: 'https://promptx-build.netlify.app/' },
  { label: 'Catchy World', href: 'https://catchy-world.vercel.app/' },
  { label: 'Where Is Humour', href: 'https://whereishumour.netlify.app/' },
  { label: 'PriD Labs Infra', href: 'https://prid-labs.vercel.app/infra' },
  { label: 'Journal & Blog', href: 'https://prid-labs.vercel.app/blog' },
];

export function Footer({ onNavigate, onOpenContact }: FooterProps) {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0B0B0B] text-[#F5F5F5] border-t border-white/10">
      {/* Primary Woodcut Starry Background */}
      <img
        src={PORTFOLIO_ASSETS.aboutWoodcut}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-35 pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/80 via-[#0B0B0B]/60 to-[#0B0B0B]/95 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-8 md:pb-12">
        {/* Top Row: Tagline + 2 Link Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-6">

          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <h3 className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase text-white/45 mb-4">
                Projects
              </h3>
              <ul className="space-y-2.5">
                {SELECTED_WORK_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/80 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] uppercase text-white/45 mb-4">
                Navigate
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#hero');
                    }}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#about');
                    }}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    About Me
                  </a>
                </li>
                <li>
                  <a
                    href="#works"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#works');
                    }}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    Works &apos;26
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="text-sm text-white/80 hover:text-white transition-colors text-left"
                  >
                    Let&apos;s Talk
                  </button>
                </li>
                <li>
                  <a
                    href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Full-Width Wordmark */}
        <div className="mt-6 md:mt-10 pb-2">
          <p className="font-extrabold tracking-[-0.045em] leading-[1.02] text-[clamp(3.5rem,15.5vw,13.5rem)] text-[#F5F5F5] select-none text-center md:text-left">
            Priyanshu
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-5 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-white/50">
          <span>
            © {PORTFOLIO_IDENTITY.year} {PORTFOLIO_IDENTITY.fullName} · PERSONAL PORTFOLIO
          </span>
          <span>{PORTFOLIO_IDENTITY.location}</span>
        </div>
      </div>
    </footer>
  );
}

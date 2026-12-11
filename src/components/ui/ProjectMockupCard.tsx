import { useEffect, useState } from 'react';
import { PORTFOLIO_IDENTITY, type ProjectItem } from '../../data/portfolioData';

interface ProjectMockupCardProps {
  project: ProjectItem;
  className?: string;
  showOverlay?: boolean;
}

export function ProjectMockupCard({
  project,
  className = '',
  showOverlay = true,
}: ProjectMockupCardProps) {
  const [imgError, setImgError] = useState(false);
  const isDark = project.accentTone === 'dark';

  useEffect(() => {
    setImgError(false);
  }, [project.imagePath]);

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border ${
        isDark
          ? 'bg-[#0D0D0D] text-[#F5F5F5] border-black/20'
          : 'bg-[#ECECE8] text-[#121212] border-black/15'
      } ${className}`}
    >
      {project.imagePath && !imgError ? (
        <>
          <img
            src={project.imagePath}
            alt={`${project.title} — ${project.category}`}
            referrerPolicy="no-referrer"
            decoding="async"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
          {showOverlay && (
            <>
              <div
                className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <p className="text-lg sm:text-2xl font-extrabold tracking-[-0.03em] uppercase text-white leading-tight drop-shadow-sm">
                  {project.title}
                </p>
                <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/80 mt-1">
                  {project.category}
                </p>
              </div>
            </>
          )}
        </>
      ) : project.mockupStyle === 'infra-grid' ||
        project.mockupStyle === 'protocol-console' ? (
        <div className="relative w-full h-full p-4 sm:p-6 flex flex-col justify-between">
          {/* Subtle architectural grid background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />

          <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/15">
            <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase">
              {PORTFOLIO_IDENTITY.wordmark}.
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.16em] text-white/55">
              {project.index} / {project.year}
            </span>
          </div>

          <div className="relative z-10 my-auto py-3">
            <p className="text-xl sm:text-3xl font-extrabold tracking-[-0.04em] uppercase leading-none">
              {project.title}
            </p>
            <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-white/55 mt-2">
              {project.category}
            </p>

            {/* Minimal monochrome routing curve */}
            <svg
              viewBox="0 0 400 52"
              className="w-full h-10 mt-4"
              aria-hidden="true"
            >
              <path
                d={
                  project.mockupStyle === 'infra-grid'
                    ? 'M 0 34 Q 50 6, 100 28 T 200 22 T 300 32 T 400 16'
                    : 'M 0 22 Q 55 44, 110 18 T 220 34 T 320 14 T 400 28'
                }
                fill="none"
                stroke="#F5F5F5"
                strokeWidth="1.5"
              />
              {[60, 160, 260, 350].map((cx, i) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy={i % 2 === 0 ? 22 : 29}
                  r="3.5"
                  fill="#0D0D0D"
                  stroke="#F5F5F5"
                  strokeWidth="1.5"
                />
              ))}
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-3 pt-3 border-t border-white/15">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <span className="font-mono-tech text-[9px] tracking-[0.14em] uppercase text-white/45 block">
                  {metric.label}
                </span>
                <span className="text-xs sm:text-sm font-bold tracking-tight text-white">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="relative w-full h-full p-4 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-black/12">
            <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase text-[#121212]">
              {PORTFOLIO_IDENTITY.wordmark}.
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#737373]">
              {project.index} / {project.year}
            </span>
          </div>

          <div className="grid grid-cols-12 gap-4 items-center flex-1 py-4">
            <div className="col-span-7">
              <span className="font-mono-tech text-[9px] tracking-[0.16em] uppercase text-[#737373] block mb-2">
                {project.client}
              </span>
              <p className="text-xl sm:text-3xl font-extrabold tracking-[-0.04em] uppercase leading-[0.95] text-[#121212]">
                {project.title}
              </p>
              <p className="text-[11px] text-[#525252] mt-2 line-clamp-2">
                {project.category}
              </p>
            </div>
            <div className="col-span-5 h-full min-h-[110px] bg-[#121212] rounded-lg flex items-center justify-center relative overflow-hidden">
              <svg
                viewBox="0 0 120 120"
                className="w-24 h-24 opacity-35"
                aria-hidden="true"
              >
                <circle cx="60" cy="60" r="18" fill="none" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="60" cy="60" r="34" fill="none" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="60" cy="60" r="50" fill="none" stroke="#FFFFFF" strokeWidth="1" />
              </svg>
              <span className="absolute font-mono-tech text-[11px] tracking-[0.16em] text-white">
                {project.index}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-black/12 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.14em] uppercase text-[#525252]">
            <span className="truncate">{project.stack.join(' · ')}</span>
          </div>
        </div>
      )}
    </div>
  );
}

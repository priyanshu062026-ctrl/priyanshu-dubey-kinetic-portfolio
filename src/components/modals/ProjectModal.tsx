import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../../data/portfolioData';
import { ProjectMockupCard } from '../ui/ProjectMockupCard';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (serviceLabel: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onInquire,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#0B0B0B] text-[#F5F5F5] border border-white/15 rounded-2xl overflow-hidden my-auto"
          >
            <div className="px-6 sm:px-8 py-5 border-b border-white/12 flex items-center justify-between gap-4">
              <div className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-white/60">
                CASE STUDY {project.index} · {project.year} · {project.client}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0B0B0B] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8 max-h-[82vh] overflow-y-auto">
              <ProjectMockupCard project={project} showOverlay={false} />

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/12">
                <div>
                  <h3 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.04em] uppercase">
                    {project.title}
                  </h3>
                  <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-white/55 mt-2">
                    {project.category} · {project.role}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5F5F5] text-[#0B0B0B] font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-white transition-colors whitespace-nowrap"
                  >
                    {project.liveUrl.includes('prid-labs.vercel.app')
                      ? 'VISIT PRID LABS INFRA'
                      : 'VISIT LIVE SITE'}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInquire(`Similar to ${project.title}`);
                    }}
                    className="px-5 py-2.5 rounded-full border border-white/20 text-[#F5F5F5] font-mono-tech text-[11px] tracking-[0.14em] uppercase hover:bg-white hover:text-[#0B0B0B] transition-colors whitespace-nowrap"
                  >
                    DISCUSS BUILD
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/45 block mb-2">
                    CHALLENGE
                  </span>
                  <p className="text-sm leading-relaxed text-white/80">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/45 block mb-2">
                    ARCHITECTURE &amp; OUTCOME
                  </span>
                  <p className="text-sm leading-relaxed text-white/80">
                    {project.outcome}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/12">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-white/45 block">
                      {m.label}
                    </span>
                    <span className="text-lg sm:text-xl font-bold text-white mt-1 block">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/12 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-white/60">
                STACK: {project.stack.join(' · ')}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

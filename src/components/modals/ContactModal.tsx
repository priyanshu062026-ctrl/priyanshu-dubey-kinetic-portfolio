import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { PORTFOLIO_IDENTITY } from '../../data/portfolioData';

interface ContactModalProps {
  open: boolean;
  prefilledService?: string;
  onClose: () => void;
}

export function ContactModal({
  open,
  prefilledService,
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setTopic(prefilledService || 'FRONTEND ENGINEERING');
      setSubmitted(false);
      setError('');
    }
  }, [open, prefilledService]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and project brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Contact Priyanshu Dubey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#0B0B0B] text-[#F5F5F5] border border-white/15 rounded-2xl overflow-hidden my-auto"
          >
            <div className="px-6 sm:px-8 py-5 border-b border-white/12 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-white/50 block">
                  DIRECT INQUIRY · {PORTFOLIO_IDENTITY.fullName}
                </span>
                <h3 className="text-lg font-extrabold tracking-[-0.02em] uppercase mt-0.5">
                  START A CONVERSATION
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-[#0B0B0B] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-12 h-12 rounded-full bg-[#F5F5F5] text-[#0B0B0B] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold uppercase tracking-[-0.02em]">
                      BRIEF RECEIVED
                    </h4>
                    <p className="text-sm text-white/65 mt-2 max-w-sm mx-auto leading-relaxed">
                      Thank you, {name}. Your inquiry for{' '}
                      <span className="text-white">{topic}</span> is ready—you can
                      also email Priyanshu directly below.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`mailto:${PORTFOLIO_IDENTITY.email}?subject=${encodeURIComponent(
                        `[Portfolio Inquiry] ${topic} — ${name}`
                      )}&body=${encodeURIComponent(message)}`}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5F5F5] text-[#0B0B0B] font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase hover:bg-white transition-colors"
                    >
                      OPEN IN MAIL APP
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-full border border-white/20 text-white font-mono-tech text-[11px] tracking-[0.14em] uppercase hover:bg-white hover:text-[#0B0B0B] transition-colors"
                    >
                      DONE
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/55 block mb-2"
                      >
                        YOUR NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/15 text-sm text-white placeholder:text-white/30 focus:border-white/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/55 block mb-2"
                      >
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@studio.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/15 text-sm text-white placeholder:text-white/30 focus:border-white/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/55 block mb-2"
                    >
                      SERVICE / SCOPE
                    </label>
                    <input
                      id="contact-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:border-white/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-brief"
                      className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white/55 block mb-2"
                    >
                      PROJECT BRIEF
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your timeline, goals, and what we are building together..."
                      className="w-full px-4 py-3 rounded-xl bg-[#141414] border border-white/15 text-sm text-white placeholder:text-white/30 focus:border-white/60 focus:outline-none resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs text-white/90 font-mono-tech">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <a
                      href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                      className="font-mono-tech text-[11px] tracking-[0.1em] text-white/55 hover:text-white transition-colors"
                    >
                      {PORTFOLIO_IDENTITY.email}
                    </a>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[#F5F5F5] text-[#0B0B0B] font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-white transition-colors whitespace-nowrap"
                    >
                      SEND INQUIRY
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

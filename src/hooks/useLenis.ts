import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseLenisOptions {
  locked: boolean;
  disabled: boolean;
}

export function useLenis({ locked, disabled }: UseLenisOptions) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (disabled) {
      document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    if (locked) {
      lenis.stop();
    }

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      cancelled = true;
      gsap.ticker.remove(rafCallback);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [disabled]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
      return () => window.clearTimeout(refreshTimer);
    }
  }, [locked]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = 0) => {
      const lenis = lenisRef.current;
      if (lenis && !disabled) {
        lenis.scrollTo(target, {
          offset,
          duration: 1.15,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }

      if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: disabled ? 'auto' : 'smooth' });
        }
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: disabled ? 'auto' : 'smooth' });
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: disabled ? 'auto' : 'smooth' });
      }
    },
    [disabled]
  );

  return { lenisRef, scrollTo };
}

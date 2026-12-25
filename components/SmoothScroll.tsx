'use client';

import { useEffect } from 'react';
import type Lenis from 'lenis';
import { SCROLL_LOCK_EVENT, SCROLL_UNLOCK_EVENT } from '@/lib/scroll-lock';

export default function SmoothScroll() {
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | undefined;
    let rafId = 0;
    let cancelled = false;
    let scrollLocked = false;

    const lockScroll = () => {
      scrollLocked = true;
      lenis?.stop();
    };

    const unlockScroll = () => {
      scrollLocked = false;
      lenis?.start();
    };

    window.addEventListener(SCROLL_LOCK_EVENT, lockScroll);
    window.addEventListener(SCROLL_UNLOCK_EVENT, unlockScroll);

    if (!prefersReducedMotion) {
      // Dynamically import Lenis only when needed
      import('lenis').then(({ default: Lenis }) => {
        if (cancelled) return;

        const instance = new Lenis({
          duration: 0.8, // Reduced from 1.2s for better perceived performance
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        lenis = instance;

        if (scrollLocked) instance.stop();

        function raf(time: number) {
          instance.raf(time);
          rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener(SCROLL_LOCK_EVENT, lockScroll);
      window.removeEventListener(SCROLL_UNLOCK_EVENT, unlockScroll);
      if (lenis) lenis.destroy();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}

'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useEffect } from 'react';
import { MS_PER_SECOND, SCROLL_SMOOTHING } from '@/constants/animation';

gsap.registerPlugin(ScrollTrigger);

function isPageScrollable(): boolean {
  return document.documentElement.scrollHeight > window.innerHeight + 2;
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (!isPageScrollable()) return undefined;

    const lenis = new Lenis({
      lerp: SCROLL_SMOOTHING,
      smoothWheel: true,
    });

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const update = (time: number): void => {
      lenis.raf(time * MS_PER_SECOND);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
}

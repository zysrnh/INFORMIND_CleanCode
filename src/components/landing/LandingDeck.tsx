'use client';

import { useCallback, useRef, useState, type CSSProperties, type WheelEvent } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { NAV_ITEMS, type SectionId } from '@/constants/landing';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { HelperSection } from './HelperSection';
import { HeroSection } from './HeroSection';
import { WorkflowSection } from './WorkflowSection';

const DESKTOP_BREAKPOINT_PX = 1024;
const WHEEL_COOLDOWN_MS = 450;
const WHEEL_THRESHOLD = 20;

export function LandingDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const lastWheelAt = useRef(0);

  const totalSlides = NAV_ITEMS.length;
  const activeId: SectionId = NAV_ITEMS[activeIndex]?.id ?? 'beranda';

  const handleNavigate = useCallback((id: SectionId) => {
    const nextIndex = NAV_ITEMS.findIndex((item) => item.id === id);
    if (nextIndex !== -1) {
      setActiveIndex(nextIndex);
    }

    if (typeof window !== 'undefined' && window.innerWidth < DESKTOP_BREAKPOINT_PX) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleWheel = useCallback(
    (event: WheelEvent<HTMLDivElement>) => {
      if (typeof window === 'undefined' || window.innerWidth < DESKTOP_BREAKPOINT_PX) return;

      const now = Date.now();
      if (now - lastWheelAt.current < WHEEL_COOLDOWN_MS) return;

      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (Math.abs(delta) < WHEEL_THRESHOLD) return;

      lastWheelAt.current = now;
      setActiveIndex((prev) => {
        const next = delta > 0 ? prev + 1 : prev - 1;
        return Math.max(0, Math.min(totalSlides - 1, next));
      });
    },
    [totalSlides],
  );

  const trackStyle = { '--slide-index': activeIndex } as CSSProperties;

  return (
    <div
      onWheel={handleWheel}
      className="min-h-screen bg-bg text-ink lg:flex lg:h-dvh lg:flex-col lg:overflow-hidden"
    >
      <Navbar activeId={activeId} onNavigate={handleNavigate} />

      <main className="lg:flex-1 lg:overflow-hidden">
        <div className="landing-track" style={trackStyle}>
          <div className="lg:h-full lg:w-full lg:shrink-0">
            <HeroSection onNavigate={handleNavigate} />
          </div>
          <div className="lg:h-full lg:w-full lg:shrink-0">
            <AboutSection />
          </div>
          <div className="lg:h-full lg:w-full lg:shrink-0">
            <WorkflowSection />
          </div>
          <div className="lg:h-full lg:w-full lg:shrink-0">
            <HelperSection />
          </div>
          <div className="lg:h-full lg:w-full lg:shrink-0">
            <ContactSection onNavigate={handleNavigate} />
          </div>
        </div>
      </main>
    </div>
  );
}

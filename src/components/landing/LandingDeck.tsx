'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { HeroSection } from '@/components/hero/HeroSection';
import type { SectionId } from '@/constants/landing';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { DeckBackdrop } from './DeckBackdrop';
import { HelperSection } from './HelperSection';
import { WorkflowShowcase } from './WorkflowShowcase';

const LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'alur', label: 'Cara Kerja' },
  { id: 'helper', label: 'Bantuan' },
  { id: 'kontak', label: 'Kontak' },
] as const;

function navigateTo(id: SectionId) {
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    block: 'start',
  });
}

function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function LandingDeck() {
  return (
    <div className="scroll-landing">
      <div className="landing-backdrop">
        <DeckBackdrop showOnMobile />
      </div>
      <div className="landing-page">
        <header className="scroll-header">
          <a href="#beranda" className="scroll-brand">
            <span>ER</span> edurig
          </a>
          <nav aria-label="Navigasi utama">
            {LINKS.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </header>
        <main>
          <HeroSection />
          <div className="landing-content">
            <Reveal>
              <AboutSection />
            </Reveal>
            <Reveal>
              <WorkflowShowcase />
            </Reveal>
            <Reveal>
              <HelperSection />
            </Reveal>
            <Reveal>
              <ContactSection onNavigate={navigateTo} />
            </Reveal>
          </div>
        </main>
        <footer className="scroll-footer">
          <strong>edurig</strong>
          <span>Belajar merakit. Pahami setiap komponen.</span>
          <a href="#beranda">Kembali ke atas ↑</a>
        </footer>
      </div>
    </div>
  );
}

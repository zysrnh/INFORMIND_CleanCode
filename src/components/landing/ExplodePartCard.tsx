'use client';

import { motion } from 'framer-motion';
import { getStep, type ExplodedPartId } from '@/constants/assembly';
import { HERO_MOTION } from '@/constants/theme';

interface ExplodePartCardProps {
  partId: ExplodedPartId;
  prefersReducedMotion: boolean;
  onClose: () => void;
}

export function ExplodePartCard({ partId, prefersReducedMotion, onClose }: ExplodePartCardProps) {
  const step = getStep(partId);

  return (
    <motion.aside
      key={partId}
      role="region"
      aria-label={`Detail komponen ${step.label}`}
      initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: HERO_MOTION.smoothEase }}
      className="pointer-events-auto absolute right-5 bottom-5 z-30 w-[min(90vw,330px)] rounded-lg border-2 border-border bg-surface p-4 text-left shadow-[var(--shadow-md)] lg:top-1/2 lg:right-8 lg:bottom-auto lg:w-[320px] lg:-translate-y-1/2 lg:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-[11px] font-bold tracking-wider text-accent uppercase">
          {step.model}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail komponen"
          className="nb-focus -mt-1 -mr-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border bg-surface-alt text-text transition-colors hover:bg-accent hover:text-on-accent"
        >
          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path d="M5 5l10 10M15 5 5 15" />
          </svg>
        </button>
      </div>

      <h2 className="mt-1.5 text-xl font-bold tracking-tight text-text">{step.label}</h2>

      <div className="mt-3 border-t border-border pt-3">
        <div className="font-mono text-[11px] font-bold tracking-wider text-text-muted uppercase">
          Fungsi & Kegunaan
        </div>
        <p className="mt-1 text-sm leading-relaxed text-text-secondary">{step.purpose}</p>
      </div>

      <div className="mt-3 border-t border-border pt-3">
        <div className="font-mono text-[11px] font-bold tracking-wider text-text-muted uppercase">
          Posisi Pemasangan
        </div>
        <p className="mt-1 text-xs leading-relaxed text-text-secondary">{step.instruction}</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="nb-focus mt-4 w-full cursor-pointer rounded-md border-2 border-border bg-surface-alt px-3 py-2 text-xs font-bold text-text transition-colors hover:bg-accent hover:text-on-accent"
      >
        Lihat semua komponen
      </button>
    </motion.aside>
  );
}

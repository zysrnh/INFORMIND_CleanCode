'use client';

import { motion } from 'framer-motion';
import { getStep, type ExplodedPartId } from '@/constants/assembly';
import { HERO_MOTION } from '@/constants/theme';

interface ExplodePartCardProps {
  partId: ExplodedPartId;
  isPinned?: boolean;
  prefersReducedMotion: boolean;
  onClose: () => void;
}

export function ExplodePartCard({
  partId,
  isPinned = false,
  prefersReducedMotion,
  onClose,
}: ExplodePartCardProps) {
  const step = getStep(partId);

  return (
    <motion.aside
      key={partId}
      role="region"
      aria-label={`Detail komponen ${step.label}`}
      initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: HERO_MOTION.smoothEase }}
      className="pointer-events-none absolute right-5 bottom-5 left-5 z-30 max-w-[300px] text-left lg:top-1/2 lg:right-auto lg:bottom-auto lg:left-10 lg:w-[270px] lg:-translate-y-1/2"
    >
      <div className="font-mono text-[11px] font-bold tracking-wider text-accent uppercase">
        {step.model}
      </div>

      <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-text lg:text-[26px] lg:leading-tight">
        {step.label}
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-text-secondary">{step.purpose}</p>

      <p className="mt-2.5 text-xs leading-relaxed text-text-muted">{step.instruction}</p>

      {isPinned && (
        <button
          type="button"
          onClick={onClose}
          className="nb-focus pointer-events-auto mt-3 cursor-pointer text-xs font-bold text-text underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
        >
          ← Kembali
        </button>
      )}
    </motion.aside>
  );
}

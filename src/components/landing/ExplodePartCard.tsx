'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { getStep, type ExplodedPartId } from '@/constants/assembly';
import { HERO_MOTION } from '@/constants/theme';

interface ExplodePartCardProps {
  partId: ExplodedPartId | null;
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
  const step = partId ? getStep(partId) : null;
  const swapDuration = prefersReducedMotion ? 0 : 0.16;

  return (
    <motion.aside
      role="region"
      aria-label={step ? `Detail komponen ${step.label}` : 'Panduan mode Explode'}
      aria-live="polite"
      initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: HERO_MOTION.smoothEase }}
      className="pointer-events-none absolute right-5 bottom-5 left-5 z-30 max-w-[300px] text-left lg:top-1/2 lg:right-auto lg:bottom-auto lg:left-10 lg:w-[270px] lg:-translate-y-1/2"
    >
      <AnimatePresence mode="wait" initial={false}>
        {step ? (
          <motion.div
            key={step.partId}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: swapDuration, ease: HERO_MOTION.smoothEase }}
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
          </motion.div>
        ) : (
          <motion.div
            key="explode-overview"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: swapDuration, ease: HERO_MOTION.smoothEase }}
          >
            <div className="font-mono text-[11px] font-bold tracking-wider text-accent uppercase">
              MODE EXPLODE
            </div>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-text lg:text-[26px] lg:leading-tight">
              Kenali Tiap Komponen
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Arahkan kursor atau klik komponen yang melayang untuk melihat fungsi dan posisinya.
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-text-muted">
              Seret untuk memutar 360°, geser roda mouse untuk zoom.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}

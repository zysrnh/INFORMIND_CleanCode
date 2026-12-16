'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { FADE_IN_TRANSITION } from '@/constants/animation';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import type { AssemblyProgress } from '@/engine/assembly/assembly-steps';
import type { AssemblyFeedback } from '@/types/build';
import type { CompatibilityIssue } from '@/types/result';
import { getStepInstruction, getStepTitle } from './step-text';

interface StepPanelProps {
  progress: AssemblyProgress;
  feedback: AssemblyFeedback | null;
  issues: readonly CompatibilityIssue[];
}

const TONE_CLASSES: Record<AssemblyFeedback['tone'], string> = {
  success: 'border-[var(--status-success)] text-[var(--status-success)]',
  error: 'border-[var(--status-error)] text-[var(--status-error)]',
};

export function StepPanel({ progress, feedback, issues }: StepPanelProps) {
  const { current, currentIndex, steps } = progress;
  const counter = `${SIMULATOR_TEXT.stepCounter} ${String(currentIndex + 1)} ${SIMULATOR_TEXT.stepCounterOf} ${String(steps.length)}`;

  return (
    <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
      <p className="font-mono text-xs text-[var(--text-secondary)]">{counter}</p>
      <h2 className="mt-1 text-base font-semibold text-[var(--text-primary)]">
        {getStepTitle(current)}
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
        {getStepInstruction(current)}
      </p>
      <div role="status" aria-live="polite" className="mt-3 min-h-6">
        <AnimatePresence mode="wait" initial={false}>
          {feedback && (
            <motion.p
              key={feedback.sequence}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={FADE_IN_TRANSITION}
              className={`border-l-2 pl-3 text-sm ${TONE_CLASSES[feedback.tone]}`}
            >
              {feedback.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      {issues.length > 0 && (
        <ul className="mt-3 space-y-2">
          {issues.map((issue) => (
            <li key={issue.code} className="text-sm text-[var(--status-warning)]">
              {issue.message}{' '}
              <span className="text-[var(--text-secondary)]">{issue.remediation}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

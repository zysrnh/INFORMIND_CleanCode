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
    <section className="overflow-hidden rounded-2xl border-2 border-ink bg-surface shadow-[4px_4px_0_var(--ink)]">
      <div className="flex items-center justify-between border-b-2 border-ink bg-pop-blue px-3.5 py-2 text-ink">
        <h2 className="text-sm font-bold">{getStepTitle(current)}</h2>
        <span className="font-mono text-xs font-bold">{counter}</span>
      </div>
      <div className="p-3.5">
        <p className="text-sm leading-relaxed text-muted">{getStepInstruction(current)}</p>
        <div role="status" aria-live="polite" className="mt-3 min-h-6">
          <AnimatePresence mode="wait" initial={false}>
            {feedback && (
              <motion.p
                key={feedback.sequence}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={FADE_IN_TRANSITION}
                className={`border-l-4 pl-3 text-sm font-semibold ${TONE_CLASSES[feedback.tone]}`}
              >
                {feedback.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        {issues.length > 0 && (
          <ul className="mt-3 space-y-2 rounded-xl border-2 border-ink bg-pop-yellow-soft p-2.5">
            {issues.map((issue) => (
              <li key={issue.code} className="text-xs leading-relaxed font-semibold text-ink">
                {issue.message} <span className="font-normal text-muted">{issue.remediation}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

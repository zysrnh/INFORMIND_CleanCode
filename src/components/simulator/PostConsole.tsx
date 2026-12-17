'use client';

import { motion } from 'framer-motion';
import { FADE_IN_TRANSITION } from '@/constants/animation';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import type { PostResult, PostStepResult, PostStepStatus } from '@/types/result';

interface PostConsoleProps {
  result: PostResult | null;
  steps: readonly PostStepResult[];
  isRunning: boolean;
}

// shortcut: status tags live here until they move into constants/simulator-text.ts.
const STATUS_TAGS: Record<PostStepStatus, string> = {
  pending: '[ .. ]',
  running: '[ .. ]',
  passed: '[ OK ]',
  failed: '[FAIL]',
};

const STATUS_CLASSES: Record<PostStepStatus, string> = {
  pending: 'text-[var(--console-muted)]',
  running: 'text-[var(--console-muted)]',
  passed: 'text-[var(--console-ok)]',
  failed: 'text-[var(--console-fail)]',
};

export function PostConsole({ result, steps, isRunning }: PostConsoleProps) {
  if (!result) return null;

  return (
    <section className="overflow-hidden rounded-2xl border-2 border-ink bg-[var(--console-bg)] font-mono text-xs leading-relaxed text-[var(--console-text)] shadow-[4px_4px_0_var(--ink)]">
      <div className="flex items-center justify-between border-b-2 border-ink bg-[#2B2623] px-3.5 py-2 text-xs font-bold">
        <h2>{SIMULATOR_TEXT.postTitle}</h2>
        <span
          className={
            isRunning
              ? 'text-pop-yellow'
              : result.passed
                ? 'text-[var(--console-ok)]'
                : 'text-[var(--console-fail)]'
          }
        >
          {isRunning ? 'BOOT' : result.passed ? 'OK' : 'FAIL'}
        </span>
      </div>
      <div className="p-3.5">
        <ul aria-live="polite" className="space-y-1">
          {steps.map((step) => (
            <motion.li
              key={step.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={FADE_IN_TRANSITION}
            >
              <span className={STATUS_CLASSES[step.status]}>{STATUS_TAGS[step.status]}</span>{' '}
              {step.label}
              <span className="block pl-14 text-[var(--console-muted)]">{step.detail}</span>
            </motion.li>
          ))}
        </ul>
        {!isRunning && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={FADE_IN_TRANSITION}
            className={`mt-3 font-bold ${result.passed ? 'text-[var(--console-ok)]' : 'text-[var(--console-fail)]'}`}
          >
            {result.passed ? SIMULATOR_TEXT.postPassed : SIMULATOR_TEXT.postFailed}
          </motion.p>
        )}
      </div>
    </section>
  );
}

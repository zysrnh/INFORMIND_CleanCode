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
    <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--console-bg)] p-4 font-mono text-xs leading-relaxed text-[var(--console-text)]">
      <h2 className="mb-2 text-sm font-medium">{SIMULATOR_TEXT.postTitle}</h2>
      <ul aria-live="polite">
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
          className={`mt-3 ${result.passed ? 'text-[var(--console-ok)]' : 'text-[var(--console-fail)]'}`}
        >
          {result.passed ? SIMULATOR_TEXT.postPassed : SIMULATOR_TEXT.postFailed}
        </motion.p>
      )}
    </section>
  );
}

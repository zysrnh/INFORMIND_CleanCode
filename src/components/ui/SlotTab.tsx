import type { KeyboardEvent } from 'react';

interface SlotTabProps {
  stepNumber: number;
  label: string;
  isActive: boolean;
  onSelect: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}

const STATE_CLASSES = {
  active: 'bg-ink text-bg shadow-[3px_3px_0_var(--ink)]',
  inactive: 'bg-surface text-ink hover:bg-accent-soft',
} as const;

export function SlotTab({ stepNumber, label, isActive, onSelect, onKeyDown }: SlotTabProps) {
  const stateClass = isActive ? STATE_CLASSES.active : STATE_CLASSES.inactive;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      tabIndex={isActive ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      className={`nb-focus inline-flex min-h-[44px] shrink-0 cursor-pointer snap-start items-center gap-1.5 rounded-[8px] border-2 border-ink px-3 text-sm font-semibold transition-colors sm:min-h-[40px] ${stateClass}`}
    >
      <span className="font-mono text-xs opacity-75">0{String(stepNumber)}</span>
      <span>{label}</span>
    </button>
  );
}

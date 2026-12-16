'use client';

import { motion } from 'framer-motion';
import { SNAP_TRANSITION } from '@/constants/animation';
import { SIMULATOR_TEXT } from '@/constants/simulator-text';
import type { AssemblyStep } from '@/engine/assembly/assembly-steps';
import { describeHardware } from '@/lib/describe-hardware';
import { formatIdr } from '@/lib/format';
import type { Hardware } from '@/types/hardware';

interface ComponentCatalogProps {
  items: readonly Hardware[];
  selectedId: string | null;
  currentStep: AssemblyStep;
  onSelect: (hardware: Hardware) => void;
}

export function ComponentCatalog({
  items,
  selectedId,
  currentStep,
  onSelect,
}: ComponentCatalogProps) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-[var(--text-secondary)]">
        {currentStep.kind === 'cable'
          ? SIMULATOR_TEXT.catalogEmptyCable
          : SIMULATOR_TEXT.catalogEmptyPost}
      </p>
    );
  }

  return (
    <ul className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
      {items.map((item) => {
        const isSelected = item.id === selectedId;
        return (
          <li key={item.id} className="w-48 shrink-0 snap-start lg:w-full">
            <motion.button
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                onSelect(item);
              }}
              whileTap={{ scale: 0.97 }}
              animate={{ y: isSelected ? -2 : 0 }}
              transition={SNAP_TRANSITION}
              className={`flex min-h-11 w-full flex-col gap-0.5 rounded-lg border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-focus)] ${
                isSelected
                  ? 'border-[var(--accent-focus)] bg-[var(--accent-focus-soft)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--text-secondary)]'
              }`}
            >
              <span className="text-xs text-[var(--text-secondary)]">{item.brand}</span>
              <span className="text-sm font-medium text-[var(--text-primary)]">{item.name}</span>
              <span className="text-xs text-[var(--text-secondary)]">{describeHardware(item)}</span>
              <span className="mt-1 font-mono text-xs text-[var(--text-primary)]">
                {formatIdr(item.priceIdr)}
              </span>
            </motion.button>
          </li>
        );
      })}
    </ul>
  );
}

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
  highlightSequence: number | null;
  onSelect: (hardware: Hardware) => void;
}

export function ComponentCatalog({
  items,
  selectedId,
  currentStep,
  highlightSequence,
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
    <ul className="-mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-1 pt-1 pb-1 [scrollbar-width:thin] lg:pt-0 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
      {items.map((item) => {
        const isSelected = item.id === selectedId;
        return (
          <li key={item.id} className="w-52 shrink-0 snap-start lg:w-full">
            <motion.button
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                onSelect(item);
              }}
              whileTap={{ scale: 0.98 }}
              animate={{ y: isSelected ? -2 : 0 }}
              transition={SNAP_TRANSITION}
              className={`nb-focus relative flex min-h-11 w-full cursor-pointer flex-col gap-0.5 overflow-hidden rounded-xl border-2 border-ink p-2.5 text-left lg:p-3 transition-[transform,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--ink)] ${
                isSelected
                  ? 'bg-pop-lilac-soft shadow-[3px_3px_0_var(--ink)]'
                  : 'bg-surface shadow-[2px_2px_0_var(--ink)] hover:bg-pop-yellow-soft'
              }`}
            >
              {highlightSequence !== null && !isSelected && (
                <span
                  key={highlightSequence}
                  aria-hidden="true"
                  className="catalog-attention pointer-events-none absolute inset-0"
                />
              )}
              <span className="relative z-10 font-mono text-[11px] font-bold text-muted">
                {item.brand}
              </span>
              <span className="relative z-10 text-sm font-bold text-ink">{item.name}</span>
              <span className="relative z-10 text-xs text-muted">{describeHardware(item)}</span>
              <span className="relative z-10 mt-1 font-mono text-xs font-bold text-ink">
                {formatIdr(item.priceIdr)}
              </span>
            </motion.button>
          </li>
        );
      })}
    </ul>
  );
}

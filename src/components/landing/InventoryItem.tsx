import { createPortal } from 'react-dom';
import { getStep } from '@/constants/assembly';
import { getMountLabel } from '@/engine/assembly';
import { useMountDrag } from '@/hooks/useMountDrag';
import { useWorkbench } from '@/hooks/useWorkbench';
import type { MountId, Point2D } from '@/types/iso';

interface DragLabelProps {
  position: Point2D;
  label: string;
}
function DragLabel({ position, label }: DragLabelProps) {
  return createPortal(
    <span
      aria-hidden="true"
      className="pointer-events-none fixed z-[999] translate-x-3 -translate-y-full rounded-full border-2 border-border bg-accent px-3 py-1 text-xs font-bold text-on-accent shadow-[var(--shadow-sm)]"
      style={{ left: position.x, top: position.y }}
    >
      {label}
    </span>,
    document.body,
  );
}

interface InventoryItemProps {
  id: MountId;
}
export function InventoryItem({ id }: InventoryItemProps) {
  const { installed, dragging } = useWorkbench();
  const { handlers, position, canDrag } = useMountDrag(id);
  const isFitted = installed.includes(id);
  const step = getStep(id);
  const label = getMountLabel(isFitted, step.model);
  const color =
    dragging === id
      ? 'bg-accent text-on-accent border-border'
      : isFitted
        ? 'bg-surface-alt text-text border-transparent'
        : 'bg-surface text-text border-border';
  const cursor = canDrag ? 'touch-none cursor-grab active:cursor-grabbing' : 'cursor-pointer';
  return (
    <>
      <button
        type="button"
        title={label}
        aria-label={label}
        aria-pressed={isFitted}
        data-mount-drag={canDrag ? id : undefined}
        draggable={false}
        {...handlers}
        className={
          'nb-focus flex select-none items-center justify-start gap-1 max-lg:min-h-11 max-lg:justify-center max-lg:px-0.5 max-lg:text-xs max-lg:leading-tight rounded-lg border-[1.5px] px-1.5 lg:max-xl:px-0.5 lg:max-xl:gap-0.5 py-1.5 text-[11px] font-bold transition-[transform,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:bg-accent hover:text-on-accent hover:shadow-[var(--shadow-sm)] active:translate-y-0 active:scale-[0.97] ' +
          color +
          ' ' +
          cursor
        }
      >
        <span aria-hidden="true" className={isFitted ? 'text-[var(--brand-pcb)]' : ''}>
          {isFitted ? '✓' : '+'}
        </span>
        {step.shortLabel}
      </button>
      {position && <DragLabel position={position} label={step.shortLabel} />}
    </>
  );
}

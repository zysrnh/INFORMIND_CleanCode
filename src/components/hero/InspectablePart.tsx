import { useRef, type ComponentProps } from 'react';
import { PartButton } from '@/components/iso/PartButton';
import { usePreview } from '@/hooks/usePreview';
import { useWorkbench } from '@/hooks/useWorkbench';
import type { HeroPartId } from '@/types/iso';
import type { CableId } from '@/types/cabling';

interface InspectablePartProps extends Omit<ComponentProps<typeof PartButton>, 'onActivate'> {
  part: HeroPartId;
  cable?: CableId;
  isRotating: boolean;
  isReadOnly?: boolean;
}

export function InspectablePart({
  part,
  cable,
  isRotating,
  isReadOnly = false,
  ...props
}: InspectablePartProps) {
  const { act } = useWorkbench();
  const { preview, inspect, selection } = usePreview();
  const touch = useRef(false);
  const selected = selection.hovered === part && selection.activeCable === cable;

  return (
    <PartButton
      {...props}
      className={isRotating ? 'cursor-grabbing' : isReadOnly ? 'cursor-default' : 'cursor-pointer'}
      onPointerDown={(event) => {
        touch.current = event.pointerType === 'touch';
      }}
      onPointerMove={(event) => {
        if (!isRotating && !event.buttons && event.pointerType === 'mouse' && !selected)
          inspect(part, cable);
      }}
      onPointerLeave={(event) => {
        if (selected && !selection.pinned && event.pointerType === 'mouse') inspect(null);
      }}
      onFocus={(event) => {
        if (event.currentTarget.matches(':focus-visible')) {
          touch.current = false;
          inspect(part, cable);
        }
      }}
      onBlur={() => {
        if (selected && !selection.pinned) inspect(null);
      }}
      onActivate={() => {
        if (isReadOnly) {
          inspect(part, cable, true);
          return;
        }
        if (preview && touch.current) {
          touch.current = false;
          inspect(part, cable, true);
          return;
        }
        act(cable ? { type: 'cable', id: cable } : part);
        inspect(null);
      }}
    />
  );
}

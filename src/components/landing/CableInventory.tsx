import { PREVIEW_TEXT as COPY } from '@/constants/assembly';
import { CABLE_IDS, CABLE_ROUTES } from '@/constants/cabling';
import { getMountLabel, getPrerequisiteMessage } from '@/engine/assembly';
import { missingEndpoint } from '@/engine/wiring';
import { useWorkbench } from '@/hooks/useWorkbench';
import type { CableId } from '@/types/cabling';

export function CableMenuButton({ onOpen }: { onOpen: () => void }) {
  const { connected } = useWorkbench();
  return (
    <button
      type="button"
      onClick={onOpen}
      className="nb-focus cursor-pointer rounded-lg bg-pop-blue-soft text-[11px] font-bold hover:bg-pop-blue max-lg:min-h-11"
    >
      {COPY.cables} ›
      <span className="sr-only">
        {connected.length}/{CABLE_IDS.length}
      </span>
    </button>
  );
}

function CableRow({ id }: { id: CableId }) {
  const { installed, connected, act, closed, power, leaving } = useWorkbench();
  const route = CABLE_ROUTES[id];
  const fitted = connected.includes(id);
  const parent = missingEndpoint(id, installed);
  const action = getMountLabel(fitted, route.label);
  return (
    <button
      type="button"
      aria-label={action}
      aria-pressed={fitted}
      title={parent ? getPrerequisiteMessage(parent) : action}
      disabled={closed || power || !!leaving.length}
      onClick={() => {
        act({ type: 'cable', id });
      }}
      className="nb-focus flex cursor-pointer gap-1.5 items-center rounded-lg bg-pop-blue-soft py-1.5 px-2 text-left font-semibold leading-tight hover:bg-pop-lilac-soft aria-pressed:bg-pop-mint-soft aria-pressed:hover:bg-pop-orange-soft disabled:cursor-default max-lg:min-h-10"
    >
      <span
        className="shrink-0 size-2 rounded-full border border-ink"
        style={{ backgroundColor: route.color }}
        aria-hidden="true"
      />
      {route.label}
      <span className="ml-auto" aria-hidden="true">
        {fitted ? '✓' : '+'}
      </span>
    </button>
  );
}

export function CableInventory({ onBack }: { onBack: () => void }) {
  const { connected } = useWorkbench();
  return (
    <>
      <div className="sticky top-0 flex items-center justify-between bg-pop-lilac-soft py-1 px-2 border-b-2 border-ink">
        <button
          type="button"
          className="nb-focus cursor-pointer py-1 font-bold"
          onClick={onBack}
          aria-label={COPY.backToParts}
        >
          ‹ {COPY.cables}
        </button>
        <span className="font-mono text-xs font-bold tabular-nums">
          {connected.length}/{CABLE_IDS.length}
        </span>
      </div>
      <div className="grid gap-1 p-2 text-[11px]">
        {CABLE_IDS.map((id) => (
          <CableRow key={id} id={id} />
        ))}
      </div>
    </>
  );
}

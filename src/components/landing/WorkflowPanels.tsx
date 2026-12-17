import { useAssembly } from '@/components/hero/AssemblyProvider';
import { ASSEMBLY_DRAG, MOUNT_ORDER, getStep } from '@/constants/assembly';
import type { MountId } from '@/types/iso';
import { PostTerminal } from './PostTerminal';

const CARD_BASE =
  'pointer-events-auto overflow-hidden rounded-2xl border-2 border-ink bg-surface text-sm text-ink shadow-[4px_4px_0_var(--ink)]';
const CARD = CARD_BASE + ' lg:absolute lg:top-4 lg:w-[17%] lg:max-w-[198px]';
const ACTION =
  'nb-focus w-full cursor-pointer rounded-full border-2 border-ink px-2 py-2 text-xs font-bold transition-[transform,box-shadow,background-color] duration-150 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_var(--ink)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none';

function InventoryItem({ id }: { id: MountId }) {
  const { installed, act, power, closed, dragging, setDragging } = useAssembly();
  const fitted = installed.includes(id);
  const step = getStep(id);
  const label = (fitted ? 'Lepas ' : 'Pasang ') + step.model;
  const movable = !fitted && !closed && !power;
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={fitted}
      onClick={() => {
        act(id);
      }}
      draggable={movable}
      onDragStart={(event) => {
        event.dataTransfer.setData(ASSEMBLY_DRAG, id);
        event.dataTransfer.effectAllowed = 'move';
        setDragging(id);
      }}
      onDragEnd={() => {
        setDragging(null);
      }}
      className={
        'nb-focus flex cursor-pointer items-center justify-start gap-1 rounded-lg border-[1.5px] border-ink px-1.5 py-1.5 text-[11px] font-bold transition-[transform,background-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:bg-pop-yellow hover:shadow-[2px_2px_0_var(--ink)] active:translate-y-0 active:scale-[0.97] ' +
        (dragging === id ? 'bg-pop-yellow' : fitted ? 'bg-pop-mint/30' : 'bg-white')
      }
    >
      <span aria-hidden="true">{fitted ? '✓' : '+'}</span>
      {step.shortLabel}
    </button>
  );
}

function Inventory() {
  const { installed, act, closed, power } = useAssembly();
  const full = installed.length === MOUNT_ORDER.length;
  return (
    <div
      className={
        CARD + ' workflow-panel-left lg:left-4 lg:max-h-[calc(100%-120px)] lg:overflow-auto'
      }
    >
      <div className="flex justify-between border-b-2 border-ink bg-pop-yellow px-3 py-2 font-bold">
        <span>Komponen</span>
        <span className="font-mono text-xs">
          {installed.length}/{MOUNT_ORDER.length}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 p-2 lg:grid-cols-2">
        {MOUNT_ORDER.map((id) => (
          <InventoryItem key={id} id={id} />
        ))}
      </div>
      <div className="flex gap-1.5 px-2 pb-2 lg:flex-col">
        <button
          type="button"
          disabled={power || closed || installed.length === 0}
          className={ACTION + ' bg-surface'}
          onClick={() => {
            act('clear');
          }}
        >
          Bongkar semua
        </button>
        {!full && (
          <button
            type="button"
            disabled={power || closed}
            className={ACTION + ' bg-pop-lilac'}
            onClick={() => {
              act('fill');
            }}
          >
            Rakit lengkap
          </button>
        )}
      </div>
    </div>
  );
}

function CaseControls() {
  const { power, closed, act, message, focus, dragging, installed } = useAssembly();
  const hint = 'Klik komponen untuk melepas. Klik + atau seret komponen ke slotnya.';
  const step = dragging ?? focus;
  return (
    <div className="pointer-events-none flex w-full flex-col gap-3 lg:absolute lg:top-4 lg:right-4 lg:w-[17%] lg:max-w-[198px]">
      <div className={CARD_BASE + ' workflow-panel-right'}>
        <div
          className={
            'flex items-center justify-between border-b-2 border-ink px-3 py-2 font-bold ' +
            (power ? 'bg-pop-mint' : 'bg-pop-blue')
          }
        >
          <span>Midrange</span>
          <span className="font-mono text-xs">{power ? 'ON' : 'OFF'}</span>
        </div>
        <div className="space-y-2 p-3">
          <p aria-live="polite" className="text-xs leading-relaxed font-semibold">
            {dragging ? 'Lepaskan di slot yang disorot.' : message || hint}
          </p>
          {step && !power && (
            <p className="text-xs leading-normal text-muted">{getStep(step).instruction}</p>
          )}
          <div className="flex gap-2 lg:flex-col">
            <button
              type="button"
              disabled={power}
              onClick={() => {
                act('case');
              }}
              className={ACTION}
            >
              {closed ? 'Buka panel' : 'Tutup panel'}
            </button>
            <button
              type="button"
              onClick={() => {
                act('power');
              }}
              className={ACTION + (power ? ' bg-pop-orange' : ' bg-pop-mint')}
            >
              {power ? 'Matikan PC' : 'Nyalakan PC'}
            </button>
          </div>
        </div>
      </div>
      {power && <PostTerminal installed={installed} />}
    </div>
  );
}

export function WorkflowPanels() {
  return (
    <div className="pointer-events-none flex w-full flex-col-reverse gap-3 lg:absolute lg:inset-0 lg:block">
      <Inventory />
      <CaseControls />
    </div>
  );
}

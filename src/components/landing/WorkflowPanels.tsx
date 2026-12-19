import { memo, useLayoutEffect, useRef, useState } from 'react';
import { MOUNT_ORDER, WORKBENCH_TEXT as TEXT, getStep } from '@/constants/assembly';
import { getPrerequisiteMessage, missingParent, type AssemblyAction } from '@/engine/assembly';
import { usePreview } from '@/hooks/usePreview';
import { PreviewInfo } from './PreviewInfo';
import { useWorkbench } from '@/hooks/useWorkbench';
import { CableInventory, CableMenuButton } from './CableInventory';
import { InventoryItem } from './InventoryItem';
import { PostTerminal } from './PostTerminal';
const CARD_BASE =
  'pointer-events-auto overflow-hidden rounded-2xl border-2 border-ink bg-surface text-sm text-ink shadow-[3px_3px_0_var(--ink)]';
const ACTION =
  'nb-focus w-full max-lg:min-h-11 cursor-pointer rounded-full border-2 border-ink px-2 py-2 text-xs font-bold transition-[transform,box-shadow,background-color] duration-150 hover:-translate-y-0.5 hover:shadow-[2px_2px_0_var(--ink)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none';

interface WorkflowActionProps {
  action: AssemblyAction;
  label: string;
  isDisabled?: boolean;
  color?: string;
}
function WorkflowAction({ action, label, isDisabled = false, color = '' }: WorkflowActionProps) {
  const { act } = useWorkbench();
  return (
    <button
      type="button"
      disabled={isDisabled}
      className={ACTION + ' ' + color}
      onClick={() => {
        act(action);
      }}
    >
      {label}
    </button>
  );
}

function Inventory() {
  const [showCables, setShowCables] = useState(false);
  const { installed, closed, power } = useWorkbench();
  const isLocked = power || closed;
  const isFull = installed.length === MOUNT_ORDER.length;
  return (
    <div
      className={
        CARD_BASE +
        ' min-w-0 lg:absolute lg:top-4 lg:w-[17%] lg:max-w-[198px] workflow-panel-left lg:left-5 lg:max-h-[calc(100%-2rem)] lg:overflow-auto lg:[scrollbar-width:thin]'
      }
    >
      {showCables ? (
        <CableInventory
          onBack={() => {
            setShowCables(false);
          }}
        />
      ) : (
        <>
          <div className="flex justify-between border-b-2 border-ink items-center bg-pop-lilac-soft px-3 py-2 font-bold">
            <span>{TEXT.inventory}</span>
            <span className="font-mono text-xs tabular-nums text-muted">
              {installed.length}/{MOUNT_ORDER.length}
            </span>
          </div>
          <div className="inventory-grid grid grid-cols-3 gap-1.5 p-2 lg:grid-cols-2">
            {MOUNT_ORDER.map((id) =>
              id === 'cables' ? (
                <CableMenuButton
                  key={id}
                  onOpen={() => {
                    setShowCables(true);
                  }}
                />
              ) : (
                <InventoryItem key={id} id={id} />
              ),
            )}
          </div>
          <div className="flex gap-1.5 px-2 pb-2 lg:flex-col">
            <WorkflowAction
              action="clear"
              isDisabled={isLocked || installed.length === 0}
              label={TEXT.clear}
              color="bg-surface"
            />
            {!isFull && (
              <WorkflowAction
                action="fill"
                isDisabled={isLocked}
                label={TEXT.fill}
                color="bg-pop-lilac"
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}

function CaseGuide() {
  const { dragging, focus, message, power, installed } = useWorkbench();
  const step = dragging ?? focus;
  const parent = dragging && missingParent(dragging, installed);
  const hint = dragging ? TEXT.dragging : message || TEXT.hint;
  return (
    <>
      <p aria-live="polite" className="text-xs leading-relaxed font-semibold text-balance">
        {parent ? getPrerequisiteMessage(parent) : hint}
      </p>
      {step && !power && !parent && (
        <p className="text-xs leading-normal text-muted">{getStep(step).instruction}</p>
      )}
    </>
  );
}

function CaseActions() {
  const { power, closed } = useWorkbench();
  return (
    <div className="case-actions flex gap-1.5 lg:gap-2 lg:flex-col">
      {!power && <WorkflowAction action="case" label={closed ? TEXT.open : TEXT.close} />}
      <WorkflowAction
        action="power"
        label={power ? TEXT.turnOff : TEXT.turnOn}
        color={power ? 'bg-pop-orange' : 'bg-pop-mint'}
      />
    </div>
  );
}

function CaseControls() {
  const { power, installed } = useWorkbench();
  return (
    <div className="pointer-events-none flex w-full min-w-0 flex-col gap-3 lg:absolute lg:top-4 lg:right-4 lg:w-[calc(17%+4px)] lg:max-w-[202px] lg:max-h-[calc(100%-2rem)] lg:overflow-y-auto lg:pr-1 lg:pb-1 lg:pointer-events-auto lg:[scrollbar-width:thin] lg:*:shrink-0">
      <div className={CARD_BASE + ' workflow-panel-right'}>
        <div
          className={
            'flex items-center justify-between border-b-2 border-ink px-3 py-2 font-bold ' +
            (power ? 'bg-pop-mint-soft' : 'bg-pop-blue-soft')
          }
        >
          <span>{TEXT.preset}</span>
          <span className="flex items-center gap-1.5 font-mono text-xs">
            <span
              aria-hidden="true"
              className={'size-2 rounded-full ' + (power ? 'bg-[var(--brand-pcb)]' : 'bg-muted')}
            />
            {power ? TEXT.on : TEXT.off}
          </span>
        </div>
        <div className="flex flex-col gap-2 p-2 lg:p-3">
          <CaseGuide />
          <div className="max-lg:order-first">
            <CaseActions />
          </div>
        </div>
      </div>
      {power && <PostTerminal installed={installed} />}
    </div>
  );
}

export const WorkflowPanels = memo(function WorkflowPanels() {
  const { power } = useWorkbench();
  const { expanded } = usePreview();
  const controlsRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (controlsRef.current) controlsRef.current.scrollTop = 0;
  }, [power, expanded]);
  if (!expanded) return <PreviewInfo />;
  return (
    <div
      id="rig-controls"
      ref={controlsRef}
      data-powered={power}
      className="rig-controls pointer-events-none flex w-full min-w-0 flex-col gap-3 lg:absolute lg:inset-0 lg:block"
    >
      <Inventory />
      <CaseControls />
    </div>
  );
});

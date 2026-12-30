import {
  PREVIEW_TEXT as COPY,
  WORKBENCH_TEXT as TEXT,
  getStep,
  MOUNT_ORDER,
} from '@/constants/assembly';
import { PartDetail } from './PartDetail';
import { CABLE_ROUTES } from '@/constants/cabling';
import { useWorkbench } from '@/hooks/useWorkbench';
import { usePreview } from '@/hooks/usePreview';
import type { CableId } from '@/types/cabling';
import type { HeroPartId } from '@/types/iso';

function PreviewAction({ id, cable }: { id: HeroPartId; cable?: CableId }) {
  const { installed, connected, power, closed, act, leaving } = useWorkbench();
  const { selection, inspect } = usePreview();
  const fitted = cable ? connected.includes(cable) : id !== 'case' && installed.includes(id);
  const label =
    id === 'case' ? (closed ? TEXT.open : TEXT.close) : fitted ? TEXT.remove : TEXT.install;
  const hint = id === 'case' ? label : fitted ? TEXT.removeHint : TEXT.installHint;
  if (power) return <span>{COPY.showPower}</span>;
  if (selection.hovered && !selection.pinned) return <span>{hint}</span>;
  return (
    <button
      className="nb-focus preview-action"
      type="button"
      disabled={!!leaving.length}
      onClick={() => {
        act(cable ? { type: 'cable', id: cable } : id);
        inspect(null);
      }}
    >
      {label}
    </button>
  );
}

export function PreviewInfo() {
  const { selection } = usePreview();
  const { focus, focusCable, isManual, closed, power, installed, act, leaving } = useWorkbench();
  const id = selection.hovered ?? (closed ? 'case' : isManual ? focus : null);
  const step = id ? getStep(id) : null;
  const cableId = id === 'cables' ? (selection.activeCable ?? focusCable) : undefined;
  const cable = cableId ? CABLE_ROUTES[cableId] : null;
  const canRestore = !closed && !power && isManual && installed.length < MOUNT_ORDER.length;
  return (
    <aside
      id="rig-controls"
      className="preview-info workflow-panel-left"
      aria-live="polite"
      aria-atomic="true"
    >
      {id && <PartDetail id={id} cable={cableId} />}
      <div className="preview-label text-balance">{step?.model ?? COPY.section}</div>
      <h2>{cable?.label ?? step?.label ?? COPY.title}</h2>
      {step ? (
        <p>{cable?.purpose ?? step.purpose}</p>
      ) : (
        <p>
          <span className="preview-mouse">{COPY.mouseHint}</span>
          <span className="preview-touch">{COPY.touchHint}</span>
        </p>
      )}
      <div className="preview-actions">
        {id ? (
          <PreviewAction id={id} cable={cableId} />
        ) : power ? (
          COPY.showPower
        ) : (
          !canRestore && (
            <>
              <span className="preview-mouse">{COPY.dragHint}</span>
              <span className="preview-touch">{COPY.gestureHint}</span>
            </>
          )
        )}
        {canRestore && (
          <button
            type="button"
            disabled={!!leaving.length}
            className="nb-focus preview-action"
            onClick={() => {
              act('fill');
            }}
          >
            {TEXT.fill}
          </button>
        )}
      </div>
    </aside>
  );
}

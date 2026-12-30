import { useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import type { RigZoom } from '@/hooks/useRigZoom';
import { ORBIT, ZOOM } from '@/constants/orbit';

interface OrbitControlsProps {
  angle: number;
  isTop: boolean;
  onTop: () => void;
  zoom: RigZoom;
  onTilt: (direction: -1 | 1) => void;
  onTurn: (direction: -1 | 0 | 1) => void;
}

const TURN_BUTTON =
  'nb-focus flex size-11 lg:size-9 cursor-pointer items-center justify-center rounded-full transition-[transform,background-color] duration-150 hover:scale-105 hover:bg-pop-lilac-soft focus-visible:bg-pop-lilac-soft active:scale-90 active:bg-pop-blue';
interface TurnButtonProps extends Pick<OrbitControlsProps, 'onTurn'> {
  direction: 1 | -1;
}
function TurnButton({ direction, onTurn }: TurnButtonProps) {
  const label = direction === 1 ? ORBIT.right : ORBIT.left;
  return (
    <button
      type="button"
      className={TURN_BUTTON}
      aria-label={label}
      title={label}
      onClick={() => {
        onTurn(direction);
      }}
    >
      <TurnArrow right={direction === 1} />
    </button>
  );
}
function ResetArrow() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0" />
    </svg>
  );
}

function ZoomControls({ zoom }: Pick<OrbitControlsProps, 'zoom'>) {
  const [percent, setPercent] = useState(() => Math.round(zoom.scale.get() * 100));
  useMotionValueEvent(zoom.scale, 'change', (value) => {
    setPercent(Math.round(value * 100));
  });
  return (
    <div className="rig-zoom flex items-center">
      <button
        type="button"
        title={ZOOM.out}
        aria-label={ZOOM.out}
        className={TURN_BUTTON}
        disabled={percent <= ZOOM.min * 100}
        onClick={() => {
          zoom.change(-1);
        }}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <button
        type="button"
        title={ZOOM.reset}
        aria-label={ZOOM.reset}
        className="nb-focus h-11 lg:h-8 w-14 cursor-pointer rounded-full font-mono text-sm font-bold tabular-nums hover:bg-pop-blue-soft"
        onClick={() => {
          zoom.change(0);
        }}
      >
        {percent}%
      </button>
      <button
        type="button"
        title={ZOOM.in}
        aria-label={ZOOM.in}
        className={TURN_BUTTON}
        disabled={percent >= ZOOM.max * 100}
        onClick={() => {
          zoom.change(1);
        }}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

export function OrbitControls({ angle, onTurn, onTilt, zoom, isTop, onTop }: OrbitControlsProps) {
  const degrees = ((Math.round(angle) % ORBIT.fullTurn) + ORBIT.fullTurn) % ORBIT.fullTurn;

  return (
    <div className="rig-toolbar workflow-toolbar-in pointer-events-auto flex items-center justify-center">
      <div
        role="group"
        aria-label={ORBIT.group}
        title={ORBIT.hint}
        onKeyDown={(event) => {
          if (event.altKey || event.metaKey || event.ctrlKey) return;
          if (event.key === 'ArrowUp') onTilt(1);
          else if (event.key === 'ArrowDown') onTilt(-1);
          else if (event.key === 'ArrowLeft') onTurn(-1);
          else if (event.key === 'ArrowRight') onTurn(1);
          else if (event.key === '+' || event.key === '=') zoom.change(1);
          else if (event.key === '-') zoom.change(-1);
          else if (event.key === '0') zoom.change(0);
          else return;
          event.preventDefault();
          event.stopPropagation();
        }}
        className="rig-tools flex items-center gap-0.5 rounded-full border-2 border-border bg-surface p-0.5 shadow-[var(--shadow-sm)] lg:border-[1.5px] lg:shadow-none lg:bg-bg-alt"
      >
        <TurnButton direction={-1} onTurn={onTurn} />
        <button
          type="button"
          aria-label={ORBIT.reset}
          title={ORBIT.reset}
          onClick={() => {
            onTurn(0);
          }}
          className="nb-focus flex h-11 min-w-18 lg:h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-pop-blue-soft px-2 font-mono text-sm font-bold tabular-nums transition-[transform,background-color] duration-150 hover:scale-[1.03] hover:bg-pop-blue active:scale-95"
        >
          <ResetArrow />
          {degrees}°
        </button>
        <TurnButton direction={1} onTurn={onTurn} />
        <button
          type="button"
          className={TURN_BUTTON + ' aria-pressed:bg-pop-blue'}
          title={ORBIT.topView}
          aria-label={ORBIT.topView}
          aria-pressed={isTop}
          onClick={() => {
            if (isTop) onTurn(0);
            else onTop();
          }}
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 8V3h5m8 0h5v5m0 8v5h-5M8 21H3v-5" />
            <rect x="7.5" y="7.5" width="9" height="9" rx="1" />
          </svg>
        </button>
        <ZoomControls zoom={zoom} />
      </div>
    </div>
  );
}

function TurnArrow({ right = false }: { right?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      className={right ? '-scale-x-100' : ''}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1.8 7.6" />
    </svg>
  );
}

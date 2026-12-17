import { ORBIT } from '@/constants/orbit';

interface OrbitControlsProps {
  angle: number;
  onTurn: (direction: -1 | 0 | 1) => void;
}

export function OrbitControls({ angle, onTurn }: OrbitControlsProps) {
  const degrees = ((Math.round(angle) % ORBIT.fullTurn) + ORBIT.fullTurn) % ORBIT.fullTurn;
  const buttonClass =
    'nb-focus flex size-10 cursor-pointer items-center justify-center rounded-full transition-[transform,background-color] duration-150 hover:scale-105 hover:bg-pop-lilac focus-visible:bg-pop-lilac active:scale-90 active:bg-pop-yellow';
  return (
    <div className="workflow-panel-up pointer-events-auto flex flex-col items-center gap-2 lg:absolute lg:bottom-5 lg:left-7 lg:items-start">
      <div
        role="group"
        aria-label={ORBIT.group}
        className="flex items-center gap-1 rounded-full border-2 border-ink bg-surface p-1 shadow-[3px_3px_0_var(--ink)]"
      >
        <button
          type="button"
          className={buttonClass}
          aria-label={ORBIT.left}
          title={ORBIT.left}
          onClick={() => {
            onTurn(-1);
          }}
        >
          <TurnArrow />
        </button>
        <button
          type="button"
          aria-label={ORBIT.reset}
          title={ORBIT.reset}
          onClick={() => {
            onTurn(0);
          }}
          className="nb-focus flex h-9 min-w-20 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-pop-yellow px-2 font-mono text-sm font-bold tabular-nums transition-[transform,background-color] duration-150 hover:scale-[1.03] hover:bg-pop-yellow-soft active:scale-95"
        >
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
            <path d="M3 5v6h6M3.4 10a9 9 0 1 1 1.1 7" />
          </svg>
          {degrees}°
        </button>
        <button
          type="button"
          className={buttonClass}
          aria-label={ORBIT.right}
          title={ORBIT.right}
          onClick={() => {
            onTurn(1);
          }}
        >
          <TurnArrow right />
        </button>
      </div>
      <span className="text-xs font-semibold text-muted lg:pl-4">{ORBIT.hint}</span>
    </div>
  );
}

function TurnArrow({ right = false }: { right?: boolean }) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      className={right ? '-scale-x-100' : ''}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 4 5 8l4 4M5 8h8c5 0 9 2 9 5s-4 5-10 5c-5 0-9-1.7-10-4" />
    </svg>
  );
}

interface BackdropShape {
  id: string;
  className: string;
}

const BACKDROP_SHAPES: readonly BackdropShape[] = [
  {
    id: 'top-left-block',
    className: '-top-6 -left-6 h-40 w-52 rounded-[10px] border-2 border-ink bg-pop-yellow',
  },
  {
    id: 'top-right-pill',
    className: 'top-4 -right-6 h-20 w-44 -rotate-3 rounded-[8px] border-2 border-ink bg-pop-lilac',
  },
  {
    id: 'bottom-left-pill',
    className: 'bottom-6 -left-6 h-24 w-40 rotate-3 rounded-[8px] border-2 border-ink bg-pop-blush',
  },
  {
    id: 'bottom-right-block',
    className: '-right-6 -bottom-6 h-44 w-56 rounded-[10px] border-2 border-ink bg-pop-mint',
  },
  {
    id: 'top-center-spark',
    className:
      'top-2.5 left-[28%] h-4 w-4 rotate-12 rounded-[3px] border-2 border-ink bg-pop-orange',
  },
  {
    id: 'left-mid-dot',
    className: 'top-[46%] left-3 h-3.5 w-3.5 rounded-[3px] border-2 border-ink bg-pop-blue',
  },
  {
    id: 'right-mid-dot',
    className:
      'top-[54%] right-3 h-4 w-4 rotate-45 rounded-[3px] border-2 border-ink bg-pop-yellow',
  },
];

export function DeckBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="bg-soft-dots pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      {BACKDROP_SHAPES.map((shape) => (
        <span key={shape.id} className={`absolute ${shape.className}`} />
      ))}
    </div>
  );
}

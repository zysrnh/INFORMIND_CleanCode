interface BackdropShape {
  id: string;
  className: string;
}

const BACKDROP_SHAPES: readonly BackdropShape[] = [
  {
    id: 'top-left-block',
    className:
      '-top-8 -left-8 h-44 w-56 rounded-br-[44px] border-2 border-ink bg-pop-yellow shadow-[6px_6px_0_var(--ink)]',
  },
  {
    id: 'top-right-pill',
    className:
      'top-4 -right-6 h-24 w-48 -rotate-6 rounded-full border-2 border-ink bg-pop-lilac shadow-[6px_6px_0_var(--ink)]',
  },
  {
    id: 'bottom-left-pill',
    className:
      'bottom-6 -left-8 h-28 w-44 rotate-6 rounded-[24px] border-2 border-ink bg-pop-blush shadow-[6px_6px_0_var(--ink)]',
  },
  {
    id: 'bottom-right-block',
    className:
      '-right-8 -bottom-8 h-48 w-60 rounded-tl-[48px] border-2 border-ink bg-pop-mint shadow-[6px_6px_0_var(--ink)]',
  },
  {
    id: 'top-center-spark',
    className:
      'top-2.5 left-[28%] h-4 w-4 rotate-12 rounded-[4px] border-2 border-ink bg-pop-orange shadow-[2px_2px_0_var(--ink)]',
  },
  {
    id: 'left-mid-dot',
    className:
      'top-[46%] left-3 h-3.5 w-3.5 rounded-full border-2 border-ink bg-pop-blue shadow-[2px_2px_0_var(--ink)]',
  },
  {
    id: 'right-mid-dot',
    className:
      'top-[54%] right-3 h-4 w-4 rotate-45 rounded-[3px] border-2 border-ink bg-pop-yellow shadow-[2px_2px_0_var(--ink)]',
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

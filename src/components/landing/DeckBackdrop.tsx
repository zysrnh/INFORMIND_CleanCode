import { PcbTraces } from './backdrop/PcbTraces';

export function DeckBackdrop({ showOnMobile = false }: { showOnMobile?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={
        'board-backdrop pointer-events-none absolute inset-0 overflow-hidden ' +
        (showOnMobile ? 'deck-ornaments' : 'hidden lg:block')
      }
    >
      <PcbTraces />
    </div>
  );
}

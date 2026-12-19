import { WORKBENCH_TEXT } from '@/constants/assembly';
import { usePostPreview } from '@/hooks/usePostPreview';
import type { MountId } from '@/types/iso';
import { AmiLogo } from './AmiLogo';

interface PostTerminalProps {
  installed: readonly MountId[];
}
export function PostTerminal({ installed }: PostTerminalProps) {
  const { isReady, visibleLines } = usePostPreview(installed);
  return (
    <div
      role="status"
      aria-live="polite"
      className="workflow-panel-up pointer-events-auto overflow-hidden rounded-2xl border-2 border-ink bg-[var(--console-bg)] font-mono text-[10px] leading-relaxed text-[var(--console-text)] shadow-[3px_3px_0_var(--ink)]"
    >
      <div className="flex items-center justify-between border-b border-white/15 bg-white/5 px-2.5 py-1.5 text-[10px] font-bold">
        <span>{WORKBENCH_TEXT.bios}</span>
        <span className={isReady ? 'text-[var(--console-ok)]' : 'text-pop-blue'}>
          {isReady ? WORKBENCH_TEXT.postReady : WORKBENCH_TEXT.boot}
        </span>
      </div>
      <div className="p-2">
        <ul className="space-y-0.5">
          {visibleLines.map((line) => (
            <li key={line.text} className="flex items-start gap-1">
              <span
                className={
                  line.isPresent
                    ? 'shrink-0 text-[var(--console-ok)]'
                    : 'shrink-0 text-[var(--console-fail)]'
                }
              >
                <span className="sr-only">{line.isPresent ? '[OK]' : '[--]'}</span>
                <span aria-hidden="true" className="font-bold">
                  {line.isPresent ? '✓' : '×'}
                </span>
              </span>
              <span className="break-words">{line.text}</span>
            </li>
          ))}
        </ul>
        {isReady && <AmiLogo />}
      </div>
    </div>
  );
}

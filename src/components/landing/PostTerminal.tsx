'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { MountId } from '@/types/iso';

interface PostLine {
  ok: boolean;
  text: string;
}

const POST_STEP_MS = 220;

function buildPostLines(installed: readonly MountId[]): PostLine[] {
  const lines: PostLine[] = [
    { ok: true, text: 'ATX/EPS 650W RAIL' },
    { ok: true, text: 'AMD RYZEN 5 7600' },
    { ok: true, text: 'DDR5 32GB DUAL CH' },
    { ok: true, text: 'PCIE GPU DETECTED' },
    installed.includes('ssd')
      ? { ok: true, text: 'NVME KINGSTON 1TB' }
      : { ok: false, text: 'NO NVME BOOT DISK' },
  ];
  if (installed.includes('hdd')) {
    lines.push({ ok: true, text: 'SATA SEAGATE 2TB' });
  }
  return lines;
}

function AmiLogo() {
  return (
    <div className="workflow-panel-up mt-2 border-t border-white/15 pt-2">
      <svg
        viewBox="0 0 180 48"
        role="img"
        aria-label="American Megatrends BIOS"
        className="h-auto w-full"
      >
        <g fill="#E53935">
          <polygon points="18,4 22,12 14,12" />
          <polygon points="12.5,15 23.5,15 26,20 10,20" />
          <polygon points="8.5,23 27.5,23 30,28 6,28" />
          <polygon points="4.5,31 15,31 13,36 2,36" />
          <polygon points="21,31 31.5,31 34,36 23,36" />
        </g>
        <text
          x="40"
          y="20"
          fill="#F7F4EE"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="14"
          fontWeight="800"
          letterSpacing="-0.3"
        >
          American
        </text>
        <text
          x="40"
          y="35"
          fill="#F7F4EE"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          fontSize="14"
          fontWeight="800"
          letterSpacing="-0.3"
        >
          Megatrends
        </text>
        <text
          x="40"
          y="45"
          fill="#B8B1A8"
          fontFamily="ui-monospace, monospace"
          fontSize="7"
          letterSpacing="0.4"
        >
          AMIBIOS · PRESS DEL FOR SETUP
        </text>
      </svg>
    </div>
  );
}

export function PostTerminal({ installed }: { installed: readonly MountId[] }) {
  const reduced = useReducedMotion();
  const lines = buildPostLines(installed);
  const [shown, setShown] = useState(0);
  const visibleCount = reduced ? lines.length + 1 : shown;

  useEffect(() => {
    if (reduced) return;

    const timer = window.setInterval(() => {
      setShown((prev) => {
        if (prev > lines.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, POST_STEP_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [reduced, lines.length]);

  const showAmi = visibleCount > lines.length;

  return (
    <div
      role="status"
      aria-live="polite"
      className="workflow-panel-up pointer-events-auto overflow-hidden rounded-2xl border-2 border-ink bg-[var(--console-bg)] font-mono text-[10px] leading-relaxed text-[var(--console-text)] shadow-[4px_4px_0_var(--ink)]"
    >
      <div className="flex items-center justify-between border-b-2 border-ink bg-[#2B2623] px-2.5 py-1 text-[10px] font-bold">
        <span>BIOS · POST</span>
        <span className={showAmi ? 'text-[var(--console-ok)]' : 'text-pop-yellow'}>
          {showAmi ? 'READY' : 'BOOT'}
        </span>
      </div>
      <div className="p-2.5">
        <ul className="space-y-0.5">
          {lines.slice(0, visibleCount).map((line) => (
            <li key={line.text} className="flex items-start gap-1.5">
              <span
                className={
                  line.ok ? 'shrink-0 text-[var(--console-ok)]' : 'shrink-0 text-[var(--console-fail)]'
                }
              >
                {line.ok ? '[OK]' : '[--]'}
              </span>
              <span className="truncate">{line.text}</span>
            </li>
          ))}
        </ul>
        {showAmi && <AmiLogo />}
      </div>
    </div>
  );
}

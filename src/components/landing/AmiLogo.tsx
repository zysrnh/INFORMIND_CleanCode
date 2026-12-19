import { WORKBENCH_TEXT } from '@/constants/assembly';

export function AmiLogo() {
  return (
    <div className="flex items-center gap-1 mt-2 border-t border-white/15 pt-2 text-[9px] text-pop-blue">
      <svg
        viewBox="0 0 20 20"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="12" height="12" rx="2" />
        <path d="M7 1v3m6-3v3M7 16v3m6-3v3M1 7h3m-3 6h3m12-6h3m-3 6h3M8 8h4v4H8z" />
      </svg>
      {WORKBENCH_TEXT.firmware}
    </div>
  );
}

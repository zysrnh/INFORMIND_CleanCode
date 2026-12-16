import { POP_ACCENT_STYLES } from '@/constants/theme';
import type { PopAccentKey } from '@/types/iso';

interface SectionHeaderProps {
  eyebrow?: string;
  accent?: PopAccentKey;
  title: string;
  description: string;
}

export function SectionHeader({
  eyebrow,
  accent = 'yellow',
  title,
  description,
}: SectionHeaderProps) {
  const accentStyle = POP_ACCENT_STYLES[accent];

  return (
    <div className="max-w-3xl">
      {eyebrow && (
        <span
          className={`nb-pill inline-flex items-center px-3 py-1 font-mono text-xs font-bold tracking-wider uppercase ${accentStyle.bg} ${accentStyle.text}`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-2xl leading-[1.1] font-bold tracking-[-0.02em] text-ink sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
    </div>
  );
}

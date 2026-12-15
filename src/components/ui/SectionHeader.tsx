interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <span className="inline-block border-2 border-[#181B20] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-[#0F6E56] uppercase shadow-[2px_2px_0_#181B20]">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#181B20] sm:text-3xl">{title}</h2>
      <p className="mt-2.5 text-sm leading-relaxed text-[#4A525D] sm:text-base">{description}</p>
    </div>
  );
}

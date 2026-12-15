interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <span className="inline-block border-2 border-[#231B15] bg-[#EFECE4] px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-[#231B15] uppercase shadow-[2px_2px_0_#231B15]">
        {eyebrow}
      </span>
      <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#231B15] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#5C534A] sm:text-base">{description}</p>
    </div>
  );
}

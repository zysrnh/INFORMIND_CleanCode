interface SectionHeaderProps {
  title: string;
  description: string;
}

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl leading-[1.12] font-bold tracking-[-0.025em] text-ink sm:text-3xl lg:text-[1.85rem]">
        {title}
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base lg:mt-1.5 lg:text-sm">
        {description}
      </p>
    </div>
  );
}

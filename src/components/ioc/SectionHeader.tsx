export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5">
      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</div>
      <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground">{title}</h2>
      <p className="mt-1 max-w-2xl text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

/**
 * Unified hero used across dashboard pages so theme + alignment stay consistent.
 * Emerald gradient background, gold accent highlight, Playfair display title.
 * Note: per design rules, no logo/seal is rendered inside page headings.
 */
export function PageHero({ eyebrow, title, highlight, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-primary/30 shadow-elevated">
      <div className="absolute inset-0 gov-gradient" />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 50%, hsl(var(--gold) / 0.35) 0, transparent 40%), radial-gradient(circle at 75% 30%, hsl(0 0% 100% / 0.15) 0, transparent 50%)",
        }}
      />
      <div className="relative px-6 py-7 md:py-8">
        <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/80 mb-2">
          <span className="h-1 w-1 rounded-full bg-gold" />
          {eyebrow}
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold leading-tight text-primary-foreground">
          {title}
          {highlight && <span className="text-gold"> {highlight}</span>}
        </h1>
        {description && (
          <p className="mt-1.5 text-xs md:text-sm text-primary-foreground/80 max-w-3xl">{description}</p>
        )}
      </div>
    </section>
  );
}

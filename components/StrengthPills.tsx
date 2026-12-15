/** The strengths a role drew on, as small outlined pills; `compact` fits them under a card's text. */
export function StrengthPills({ items, compact = false, className = "" }: { items: string[]; compact?: boolean; className?: string }) {
  return (
    <span className={`flex flex-wrap ${compact ? "gap-1" : "gap-1.5"} ${className}`}>
      {items.map((s) => (
        <span
          key={s}
          className={`rounded-md border border-current/20 opacity-80 ${compact ? "px-1.5 py-px text-[11px] leading-[1.35]" : "px-2 py-0.5 text-[12px] leading-[1.4]"}`}
        >
          {s}
        </span>
      ))}
    </span>
  );
}

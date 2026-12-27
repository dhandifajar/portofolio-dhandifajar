import { cn } from "@/lib/utils";

interface SectionDividerProps {
  label: string;
  variant?: "blueprint" | "perforated" | "checker" | "pulse";
  className?: string;
}

export function SectionDivider({
  label,
  variant = "blueprint",
  className,
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 py-2 select-none sm:px-8 sm:py-3",
        className
      )}
    >
      {/* Vertical lead-in stem linking previous section */}
      <span className="h-5 w-px bg-gradient-to-b from-transparent to-[var(--border-hairline)]" />

      {variant === "blueprint" && (
        <div className="relative flex w-full items-center gap-3">
          <span className="font-mono text-xs leading-none text-[var(--accent-crimson)]/70">
            +
          </span>
          <div className="relative h-px flex-1 bg-[var(--border-hairline)]">
            <span className="absolute -top-1 left-1/4 h-2 w-px bg-[var(--border-hairline)]" />
            <span className="absolute -top-1 right-1/4 h-2 w-px bg-[var(--border-hairline)]" />
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.09em] text-[var(--ink-secondary)] shadow-[0_2px_10px_rgba(22,20,19,0.04)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-crimson)]" />
            <span>{label}</span>
          </span>
          <div className="relative h-px flex-1 bg-[var(--border-hairline)]">
            <span className="absolute -top-1 left-1/4 h-2 w-px bg-[var(--border-hairline)]" />
            <span className="absolute -top-1 right-1/4 h-2 w-px bg-[var(--border-hairline)]" />
          </div>
          <span className="font-mono text-xs leading-none text-[var(--accent-crimson)]/70">
            +
          </span>
        </div>
      )}

      {variant === "perforated" && (
        <div className="relative flex w-full items-center gap-2.5">
          <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]" />
          <div className="h-0 flex-1 border-t border-dashed border-[var(--border-hairline)]" />
          <span className="hidden font-mono text-[10px] font-bold tracking-widest text-[var(--accent-crimson)]/60 sm:inline">
            &#47;&#47;
          </span>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#292524] bg-[#161413] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.09em] text-[#FAF8F5] shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F27A5E]" />
            <span>{label}</span>
          </span>
          <span className="hidden font-mono text-[10px] font-bold tracking-widest text-[var(--accent-crimson)]/60 sm:inline">
            &#47;&#47;
          </span>
          <div className="h-0 flex-1 border-t border-dashed border-[var(--border-hairline)]" />
          <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)]" />
        </div>
      )}

      {variant === "checker" && (
        <div className="relative flex w-full items-center justify-center">
          <div className="w-full overflow-hidden rounded-full border border-[var(--border-hairline)]">
            <div className="mini-checker-ribbon" />
          </div>
          <span className="absolute inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--accent-crimson)]/35 bg-[var(--bg-canvas)] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.09em] text-[var(--accent-crimson)] shadow-[0_2px_10px_rgba(22,20,19,0.06)]">
            <span>{label}</span>
          </span>
        </div>
      )}

      {variant === "pulse" && (
        <div className="relative flex w-full items-center gap-2.5">
          <span className="h-2 w-2 shrink-0 rotate-45 border border-[var(--accent-crimson)]/60 bg-[var(--bg-canvas)]" />
          <div className="h-px flex-1 bg-gradient-to-r from-[var(--border-hairline)] via-[var(--border-hairline)] to-[var(--accent-crimson)]/45" />
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-1 font-mono text-[10px] font-semibold tracking-[0.09em] text-[var(--ink-primary)]">
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent-crimson)]" />
            <span>{label}</span>
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-[var(--border-hairline)] via-[var(--border-hairline)] to-[var(--accent-crimson)]/45" />
          <span className="h-2 w-2 shrink-0 rotate-45 border border-[var(--accent-crimson)]/60 bg-[var(--bg-canvas)]" />
        </div>
      )}

      {/* Vertical lead-out stem linking next section */}
      <span className="h-5 w-px bg-gradient-to-b from-[var(--border-hairline)] to-transparent" />
    </div>
  );
}

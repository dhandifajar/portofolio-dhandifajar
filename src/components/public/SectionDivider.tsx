import { cn } from "@/lib/utils";

export type DividerTheme =
  | "crimson"
  | "terracotta-gold"
  | "stone-crimson"
  | "amber-stone"
  | "obsidian-terracotta"
  | "sky-sun"
  | "crimson-obsidian";

export type DividerSurface = "canvas" | "linen" | "obsidian";

interface SectionDividerProps {
  label: string;
  theme?: DividerTheme;
  from?: DividerSurface;
  to?: DividerSurface;
  className?: string;
}

const SURFACE_HEX: Record<DividerSurface, string> = {
  canvas: "#FAF8F5",
  linen: "#EAE3D8",
  obsidian: "#161413",
};

const THEME_PALETTES: Record<
  DividerTheme,
  { accentTop: string; accentBottom: string }
> = {
  crimson: { accentTop: "#A82414", accentBottom: "#D9411E" },
  "terracotta-gold": { accentTop: "#D9411E", accentBottom: "#E5B44A" },
  "stone-crimson": { accentTop: "#D6CDC2", accentBottom: "#A82414" },
  "amber-stone": { accentTop: "#E5B44A", accentBottom: "#D6CDC2" },
  "obsidian-terracotta": { accentTop: "#292524", accentBottom: "#D9411E" },
  "sky-sun": { accentTop: "#68B3EB", accentBottom: "#FFD84D" },
  "crimson-obsidian": { accentTop: "#A82414", accentBottom: "#292524" },
};

export function SectionDivider({
  label,
  theme = "crimson",
  from = "canvas",
  to = "canvas",
  className,
}: SectionDividerProps) {
  const fromColor = SURFACE_HEX[from];
  const toColor = SURFACE_HEX[to];
  const { accentTop, accentBottom } = THEME_PALETTES[theme];
  const isDarkFrom = from === "obsidian";

  return (
    <div
      aria-hidden="true"
      className={cn("relative w-full overflow-hidden select-none", className)}
      style={{ backgroundColor: fromColor }}
    >
      {/* Subtle chapter coordinate strip above the colored checkered seam */}
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 pt-4 pb-2 sm:px-8">
        <span
          className={cn(
            "inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.09em]",
            isDarkFrom ? "text-[#A8A29E]" : "text-[var(--ink-muted)]"
          )}
        >
          <span
            className="h-2 w-2 shrink-0"
            style={{ backgroundColor: accentTop }}
          />
          <span>[ {label} ]</span>
        </span>
        <span
          className={cn(
            "mx-4 h-px flex-1 bg-gradient-to-r to-transparent",
            isDarkFrom
              ? "from-white/15"
              : from === "linen"
                ? "from-[#CFC6B8]"
                : "from-[var(--border-hairline)]"
          )}
        />
        <span className="inline-flex items-center gap-1">
          <span
            className="h-1.5 w-1.5"
            style={{ backgroundColor: accentTop }}
          />
          <span
            className="h-1.5 w-1.5"
            style={{ backgroundColor: accentBottom }}
          />
        </span>
      </div>

      {/* Razor-sharp 2-row orthogonal colored checkerboard */}
      <div className="w-full overflow-hidden">
        <div
          className="h-[12px] w-full"
          style={{
            backgroundImage: `repeating-linear-gradient(to right, ${fromColor} 0 12px, ${accentTop} 12px 24px)`,
          }}
        />
        <div
          className="h-[12px] w-full"
          style={{
            backgroundImage: `repeating-linear-gradient(to right, ${accentBottom} 0 12px, ${toColor} 12px 24px)`,
          }}
        />
      </div>
    </div>
  );
}

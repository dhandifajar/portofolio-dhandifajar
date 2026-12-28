import type { Dictionary } from "@/data/i18n";

interface DatabaseSchemaPreviewProps {
  copy: Dictionary["coreStack"]["dbPreview"];
}

export function DatabaseSchemaPreview({ copy }: DatabaseSchemaPreviewProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/18 bg-black/22 p-3.5">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[#FFE4DF]/80">
          {copy.tag}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#FFE4DF]/90">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
          />
          <span>{copy.engine}</span>
        </span>
      </div>

      {/* Authentic relational schema link */}
      <div className="flex items-center gap-2 rounded-xl border border-white/14 bg-black/20 px-3 py-2 font-mono text-[10.5px]">
        <span className="shrink-0 rounded-md border border-white/20 bg-white/12 px-2 py-0.5 font-semibold text-white">
          projects
        </span>
        <span className="h-px flex-1 bg-white/25" aria-hidden="true" />
        <span className="shrink-0 rounded-full border border-[#F5CC65]/40 bg-[#F5CC65]/15 px-1.5 py-0.5 text-[9.5px] font-semibold text-[#FDE68A]">
          1 : N
        </span>
        <span className="h-px flex-1 bg-white/25" aria-hidden="true" />
        <span className="shrink-0 rounded-md border border-white/20 bg-white/12 px-2 py-0.5 font-semibold text-white">
          project_images
        </span>
      </div>

      {/* Compact schema & security guardrails */}
      <ul className="flex flex-col gap-1.5" role="list">
        {copy.rows.map((row) => (
          <li
            key={row.key}
            className="flex items-center gap-2.5 rounded-lg border border-white/12 bg-white/[0.06] px-2.5 py-1.5"
          >
            <span className="w-[58px] shrink-0 font-mono text-[9.5px] font-semibold tracking-[0.06em] text-[#FDE68A]">
              {row.key}
            </span>
            <span className="truncate font-mono text-[10.5px] text-white/90">
              {row.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

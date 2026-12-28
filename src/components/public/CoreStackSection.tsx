import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";
import { CoreStackPatchbay } from "./CoreStackPatchbay";
import { FrontendLogoLoop } from "./FrontendLogoLoop";
import { ToolsKeycapDeck } from "./ToolsKeycapDeck";

interface CoreStackSectionProps {
  locale: Locale;
  copy: Dictionary["coreStack"];
}

const SURFACE_STYLES = [
  {
    span: "lg:col-span-7",
    card: "bg-[#FAF8F5] border border-[#E6E0D8] text-[#161413]",
    tag: "text-[var(--accent-crimson)]",
    num: "text-[#DFD7CC]",
    serif: "text-[var(--accent-crimson)]",
    desc: "text-[var(--ink-secondary)]",
    chip: "bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-[#161413]",
  },
  {
    span: "lg:col-span-5",
    card: "bg-[#1F1C1A] border border-white/12 text-[#FAF8F5]",
    tag: "text-[#F27A5E]",
    num: "text-white/10",
    serif: "text-[#F27A5E]",
    desc: "text-[#A8A29E]",
    chip: "bg-[#2C2825] border border-white/10 text-[#FAF8F5]",
  },
  {
    span: "lg:col-span-5",
    card: "bg-gradient-to-br from-[#DF4A23] via-[#A82414] to-[#681107] border border-white/20 text-white",
    tag: "text-[#FFE4DF]",
    num: "text-white/20",
    serif: "text-[#FFE4DF]",
    desc: "text-[#FFE4DF]/85",
    chip: "bg-white/15 border border-white/25 text-white",
  },
  {
    span: "lg:col-span-7",
    card: "bg-[#EAE3D8] border border-[#D8CFC2] text-[#161413]",
    tag: "text-[var(--accent-crimson)]",
    num: "text-[#CFC5B6]",
    serif: "text-[var(--accent-crimson)]",
    desc: "text-[var(--ink-secondary)]",
    chip: "bg-[#FAF8F5] border border-[#D8CFC2] text-[#161413]",
  },
];

export function CoreStackSection({ locale, copy }: CoreStackSectionProps) {
  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-[#161413] py-16 text-[#FAF8F5] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(168,36,20,0.16)_0%,transparent_55%)]"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 sm:px-8">
        <AnimatedContent distance={22} duration={0.6} threshold={0.12}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#F27A5E]">
                {copy.tag}
              </span>
              <h2 className="flex items-baseline gap-2.5 font-sans text-[2.25rem] sm:text-[2.5rem] font-bold tracking-[-0.03em] text-[#FAF8F5]">
                <span>{copy.titleSans}</span>
                <span className="font-serif text-[1.18em] font-normal italic text-[#F27A5E]">
                  {copy.titleSerif}
                </span>
              </h2>
            </div>

            <p className="font-mono text-[11px] tracking-[0.05em] text-[#A8A29E]">
              {copy.indexStrip}
            </p>
          </div>
        </AnimatedContent>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {profileData.capabilities.map((cap, idx) => {
            const theme = SURFACE_STYLES[idx] ?? SURFACE_STYLES[0];
            const meta = copy.categoryMeta[idx];
            const desc = pickLocalized(
              locale,
              cap.description_en,
              cap.description_id
            );

            return (
              <AnimatedContent
                key={cap.number}
                distance={26}
                duration={0.65}
                delay={idx * 0.08}
                threshold={0.1}
                className={theme.span}
              >
                <article
                  className={cn(
                    "flex h-full flex-col justify-between gap-5 rounded-[20px] p-7 sm:p-8 transition-transform duration-200 hover:-translate-y-0.5",
                    theme.card
                  )}
                >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "font-mono text-[11px] font-medium tracking-[0.06em]",
                        theme.tag
                      )}
                    >
                      {meta.tag}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-4xl italic leading-none select-none",
                        theme.num
                      )}
                      aria-hidden="true"
                    >
                      {meta.number}
                    </span>
                  </div>

                  <h3 className="flex flex-wrap items-baseline gap-2 font-sans text-[1.65rem] sm:text-[1.8rem] font-bold tracking-[-0.025em]">
                    <span>{meta.titleSans}</span>
                    <span
                      className={cn(
                        "font-serif text-[1.16em] font-normal italic",
                        theme.serif
                      )}
                    >
                      {meta.titleSerif}
                    </span>
                  </h3>

                  <p className={cn("text-sm leading-[1.62]", theme.desc)}>{desc}</p>
                </div>

                {idx === 0 ? (
                  <FrontendLogoLoop />
                ) : idx === 3 ? (
                  <ToolsKeycapDeck copy={copy.keycapDeck} />
                ) : (
                  <ul className="flex flex-wrap gap-2 pt-1" role="list">
                    {cap.tags.map((tech) => (
                      <li
                        key={tech}
                        className={cn(
                          "rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium",
                          theme.chip
                        )}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
              </AnimatedContent>
            );
          })}
        </div>

        <AnimatedContent distance={26} duration={0.65} delay={0.12} threshold={0.1}>
          <CoreStackPatchbay copy={copy.patchbay} />
        </AnimatedContent>
      </div>
    </section>
  );
}

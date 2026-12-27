"use client";

import Link from "next/link";
import Image from "next/image";
import ScrollStack, { ScrollStackItem } from "@/components/reactbits/ScrollStack";
import { pickLocalized, type Locale } from "@/types/i18n";
import type { ProjectRow } from "@/types/database";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface SelectedWorksStackProps {
  locale: Locale;
  copy: Dictionary["works"];
  projects: ProjectRow[];
}

const PREVIEW_GRADIENTS = [
  "bg-gradient-to-br from-[#DF4A23] via-[#A82414] to-[#681107]",
  "bg-gradient-to-br from-[#292524] to-[#161413]",
  "bg-gradient-to-br from-[#4A1A12] to-[#1D1210]",
];

export function SelectedWorksStack({
  locale,
  copy,
  projects,
}: SelectedWorksStackProps) {
  const prefix = locale === "id" ? "/id" : "";

  return (
    <ScrollStack
      useWindowScroll={true}
      smoothScroll={false}
      stackPosition="11%"
      itemDistance={68}
      itemStackDistance={22}
      itemScale={0.035}
      baseScale={0.89}
      dimAmount={0.12}
      holdDistance={96}
      innerClassName="px-0"
    >
      {projects.map((project, idx) => {
        const title = pickLocalized(locale, project.title_en, project.title_id);
        const summary = pickLocalized(
          locale,
          project.summary_en,
          project.summary_id
        );
        const coverAlt =
          pickLocalized(locale, project.cover_alt_en, project.cover_alt_id) ||
          title;
        const cardSurface =
          idx === 1
            ? "bg-[var(--bg-canvas)] border-[var(--border-hairline)]"
            : "bg-[var(--bg-surface)] border-[var(--border-hairline)]";
        const fallbackGradient =
          PREVIEW_GRADIENTS[idx % PREVIEW_GRADIENTS.length];

        return (
          <ScrollStackItem
            key={project.id}
            itemClassName={cn(
              "h-auto rounded-[24px] border p-5 sm:p-7 lg:p-8 text-[var(--ink-primary)]",
              cardSurface
            )}
          >
            <article className="group flex flex-col gap-5 sm:gap-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  [ {String(idx + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")} &middot;{" "}
                  {project.year} &middot; {project.category.toUpperCase()} ]
                </span>
                <span
                  className={cn(
                    "rounded-md px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.05em]",
                    idx === 0
                      ? "bg-[var(--accent-soft)] text-[var(--accent-crimson)]"
                      : "bg-[var(--bg-subtle)] text-[var(--ink-secondary)]"
                  )}
                >
                  {idx === 0 ? copy.featuredTag : project.category}
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-9">
                <Link
                  href={`${prefix}/projects/${project.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] lg:col-span-6"
                >
                  {project.cover_url ? (
                    <Image
                      src={project.cover_url}
                      alt={coverAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : idx === 0 ? (
                    <div
                      className={cn(
                        "flex h-full w-full flex-col justify-between p-6",
                        fallbackGradient
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="rounded-md bg-white/15 px-2.5 py-1 font-mono text-[10px] font-medium text-white">
                          {copy.featuredTag}
                        </span>
                        <span className="font-mono text-[10px] text-[#FFE4DF]/80">
                          {copy.coverSlot}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2.5 rounded-xl bg-[var(--bg-canvas)] p-4 sm:p-5 shadow-lg">
                        <span className="font-mono text-[10px] font-medium text-[var(--accent-crimson)]">
                          [ LIVE CASE STUDY ]
                        </span>
                        <p className="font-sans text-base sm:text-lg font-bold tracking-tight text-[var(--ink-primary)]">
                          {title}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.impact_metrics?.slice(0, 3).map((m, i) => (
                            <span
                              key={i}
                              className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-crimson)]"
                            >
                              {m.value}{" "}
                              {pickLocalized(locale, m.label_en, m.label_id)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={cn(
                        "flex h-full w-full flex-col justify-between p-5",
                        fallbackGradient
                      )}
                    >
                      <span className="font-mono text-[10px] tracking-wider text-white/75">
                        [ {String(idx + 1).padStart(2, "0")} / {copy.coverSlot} ]
                      </span>
                      <div className="flex flex-col gap-2 rounded-lg border border-white/15 bg-white/10 p-4">
                        <div className="h-2 w-32 rounded-full bg-white/50" />
                        <div className="h-1.5 w-48 rounded-full bg-white/25" />
                        <div className="h-1.5 w-40 rounded-full bg-white/20" />
                      </div>
                    </div>
                  )}
                </Link>

                <div className="flex flex-col gap-4 lg:col-span-6">
                  <Link href={`${prefix}/projects/${project.slug}`}>
                    <h3 className="font-sans text-2xl sm:text-[1.85rem] font-bold leading-[1.18] tracking-[-0.025em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-crimson)]">
                      {title}
                    </h3>
                  </Link>

                  <p className="text-[15px] leading-[1.65] text-[var(--ink-secondary)]">
                    {summary}
                  </p>

                  {project.impact_metrics && project.impact_metrics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.impact_metrics.slice(0, 2).map((metric, mIdx) => (
                        <span
                          key={mIdx}
                          className="rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--accent-crimson)]"
                        >
                          {metric.value} &middot;{" "}
                          {pickLocalized(
                            locale,
                            metric.label_en,
                            metric.label_id
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tech_stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`${prefix}/projects/${project.slug}`}
                    className="mt-1 w-fit text-sm font-semibold text-[var(--accent-crimson)] hover:underline"
                  >
                    {copy.readCaseStudy}
                  </Link>
                </div>
              </div>
            </article>
          </ScrollStackItem>
        );
      })}
    </ScrollStack>
  );
}

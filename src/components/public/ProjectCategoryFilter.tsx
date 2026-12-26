"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { ProjectCategory, ProjectRow } from "@/types/database";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface ProjectCategoryFilterProps {
  locale: Locale;
  projects: ProjectRow[];
  copy: Dictionary["archive"];
  worksCopy: Dictionary["works"];
}

const FILTER_ORDER: ("all" | ProjectCategory)[] = [
  "all",
  "fullstack",
  "backend",
  "frontend",
  "mobile",
  "opensource",
];

const FALLBACK_COVERS: Record<ProjectCategory, string> = {
  fullstack: "from-[#b83018] to-[#681107]",
  backend: "from-[#292524] to-[#161413]",
  frontend: "from-[#4a1a12] to-[#1d1210]",
  mobile: "from-[#3b2f2a] to-[#1a1614]",
  opensource: "from-[#2f2b28] to-[#161413]",
};

export function ProjectCategoryFilter({
  locale,
  projects,
  copy,
  worksCopy,
}: ProjectCategoryFilterProps) {
  const [selected, setSelected] = useState<"all" | ProjectCategory>("all");

  const filtered =
    selected === "all"
      ? projects
      : projects.filter((p) => p.category === selected);

  const prefix = locale === "id" ? "/id" : "";

  return (
    <div className="flex flex-col gap-10">
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="tablist"
        aria-label="Project categories"
      >
        {FILTER_ORDER.map((key) => {
          const isActive = selected === key;
          const count =
            key === "all"
              ? projects.length
              : projects.filter((p) => p.category === key).length;
          if (key !== "all" && count === 0) return null;

          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(key)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer",
                isActive
                  ? "bg-[var(--ink-primary)] text-white"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
              )}
            >
              <span>{copy.filters[key]}</span>
              <span
                className={cn(
                  "font-mono text-[11px]",
                  isActive ? "text-[#D6D3D1]" : "text-[var(--ink-muted)]"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center text-sm text-[var(--ink-secondary)]">
          {copy.emptyCategory}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const title = pickLocalized(locale, project.title_en, project.title_id);
            const summary = pickLocalized(locale, project.summary_en, project.summary_id);
            const alt = pickLocalized(locale, project.cover_alt_en, project.cover_alt_id) || title;
            const firstMetric = project.impact_metrics?.[0];

            return (
              <article
                key={project.id}
                className="group flex flex-col gap-4 rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Link
                  href={`${prefix}/projects/${project.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-xl"
                >
                  {project.cover_url ? (
                    <Image
                      src={project.cover_url}
                      alt={alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div
                      className={cn(
                        "flex h-full w-full flex-col justify-between bg-gradient-to-br p-5",
                        FALLBACK_COVERS[project.category]
                      )}
                    >
                      <span className="font-mono text-[10px] tracking-wider text-white/80">
                        [ {String(idx + 1).padStart(2, "0")} / {worksCopy.coverSlot} ]
                      </span>
                      <div className="flex flex-col gap-2 rounded-lg border border-white/15 bg-white/10 p-3.5">
                        <div className="h-2 w-28 rounded-full bg-white/55" />
                        <div className="h-1.5 w-44 rounded-full bg-white/25" />
                      </div>
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col gap-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                    {project.year} &middot; {project.category}
                  </p>
                  <Link href={`${prefix}/projects/${project.slug}`}>
                    <h2 className="font-sans text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-crimson)]">
                      {title}
                    </h2>
                  </Link>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {summary}
                  </p>

                  {firstMetric && (
                    <div className="w-fit rounded-lg bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-crimson)]">
                      {firstMetric.value} &middot;{" "}
                      {pickLocalized(locale, firstMetric.label_en, firstMetric.label_id)}
                    </div>
                  )}

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech_stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      <Link
                        href={`${prefix}/projects/${project.slug}`}
                        className="font-medium text-[var(--accent-crimson)] hover:underline"
                      >
                        {worksCopy.readCaseStudy}
                      </Link>
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                        >
                          {copy.live}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      {project.repo_url && (
                        <a
                          href={project.repo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                        >
                          {copy.repo}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

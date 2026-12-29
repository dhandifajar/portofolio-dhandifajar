"use client";

import { useState } from "react";
import Link from "next/link";
import FlowingMenu, { type FlowingMenuItem } from "@/components/reactbits/FlowingMenu";
import { pickLocalized, type Locale } from "@/types/i18n";
import type { ProjectRow } from "@/types/database";
import type { Dictionary } from "@/data/i18n";

interface SelectedWorksFlowingMenuProps {
  locale: Locale;
  copy: Dictionary["works"];
  projects: ProjectRow[];
}

const FALLBACK_COVERS = [
  "/images/work-cms-preview.jpg",
  "/images/work-api-preview.jpg",
  "/images/scroll-mask-editorial.jpg",
];

export function SelectedWorksFlowingMenu({
  locale,
  copy,
  projects,
}: SelectedWorksFlowingMenuProps) {
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const prefix = locale === "id" ? "/id" : "";

  const items: FlowingMenuItem[] = projects.map((project, idx) => {
    const title = pickLocalized(locale, project.title_en, project.title_id);
    const techSummary = project.tech_stack.slice(0, 3).join(" · ");

    return {
      text: title,
      link: `${prefix}/projects/${project.slug}`,
      image: project.cover_url || FALLBACK_COVERS[idx % FALLBACK_COVERS.length],
      meta: `${project.year} · ${project.category.toUpperCase()}`,
      marquee: techSummary ? `${title}  ·  ${techSummary}` : title,
    };
  });

  const activeProject =
    projects[hoveredIdx >= 0 && hoveredIdx < projects.length ? hoveredIdx : 0];
  const activeSummary = activeProject
    ? pickLocalized(locale, activeProject.summary_en, activeProject.summary_id)
    : "";

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#D8CFC2] bg-[#FAF8F5] shadow-[0_18px_40px_-24px_rgba(22,20,19,0.16)]">
      {/* Subtle Editorial Table Header */}
      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-4 border-b border-[#E6E0D8] bg-[#F3EFEA]/70 px-5 py-2.5 font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--ink-muted)] sm:px-9"
      >
        <div className="flex items-center gap-6">
          <span>{locale === "id" ? "NO." : "INDEX"}</span>
          <span>{locale === "id" ? "PROYEK" : "PROJECT"}</span>
        </div>
        <span className="hidden sm:inline">
          {locale === "id" ? "TAHUN · KATEGORI" : "YEAR · CATEGORY"}
        </span>
      </div>

      {/* Editorial FlowingMenu Showcase */}
      <div
        className="min-h-[240px] w-full"
        style={{ height: `${Math.max(2, projects.length) * 116}px` }}
      >
        <FlowingMenu
          items={items}
          align="left"
          showIndex={true}
          showArrow={true}
          dividers={true}
          dimInactive={true}
          imageShape="rounded"
          carryContent={true}
          bandInset={6}
          bandRadius={14}
          direction="alternate"
          speed={55}
          duration={0.55}
          stretch={0.55}
          magnet={0.22}
          followCursor={0.35}
          bgColor="#FAF8F5"
          textColor="#161413"
          marqueeBgColor="#161413"
          marqueeTextColor="#FAF8F5"
          borderColor="rgba(22, 20, 19, 0.12)"
          intro={true}
          ariaLabel={`${copy.titleSans} ${copy.titleSerif}`}
          onActiveChange={setHoveredIdx}
        />
      </div>

      {/* Live 1-Line Editorial Preview Footer for HR Scannability */}
      {activeProject && (
        <div className="flex flex-col justify-between gap-3 border-t border-[#E6E0D8] bg-[#F3EFEA]/70 px-5 py-3.5 sm:flex-row sm:items-center sm:px-9">
          <div className="flex min-w-0 flex-col gap-1.5">
            <p className="line-clamp-1 text-[13px] leading-snug text-[var(--ink-secondary)]">
              {activeSummary}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {activeProject.impact_metrics && activeProject.impact_metrics.length > 0
                ? activeProject.impact_metrics.slice(0, 2).map((metric, mIdx) => (
                    <span
                      key={mIdx}
                      className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-crimson)]"
                    >
                      {metric.value} &middot;{" "}
                      {pickLocalized(locale, metric.label_en, metric.label_id)}
                    </span>
                  ))
                : activeProject.tech_stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E6E0D8] bg-[#FAF8F5] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
            </div>
          </div>

          <Link
            href={`${prefix}/projects/${activeProject.slug}`}
            className="shrink-0 text-sm font-semibold text-[var(--accent-crimson)] transition-opacity hover:opacity-80"
          >
            {copy.readCaseStudy}
          </Link>
        </div>
      )}
    </div>
  );
}

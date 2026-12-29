"use client";

import { useMemo, useState } from "react";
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

function shortenMarqueeLabel(title: string): string {
  const words = title
    .replace(/\([^)]*\)/g, "")
    .replace(/[&—–:|/]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0);
  if (words.length <= 2) return words.join(" ").slice(0, 18);
  const first = words[0];
  const last = words[words.length - 1];
  const compact = `${first} ${last}`;
  return compact.length <= 18 ? compact : words.slice(0, 2).join(" ").slice(0, 18);
}

export function SelectedWorksFlowingMenu({
  locale,
  copy,
  projects,
}: SelectedWorksFlowingMenuProps) {
  const [hoveredIdx, setHoveredIdx] = useState(-1);
  const prefix = locale === "id" ? "/id" : "";

  // Memoize items so hover index updates never re-trigger FlowingMenu ResizeObserver
  const items = useMemo<FlowingMenuItem[]>(
    () =>
      projects.map((project, idx) => {
        const title = pickLocalized(locale, project.title_en, project.title_id);
        return {
          text: title,
          link: `${prefix}/projects/${project.slug}`,
          image: project.cover_url || FALLBACK_COVERS[idx % FALLBACK_COVERS.length],
          meta: `${project.year} · ${project.category.toUpperCase()}`,
          marquee: shortenMarqueeLabel(title),
        };
      }),
    [projects, locale, prefix]
  );

  const activeProject =
    projects[hoveredIdx >= 0 && hoveredIdx < projects.length ? hoveredIdx : 0];
  const activeSummary = activeProject
    ? pickLocalized(locale, activeProject.summary_en, activeProject.summary_id)
    : "";

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#292524] bg-[#161413] text-[#FAF8F5] shadow-[0_24px_56px_-26px_rgba(22,20,19,0.52)]">
      {/* Subtle Dark Editorial Table Header */}
      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#1C1917] px-5 py-2.5 font-mono text-[10px] font-medium tracking-[0.08em] text-[#A8A29E] sm:px-9"
      >
        <div className="flex items-center gap-6">
          <span>{locale === "id" ? "NO." : "INDEX"}</span>
          <span>{locale === "id" ? "PROYEK" : "PROJECT"}</span>
        </div>
        <span className="hidden sm:inline">
          {locale === "id" ? "TAHUN · KATEGORI" : "YEAR · CATEGORY"}
        </span>
      </div>

      {/* Editorial FlowingMenu Showcase (Warm Cream Liquid Hover Band) */}
      <div
        className="min-h-[264px] w-full"
        style={{ height: `${Math.max(2, projects.length) * 132}px` }}
      >
        <FlowingMenu
          items={items}
          align="left"
          showIndex={true}
          showArrow={true}
          dividers={true}
          dimInactive={true}
          imageShape="rounded"
          carryContent={false}
          bandInset={0}
          bandRadius={0}
          direction="alternate"
          speed={45}
          duration={0.45}
          stretch={0.3}
          magnet={0.15}
          followCursor={0.4}
          bgColor="#161413"
          textColor="#FAF8F5"
          marqueeBgColor="#F5EFE6"
          marqueeTextColor="#161413"
          borderColor="rgba(255, 255, 255, 0.12)"
          intro={true}
          ariaLabel={`${copy.titleSans} ${copy.titleSerif}`}
          onActiveChange={setHoveredIdx}
        />
      </div>

      {/* Live 1-Line Editorial Preview Footer for HR Scannability */}
      {activeProject && (
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 bg-[#1C1917] px-5 py-3.5 sm:flex-row sm:items-center sm:px-9">
          <div className="flex min-w-0 flex-col gap-1.5">
            <p className="line-clamp-1 text-[13px] leading-snug text-[#D6D3D1]">
              {activeSummary}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {activeProject.impact_metrics && activeProject.impact_metrics.length > 0
                ? activeProject.impact_metrics.slice(0, 2).map((metric, mIdx) => (
                    <span
                      key={mIdx}
                      className="rounded-md border border-[#F5CC65]/25 bg-[#F5CC65]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#F5CC65]"
                    >
                      {metric.value} &middot;{" "}
                      {pickLocalized(locale, metric.label_en, metric.label_id)}
                    </span>
                  ))
                : activeProject.tech_stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/12 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-[#D6D3D1]"
                    >
                      {tech}
                    </span>
                  ))}
            </div>
          </div>

          <Link
            href={`${prefix}/projects/${activeProject.slug}`}
            className="shrink-0 text-sm font-semibold text-[#F5CC65] transition-colors hover:text-[#F27A5E]"
          >
            {copy.readCaseStudy}
          </Link>
        </div>
      )}
    </div>
  );
}

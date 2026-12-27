"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/types/i18n";
import type { ContributionDay, GithubActivityData } from "@/lib/queries/github";
import { cn } from "@/lib/utils";

interface GithubActivitySkylineProps {
  locale: Locale;
  data: GithubActivityData;
  githubUrl: string | null;
  labels: {
    last12Months: string;
    contributionsLabel: string;
    contributionSingular: string;
    contributionPlural: string;
    inLast12: string;
    inYear: string;
    emptyNotice: string;
  };
}

interface BarCell {
  day: ContributionDay;
  weekIndex: number;
  dayOfWeek: number;
  topX: number;
  topY: number;
  height: number;
}

const LEVEL_COLORS: Record<
  0 | 1 | 2 | 3 | 4,
  { top: string; left: string; right: string; stroke: string }
> = {
  0: {
    top: "#1F1C1A",
    left: "#191715",
    right: "#141210",
    stroke: "#2E2926",
  },
  1: {
    top: "#8F2214",
    left: "#6B180E",
    right: "#521109",
    stroke: "#A82B1A",
  },
  2: {
    top: "#C9331B",
    left: "#9E2513",
    right: "#7A1B0D",
    stroke: "#DE4626",
  },
  3: {
    top: "#EE5A2F",
    left: "#C73E19",
    right: "#9F2D10",
    stroke: "#F77A52",
  },
  4: {
    top: "#FFF1EE",
    left: "#F27A5E",
    right: "#D9411E",
    stroke: "#FFFFFF",
  },
};

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function GithubActivitySkyline({
  locale,
  data,
  githubUrl,
  labels,
}: GithubActivitySkylineProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<string>("last");
  const [hovered, setHovered] = useState<BarCell | null>(null);

  const monthNames = locale === "id" ? MONTHS_ID : MONTHS_EN;

  const { filteredDays, totalCount, periodCaption } = useMemo(() => {
    if (selectedPeriod === "last") {
      const slice = data.contributions.slice(-364);
      const sum = slice.reduce((acc, d) => acc + d.count, 0);
      return {
        filteredDays: slice,
        totalCount: sum,
        periodCaption: labels.inLast12,
      };
    }

    const yearDays = data.contributions.filter((d) =>
      d.date.startsWith(`${selectedPeriod}-`)
    );
    const sum = yearDays.reduce((acc, d) => acc + d.count, 0);
    return {
      filteredDays: yearDays,
      totalCount: data.totals[selectedPeriod] ?? sum,
      periodCaption: `${labels.inYear} ${selectedPeriod}`,
    };
  }, [data, selectedPeriod, labels.inLast12, labels.inYear]);

  const { bars, monthMarkers, viewBox } = useMemo(() => {
    if (filteredDays.length === 0) {
      return { bars: [], monthMarkers: [], viewBox: "0 0 960 360" };
    }

    const firstDate = new Date(`${filteredDays[0].date}T00:00:00Z`);
    const leadingOffset = firstDate.getUTCDay();

    const maxDayCount = filteredDays.reduce(
      (max, d) => (d.count > max ? d.count : max),
      1
    );

    const tileW = 13;
    const tileH = 6.5;
    const gap = 1.6;
    const stepX = tileW + gap;
    const stepY = tileH + gap * 0.5;

    const project = (col: number, row: number) => {
      const x = (col - row) * stepX * 0.5;
      const y = (col + row) * stepY * 0.5;
      return { x, y };
    };

    const computed: BarCell[] = [];
    const seenMonths = new Set<string>();
    const months: Array<{ label: string; x: number; y: number }> = [];

    const totalCols = Math.ceil((filteredDays.length + leadingOffset) / 7);
    const minX = -6 * stepX * 0.5 - tileW;
    const maxX = totalCols * stepX * 0.5 + tileW;
    const maxY = (totalCols + 6) * stepY * 0.5 + 32;
    const maxHeight = 92;
    const originY = maxHeight + 24;

    const rawCells: Array<{ day: ContributionDay; col: number; row: number }> =
      [];
    filteredDays.forEach((day, idx) => {
      const slot = idx + leadingOffset;
      const col = Math.floor(slot / 7);
      const row = slot % 7;
      rawCells.push({ day, col, row });

      const monthKey = day.date.slice(0, 7);
      if (row === 6 && !seenMonths.has(monthKey)) {
        seenMonths.add(monthKey);
        const mIdx = Number(day.date.slice(5, 7)) - 1;
        const p = project(col, 7.6);
        months.push({
          label: monthNames[mIdx] ?? "",
          x: p.x - minX,
          y: p.y + originY + 14,
        });
      }
    });

    rawCells.sort((a, b) => a.col + a.row - (b.col + b.row));

    for (const cell of rawCells) {
      const p = project(cell.col, cell.row);
      const barH =
        cell.day.count <= 0
          ? 2
          : Math.max(
              10,
              Math.min(
                maxHeight,
                (Math.sqrt(cell.day.count) / Math.sqrt(maxDayCount)) * maxHeight
              )
            );
      computed.push({
        day: cell.day,
        weekIndex: cell.col,
        dayOfWeek: cell.row,
        topX: p.x - minX,
        topY: p.y + originY,
        height: barH,
      });
    }

    const width = Math.ceil(maxX - minX + 40);
    const height = Math.ceil(maxY + originY + 26);

    return {
      bars: computed,
      monthMarkers: months,
      viewBox: `0 0 ${width} ${height}`,
    };
  }, [filteredDays, monthNames]);

  const formatDate = (iso: string) => {
    const dt = new Date(`${iso}T00:00:00Z`);
    return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(dt);
  };

  const activeYears = data.availableYears.slice(0, 3);
  const hw = 6.5;
  const hh = 3.25;

  return (
    <div className="relative flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#1F1C1A] p-1"
          role="tablist"
          aria-label="Contribution timeframe"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedPeriod === "last"}
            onClick={() => setSelectedPeriod("last")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer",
              selectedPeriod === "last"
                ? "bg-[#FAF8F5] text-[#161413]"
                : "text-[#A8A29E] hover:text-[#FAF8F5]"
            )}
          >
            {labels.last12Months}
          </button>
          {activeYears.map((yr) => {
            const key = String(yr);
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selectedPeriod === key}
                onClick={() => setSelectedPeriod(key)}
                className={cn(
                  "rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer",
                  selectedPeriod === key
                    ? "bg-[#FAF8F5] text-[#161413]"
                    : "text-[#A8A29E] hover:text-[#FAF8F5]"
                )}
              >
                {yr}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#A8A29E]">
          <span>Less</span>
          <div className="flex items-center gap-1">
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                className="inline-block h-2.5 w-2.5 rounded-[2px] border border-white/10"
                style={{ backgroundColor: LEVEL_COLORS[lvl].top }}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>

      <div className="relative overflow-x-auto rounded-2xl border border-white/[0.06] bg-[#110F0E] px-2 py-4 sm:px-4">
        <svg
          viewBox={viewBox}
          className="h-auto w-full min-w-[640px] select-none"
          role="img"
          aria-label={`GitHub contribution skyline for ${data.usernames.join(", ")}`}
        >
          {bars.map((bar) => {
            const palette = LEVEL_COLORS[bar.day.level];
            const isActive = hovered?.day.date === bar.day.date;
            const yTop = bar.topY - bar.height;

            const topPoints = `${bar.topX},${yTop - hh} ${bar.topX + hw},${yTop} ${bar.topX},${yTop + hh} ${bar.topX - hw},${yTop}`;
            const leftPoints = `${bar.topX - hw},${yTop} ${bar.topX},${yTop + hh} ${bar.topX},${bar.topY + hh} ${bar.topX - hw},${bar.topY}`;
            const rightPoints = `${bar.topX},${yTop + hh} ${bar.topX + hw},${yTop} ${bar.topX + hw},${bar.topY} ${bar.topX},${bar.topY + hh}`;

            return (
              <g
                key={bar.day.date}
                onMouseEnter={() => setHovered(bar)}
                onMouseLeave={() => setHovered((prev) => (prev?.day.date === bar.day.date ? null : prev))}
                className="cursor-pointer transition-opacity duration-150"
                style={{ opacity: hovered && !isActive ? 0.65 : 1 }}
              >
                <polygon
                  points={leftPoints}
                  fill={isActive ? "#F27A5E" : palette.left}
                  stroke={isActive ? "#FFFFFF" : palette.stroke}
                  strokeWidth={isActive ? 0.7 : 0.35}
                />
                <polygon
                  points={rightPoints}
                  fill={isActive ? "#D9411E" : palette.right}
                  stroke={isActive ? "#FFFFFF" : palette.stroke}
                  strokeWidth={isActive ? 0.7 : 0.35}
                />
                <polygon
                  points={topPoints}
                  fill={isActive ? "#FFFFFF" : palette.top}
                  stroke={isActive ? "#FFFFFF" : palette.stroke}
                  strokeWidth={isActive ? 0.8 : 0.4}
                />
              </g>
            );
          })}

          {monthMarkers.map((m, idx) => (
            <text
              key={`${m.label}-${idx}`}
              x={m.x}
              y={m.y}
              fill="#78716C"
              fontSize="9.5"
              fontFamily="var(--font-mono), monospace"
            >
              {m.label}
            </text>
          ))}

          {hovered && (
            <g className="pointer-events-none">
              <line
                x1={hovered.topX}
                y1={hovered.topY - hovered.height - hh - 2}
                x2={hovered.topX}
                y2={hovered.topY - hovered.height - 30}
                stroke="#FAF8F5"
                strokeWidth="1"
              />
              <circle
                cx={hovered.topX}
                cy={hovered.topY - hovered.height - hh}
                r="2.2"
                fill="#FFFFFF"
              />
            </g>
          )}
        </svg>

        {hovered && (
          <div className="pointer-events-none absolute top-4 right-4 z-10 rounded-lg border border-white/15 bg-[#FAF8F5] px-3 py-1.5 text-xs shadow-lg">
            <span className="font-medium text-[#161413]">
              {formatDate(hovered.day.date)}
            </span>
            <span className="mx-1.5 text-[#A8A29E]">&middot;</span>
            <span className="font-mono font-bold text-[#A82414]">
              {hovered.day.count}{" "}
              {hovered.day.count === 1
                ? labels.contributionSingular
                : labels.contributionPlural}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#A8A29E]">
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#FAF8F5] transition-colors hover:border-[#F27A5E] hover:text-[#F27A5E]"
            >
              <span>@{data.primaryUsername}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : (
            <span className="font-mono text-[11px]">@{data.primaryUsername}</span>
          )}
          {data.usernames.length > 1 && (
            <span className="font-mono text-[11px] text-[#78716C]">
              Merged: {data.usernames.map((u) => `@${u}`).join(" + ")}
            </span>
          )}
          {data.isFallback && (
            <span className="font-mono text-[11px] text-[#F27A5E]">
              {labels.emptyNotice}
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-3 self-end">
          <span className="font-mono text-[3.25rem] sm:text-[4.25rem] font-bold leading-none tracking-[-0.04em] text-[#FAF8F5]">
            {totalCount.toLocaleString()}
          </span>
          <span className="max-w-[140px] font-mono text-[11px] leading-snug text-[#A8A29E]">
            {labels.contributionsLabel} {periodCaption}
          </span>
        </div>
      </div>
    </div>
  );
}

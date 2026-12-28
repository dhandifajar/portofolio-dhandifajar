"use client";

import { type MouseEvent, useMemo, useState } from "react";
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
  cx: number;
  cy: number;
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

const MONTHS_EN = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

// Shallow panoramic bottom-left -> top-right axonometric grid (~2.65:1 aspect)
const COL_X = 14.5;
const COL_Y = -3.4;
const ROW_X = 8.0;
const ROW_Y = 4.6;
const TILE_FILL = 0.84;

const UX = COL_X * TILE_FILL;
const UY = COL_Y * TILE_FILL;
const VX = ROW_X * TILE_FILL;
const VY = ROW_Y * TILE_FILL;

const P0X = -UX / 2 - VX / 2;
const P0Y = -UY / 2 - VY / 2;
const P1X = UX / 2 - VX / 2;
const P1Y = UY / 2 - VY / 2;
const P2X = UX / 2 + VX / 2;
const P2Y = UY / 2 + VY / 2;
const P3X = -UX / 2 + VX / 2;
const P3Y = -UY / 2 + VY / 2;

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
      return { bars: [], monthMarkers: [], viewBox: "0 0 880 310" };
    }

    const firstDate = new Date(`${filteredDays[0].date}T00:00:00Z`);
    const leadingOffset = firstDate.getUTCDay();

    const maxDayCount = filteredDays.reduce(
      (max, d) => (d.count > max ? d.count : max),
      1
    );
    const scaleMax = Math.max(maxDayCount, 6);
    const maxHeight = 66;

    const project = (col: number, row: number) => ({
      x: col * COL_X + row * ROW_X,
      y: col * COL_Y + row * ROW_Y,
    });

    const rawCells: Array<{ day: ContributionDay; col: number; row: number }> =
      [];
    const seenMonths = new Set<string>();
    const rawMonths: Array<{ label: string; x: number; y: number }> = [];

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    filteredDays.forEach((day, idx) => {
      const slot = idx + leadingOffset;
      const col = Math.floor(slot / 7);
      const row = slot % 7;
      rawCells.push({ day, col, row });

      const p = project(col, row);
      if (p.x - 16 < minX) minX = p.x - 16;
      if (p.x + 16 > maxX) maxX = p.x + 16;
      if (p.y - maxHeight - 28 < minY) minY = p.y - maxHeight - 28;
      if (p.y + 18 > maxY) maxY = p.y + 18;

      const monthKey = day.date.slice(0, 7);
      if (row === 6 && !seenMonths.has(monthKey)) {
        seenMonths.add(monthKey);
        const mIdx = Number(day.date.slice(5, 7)) - 1;
        const mp = project(col, 7.65);
        rawMonths.push({ label: monthNames[mIdx] ?? "", x: mp.x, y: mp.y });
        if (mp.y + 20 > maxY) maxY = mp.y + 20;
      }
    });

    // Exact back-to-front painter's order (smallest screen y drawn first)
    rawCells.sort((a, b) => a.row * ROW_Y + a.col * COL_Y - (b.row * ROW_Y + b.col * COL_Y));

    const padX = 22;
    const padY = 12;
    const offsetX = -minX + padX;
    const offsetY = -minY + padY;

    const computed: BarCell[] = rawCells.map((cell) => {
      const p = project(cell.col, cell.row);
      const barH =
        cell.day.count <= 0
          ? 2
          : Math.max(
              10,
              Math.min(
                maxHeight,
                (Math.sqrt(cell.day.count) / Math.sqrt(scaleMax)) * maxHeight
              )
            );
      return {
        day: cell.day,
        cx: p.x + offsetX,
        cy: p.y + offsetY,
        height: barH,
      };
    });

    const months = rawMonths.map((m) => ({
      label: m.label,
      x: m.x + offsetX,
      y: m.y + offsetY,
    }));

    const width = Math.ceil(maxX - minX + padX * 2);
    const height = Math.ceil(maxY - minY + padY * 2);

    return {
      bars: computed,
      monthMarkers: months,
      viewBox: `0 0 ${width} ${height}`,
    };
  }, [filteredDays, monthNames]);

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }),
    [locale]
  );

  const formatDate = (iso: string) => {
    const dt = new Date(`${iso}T00:00:00Z`);
    return dateFormatter.format(dt);
  };

  const handleSvgMouseOver = (event: MouseEvent<SVGSVGElement>) => {
    const target = (event.target as Element | null)?.closest("[data-bar-idx]");
    if (!target) return;
    const idxAttr = target.getAttribute("data-bar-idx");
    if (idxAttr === null) return;
    const bar = bars[Number(idxAttr)];
    if (bar && bar.day.date !== hovered?.day.date) {
      setHovered(bar);
    }
  };

  const handleSvgMouseLeave = () => {
    if (hovered) setHovered(null);
  };

  const activeYears = data.availableYears.slice(0, 3);

  return (
    <div className="relative flex flex-col gap-4">
      {/* Compact single-row controls & legend */}
      <div className="flex flex-wrap items-center justify-between gap-3">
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
              "cursor-pointer rounded-lg px-3 py-1 font-mono text-[11px] font-medium transition-colors",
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
                  "cursor-pointer rounded-lg px-3 py-1 font-mono text-[11px] font-medium transition-colors",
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

        <div className="flex flex-wrap items-center gap-4">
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
            <span className="font-mono text-[11px] text-[#A8A29E]">
              @{data.primaryUsername}
            </span>
          )}

          <div className="flex items-center gap-2 font-mono text-[11px] text-[#A8A29E]">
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
      </div>

      {/* Compact panoramic landscape skyline stage (fits 100% zoom cleanly) */}
      <div className="relative overflow-x-auto rounded-2xl border border-white/[0.07] bg-[#110F0E] px-3 py-3 sm:px-5 sm:py-4">
        <svg
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          onMouseOver={handleSvgMouseOver}
          onMouseLeave={handleSvgMouseLeave}
          className="mx-auto block h-auto max-h-[300px] w-full min-w-[620px] select-none sm:max-h-[330px]"
          role="img"
          aria-label={`GitHub contribution skyline for ${data.usernames.join(", ")}`}
        >
          {bars.map((bar, idx) => {
            const palette = LEVEL_COLORS[bar.day.level];
            const isActive = hovered?.day.date === bar.day.date;
            const yTop = bar.cy - bar.height;

            const topPoints = `${bar.cx + P0X},${yTop + P0Y} ${bar.cx + P1X},${yTop + P1Y} ${bar.cx + P2X},${yTop + P2Y} ${bar.cx + P3X},${yTop + P3Y}`;
            const leftPoints = `${bar.cx + P0X},${yTop + P0Y} ${bar.cx + P3X},${yTop + P3Y} ${bar.cx + P3X},${bar.cy + P3Y} ${bar.cx + P0X},${bar.cy + P0Y}`;
            const rightPoints = `${bar.cx + P3X},${yTop + P3Y} ${bar.cx + P2X},${yTop + P2Y} ${bar.cx + P2X},${bar.cy + P2Y} ${bar.cx + P3X},${bar.cy + P3Y}`;

            return (
              <g
                key={bar.day.date}
                data-bar-idx={idx}
                className="cursor-pointer transition-opacity duration-150"
                style={{ opacity: hovered && !isActive ? 0.6 : 1 }}
              >
                <polygon
                  points={leftPoints}
                  fill={isActive ? "#F27A5E" : palette.left}
                  stroke={isActive ? "#FFFFFF" : palette.stroke}
                  strokeWidth={isActive ? 0.65 : 0.35}
                />
                <polygon
                  points={rightPoints}
                  fill={isActive ? "#D9411E" : palette.right}
                  stroke={isActive ? "#FFFFFF" : palette.stroke}
                  strokeWidth={isActive ? 0.65 : 0.35}
                />
                <polygon
                  points={topPoints}
                  fill={isActive ? "#FFFFFF" : palette.top}
                  stroke={isActive ? "#FFFFFF" : palette.stroke}
                  strokeWidth={isActive ? 0.75 : 0.4}
                />
              </g>
            );
          })}

          {monthMarkers.map((m, idx) => (
            <text
              key={`${m.label}-${idx}`}
              x={m.x}
              y={m.y}
              fill="#A8A29E"
              fontSize="10"
              textAnchor="middle"
              fontFamily="var(--font-mono), monospace"
            >
              {m.label}
            </text>
          ))}

          {hovered && (
            <g className="pointer-events-none">
              <line
                x1={hovered.cx}
                y1={hovered.cy - hovered.height - 2}
                x2={hovered.cx}
                y2={hovered.cy - hovered.height - 24}
                stroke="#FAF8F5"
                strokeWidth="1"
              />
              <circle
                cx={hovered.cx}
                cy={hovered.cy - hovered.height}
                r="2.4"
                fill="#FFFFFF"
              />
            </g>
          )}
        </svg>

        {/* Tooltip in open upper-left sky pocket so recent right-side bars stay clear */}
        {hovered && (
          <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-lg border border-white/15 bg-[#FAF8F5] px-3 py-1.5 text-xs shadow-lg sm:top-4 sm:left-4">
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

        {/* Total contribution counter nestled in open lower-right pocket on desktop */}
        <div className="mt-3 flex items-baseline justify-end gap-2.5 border-t border-white/10 pt-3 md:pointer-events-none md:absolute md:right-5 md:bottom-4 md:mt-0 md:border-t-0 md:pt-0">
          <span className="font-mono text-[2.25rem] leading-none font-bold tracking-[-0.04em] text-[#FAF8F5] sm:text-[2.85rem]">
            {totalCount.toLocaleString()}
          </span>
          <span className="max-w-[125px] font-mono text-[10.5px] leading-snug text-[#A8A29E]">
            {labels.contributionsLabel} {periodCaption}
          </span>
        </div>
      </div>

      {(data.usernames.length > 1 || data.isFallback) && (
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#78716C]">
          {data.usernames.length > 1 && (
            <span>
              Merged: {data.usernames.map((u) => `@${u}`).join(" + ")}
            </span>
          )}
          {data.isFallback && (
            <span className="text-[#F27A5E]">{labels.emptyNotice}</span>
          )}
        </div>
      )}
    </div>
  );
}

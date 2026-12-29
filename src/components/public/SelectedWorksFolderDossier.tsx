"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Folder, { type FolderEntry } from "@/components/reactbits/Folder";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/types/i18n";
import { cn } from "@/lib/utils";

interface SelectedWorksFolderDossierProps {
  locale: Locale;
  copy: Dictionary["works"]["folderDossier"];
  cvUrl: string | null;
  projectCount: number;
  previewImages: [string, string];
}

export function SelectedWorksFolderDossier({
  locale,
  copy,
  cvUrl,
  projectCount,
  previewImages,
}: SelectedWorksFolderDossierProps) {
  const [mode, setMode] = useState<"flap" | "book">("flap");
  const [pickedIdx, setPickedIdx] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const prefix = locale === "id" ? "/id" : "";
  const [cmsPreview, apiPreview] = previewImages;

  const pageHrefs = [
    `${prefix}/projects`,
    cvUrl || `${prefix || "/"}#contact`,
    `${prefix || "/"}#stack`,
  ];

  const folderPages = useMemo<FolderEntry[]>(
    () => [
      {
        title: copy.pages[0]?.tab ?? "Case Studies",
        content: (
          <div className="flex h-full flex-col justify-between bg-[#FAF8F5] p-2.5 text-[#161413]">
            <div className="relative h-[58%] w-full overflow-hidden rounded-[6px] border border-[#E6E0D8] bg-[#161413]">
              <Image
                src={cmsPreview}
                alt="Case Studies Preview"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-0.5 pt-1">
              <span className="font-mono text-[8px] font-semibold tracking-[0.06em] text-[#A82414]">
                01 · {projectCount} {locale === "id" ? "PROYEK" : "PROJECTS"}
              </span>
              <span className="truncate font-sans text-[10px] font-bold leading-tight text-[#161413]">
                {copy.pages[0]?.tab}
              </span>
              <span className="h-1 w-10 rounded-full bg-[#E6E0D8]" />
            </div>
          </div>
        ),
      },
      {
        title: copy.pages[1]?.tab ?? "Resume / CV",
        content: (
          <div className="flex h-full flex-col justify-between bg-[#FFFFFF] p-3 text-[#161413]">
            <div className="flex items-center justify-between border-b border-[#E6E0D8] pb-1.5">
              <span className="font-sans text-[9px] font-bold">
                dhandi <em className="font-serif text-[11px] text-[#A82414]">fajar</em>
              </span>
              <span className="font-mono text-[7px] font-semibold text-[#78716C]">CV</span>
            </div>
            <div className="flex flex-col gap-1.5 py-1">
              <span className="h-1.5 w-[72%] rounded-full bg-[#161413]/80" />
              <span className="h-1 w-full rounded-full bg-[#E6E0D8]" />
              <span className="h-1 w-[88%] rounded-full bg-[#E6E0D8]" />
              <span className="h-1 w-[64%] rounded-full bg-[#A82414]/35" />
              <span className="h-1 w-[92%] rounded-full bg-[#E6E0D8]" />
              <span className="h-1 w-[75%] rounded-full bg-[#E6E0D8]" />
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7.5px] font-semibold text-[#A82414]">
                02 · SWE 2026
              </span>
              <span className="size-1.5 rounded-full bg-emerald-500" />
            </div>
          </div>
        ),
      },
      {
        title: copy.pages[2]?.tab ?? "Architecture",
        content: (
          <div className="flex h-full flex-col justify-between bg-[#161413] p-2.5 text-[#FAF8F5]">
            <div className="relative h-[56%] w-full overflow-hidden rounded-[6px] border border-white/15">
              <Image
                src={apiPreview}
                alt="Architecture Preview"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-0.5 pt-1">
              <span className="font-mono text-[8px] font-semibold tracking-[0.06em] text-[#F5CC65]">
                03 · API & RLS
              </span>
              <span className="truncate font-sans text-[10px] font-bold leading-tight text-[#FAF8F5]">
                {copy.pages[2]?.tab}
              </span>
              <span className="h-1 w-12 rounded-full bg-white/20" />
            </div>
          </div>
        ),
      },
    ],
    [apiPreview, cmsPreview, copy.pages, locale, projectCount]
  );

  const activePage = copy.pages[pickedIdx] ?? copy.pages[0];
  const activeHref = pageHrefs[pickedIdx] ?? pageHrefs[0];
  const isExternalCv = pickedIdx === 1 && Boolean(cvUrl);

  return (
    <div className="overflow-visible rounded-[24px] border border-[#D8CFC2] bg-[#FAF8F5] p-6 shadow-[0_18px_40px_-24px_rgba(22,20,19,0.14)] sm:p-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Interactive React Bits Folder Stage (overflow-visible so pages never clip) */}
        <div className="relative flex min-h-[250px] flex-col items-center justify-center gap-4 overflow-visible pt-4 pb-2 lg:col-span-5">
          <Folder
            label="DHANDI · 26"
            mode={mode}
            variant="solid"
            color="#A82414"
            paperColor="#FAF8F5"
            theme="light"
            size={1.2}
            layout="spread"
            draggable={true}
            zoomOnClick={false}
            peek={true}
            intro={true}
            open={isOpen}
            onOpenChange={setIsOpen}
            onItemClick={(_, idx) => setPickedIdx(idx)}
            items={folderPages}
          />
        </div>

        {/* Right: Mode Toggle + Picked Page Readout */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--accent-crimson)]">
              {copy.tag}
            </span>

            <div className="inline-flex items-center rounded-full border border-[#D8CFC2] bg-[#F3EFEA] p-0.5 font-mono text-[10.5px]">
              {(["flap", "book"] as const).map((m) => {
                const active = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMode(m)}
                    className={cn(
                      "cursor-pointer rounded-full px-3 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-crimson)]/40",
                      active
                        ? "bg-[#161413] font-semibold text-[#FAF8F5]"
                        : "text-[var(--ink-secondary)] hover:text-[#161413]"
                    )}
                  >
                    {m === "flap" ? copy.modeFlap : copy.modeBook}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <h3 className="font-sans text-xl font-bold tracking-[-0.025em] text-[#161413] sm:text-2xl">
              {copy.title}
            </h3>
            <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
              {copy.hint}
            </p>
          </div>

          {/* Quick Page Pills */}
          <div className="flex flex-wrap gap-2">
            {copy.pages.map((page, idx) => {
              const active = idx === pickedIdx;
              return (
                <button
                  key={page.tab}
                  type="button"
                  onClick={() => {
                    setPickedIdx(idx);
                    if (!isOpen) setIsOpen(true);
                  }}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1 font-mono text-[10.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-crimson)]/40",
                    active
                      ? "border-[var(--accent-crimson)] bg-[var(--accent-soft)] text-[var(--accent-crimson)]"
                      : "border-[#E6E0D8] bg-white text-[var(--ink-secondary)] hover:border-[#A82414]/45 hover:text-[#161413]"
                  )}
                >
                  {String(idx + 1).padStart(2, "0")} · {page.tab}
                </button>
              );
            })}
          </div>

          {/* Selected Page Readout Box */}
          {activePage && (
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E6E0D8] bg-[#F3EFEA]/80 p-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-mono text-[9.5px] font-semibold tracking-[0.08em] text-[var(--ink-muted)]">
                  [ {String(pickedIdx + 1).padStart(2, "0")} · {copy.activeBadge} ]
                </span>
                <p className="font-sans text-[15px] font-bold text-[#161413]">
                  {activePage.title}
                </p>
                <p className="text-[13px] leading-snug text-[var(--ink-secondary)]">
                  {activePage.subtitle}
                </p>
              </div>

              {isExternalCv ? (
                <a
                  href={activeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center rounded-full bg-[#161413] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)]"
                >
                  {activePage.ctaLabel}
                </a>
              ) : (
                <Link
                  href={activeHref}
                  className="inline-flex shrink-0 items-center rounded-full bg-[#161413] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)]"
                >
                  {activePage.ctaLabel}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

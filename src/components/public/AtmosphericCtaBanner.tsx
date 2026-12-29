"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Gauge,
  Layers,
  Server,
} from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface AtmosphericCtaBannerProps {
  copy: Dictionary["bannerCta"];
  email: string;
  cvUrl: string | null;
  isOpenToWork: boolean;
}

const MODE_ICONS = {
  fulltime: Briefcase,
  mvp: Layers,
  backend: Server,
  perf: Gauge,
} as const;

export function AtmosphericCtaBanner({
  copy,
  email,
  cvUrl,
  isOpenToWork,
}: AtmosphericCtaBannerProps) {
  const [activeId, setActiveId] = useState(copy.modes[0]?.id ?? "fulltime");
  const [activeTimingId, setActiveTimingId] = useState<
    Dictionary["bannerCta"]["timelines"][number]["id"]
  >(copy.timelines[0]?.id ?? "asap");
  const [copied, setCopied] = useState(false);

  const activeMode =
    copy.modes.find((mode) => mode.id === activeId) ?? copy.modes[0];
  const activeTiming =
    copy.timelines.find((t) => t.id === activeTimingId) ?? copy.timelines[0];

  const firstSummaryLine =
    activeMode.mailBody
      .split("\n")
      .map((line) => line.trim())
      .find((line) => line.length > 0 && !/^hi\b|^halo\b/i.test(line)) ??
    activeMode.summary;

  const fullMailBody = `${activeMode.mailBody}\n${copy.timingPrefix} ${activeTiming.label} — ${activeTiming.note}\n`;

  const mailHref = `mailto:${email}?subject=${encodeURIComponent(
    activeMode.mailSubject
  )}&body=${encodeURIComponent(fullMailBody)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="help" className="bg-[#EAE3D8] py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 sm:px-8">
        {/* Editorial Header matching Core Stack rhythm */}
        <AnimatedContent distance={22} duration={0.6} threshold={0.12}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--accent-crimson)]">
                {copy.eyebrow}
              </span>
              <h2 className="flex flex-wrap items-baseline gap-x-2.5 font-sans text-[2.15rem] leading-[1.08] font-bold tracking-[-0.03em] text-[#161413] sm:text-[2.5rem]">
                <span>{copy.titleSans}</span>
                <span className="font-serif text-[1.18em] font-normal italic text-[var(--accent-crimson)]">
                  {copy.titleSerif}
                </span>
              </h2>
              <p className="max-w-[54ch] text-sm leading-[1.6] text-[var(--ink-secondary)] sm:text-[15px]">
                {copy.subtitle}
              </p>
            </div>

            <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#D8CFC2] bg-[#FAF8F5] px-3.5 py-1.5 font-mono text-[10.5px] font-medium tracking-[0.05em] text-[#161413] shadow-[0_1px_2px_rgba(22,20,19,0.04)]">
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 rounded-full",
                  isOpenToWork
                    ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]"
                    : "bg-amber-500"
                )}
              />
              <span>{isOpenToWork ? copy.statusOpen : copy.statusBusy}</span>
              <span className="text-[#CFC5B6]" aria-hidden="true">
                ·
              </span>
              <span className="text-[var(--ink-muted)]">{copy.locationPill}</span>
            </div>
          </div>
        </AnimatedContent>

        {/* Asymmetric 5/7 Interactive Collaboration Console */}
        <AnimatedContent distance={26} duration={0.65} delay={0.08} threshold={0.1}>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* Left Card: Deep Obsidian Tactile Hardware Console */}
            <div className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-[22px] border border-white/12 bg-[#161413] p-6 text-[#FAF8F5] shadow-[0_22px_50px_-24px_rgba(22,20,19,0.55)] sm:p-7 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(245,204,101,0.14)_0%,transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(168,36,20,0.2)_0%,transparent_70%)]"
              />

              <div className="relative z-10 flex flex-col gap-5">
                {/* OLED Telemetry Readout Strip */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0D0B0A] px-3.5 py-2.5 font-mono text-[10.5px]">
                  <span className="flex min-w-0 items-center gap-2 text-[#F5CC65]">
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-full bg-[#F5CC65] shadow-[0_0_8px_rgba(245,204,101,0.8)]"
                    />
                    <span className="truncate font-semibold tracking-[0.04em]">
                      {activeMode.pagerLine1}
                    </span>
                    <span className="text-white/25" aria-hidden="true">
                      /
                    </span>
                    <span className="truncate text-[#D6D3D1]">
                      {activeMode.pagerLine2}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-md border border-[#F5CC65]/28 bg-[#F5CC65]/10 px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.05em] text-[#F5CC65]">
                    {activeTiming.label.toUpperCase()}
                  </span>
                </div>

                {/* 2x2 Tactile Hardware Mode Pads */}
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[#A8A29E]">
                    {copy.consoleTag}
                  </span>

                  <div
                    role="tablist"
                    aria-label={copy.consoleTag}
                    className="grid grid-cols-2 gap-2.5"
                  >
                    {copy.modes.map((mode) => {
                      const isActive = mode.id === activeMode.id;
                      const Icon =
                        MODE_ICONS[mode.id as keyof typeof MODE_ICONS] ?? Briefcase;

                      return (
                        <button
                          key={mode.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-controls={`help-panel-${mode.id}`}
                          id={`help-tab-${mode.id}`}
                          onClick={() => setActiveId(mode.id)}
                          className={cn(
                            "group relative flex cursor-pointer flex-col justify-between gap-4 rounded-xl border px-3.5 py-3.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CC65]/70",
                            isActive
                              ? "translate-y-[2px] border-[#FAF8F5] bg-[#FAF8F5] text-[#161413] shadow-[0_2px_0_#0A0908]"
                              : "border-white/10 bg-[#221E1C] text-[#FAF8F5] shadow-[0_4px_0_#0A0908] hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#292421]"
                          )}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span
                              className={cn(
                                "flex h-8 w-8 items-center justify-center rounded-lg border transition-colors",
                                isActive
                                  ? "border-[#E6E0D8] bg-[#F3EFEA] text-[var(--accent-crimson)]"
                                  : "border-white/10 bg-black/25 text-[#F5CC65]"
                              )}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>

                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-2 w-2 rounded-full transition-all",
                                isActive
                                  ? "bg-[#D9411E] shadow-[0_0_8px_rgba(217,65,30,0.85)]"
                                  : "bg-white/15 group-hover:bg-white/30"
                              )}
                            />
                          </div>

                          <div className="flex flex-col gap-0.5">
                            <span
                              className={cn(
                                "font-mono text-[9.5px] font-semibold tracking-[0.08em]",
                                isActive ? "text-[var(--accent-crimson)]" : "text-[#A8A29E]"
                              )}
                            >
                              {mode.number}
                            </span>
                            <span className="text-[13px] leading-tight font-bold tracking-[-0.01em]">
                              {mode.tab}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Target Timing Segmented Switch */}
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[#A8A29E]">
                    {copy.timelineLabel}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-[#0D0B0A] p-1">
                    {copy.timelines.map((timing) => {
                      const isTimingActive = timing.id === activeTiming.id;
                      return (
                        <button
                          key={timing.id}
                          type="button"
                          aria-pressed={isTimingActive}
                          onClick={() => setActiveTimingId(timing.id)}
                          className={cn(
                            "cursor-pointer rounded-lg px-2 py-2 text-center font-mono text-[10.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CC65]/70",
                            isTimingActive
                              ? "bg-[#F5CC65] font-semibold text-[#161413] shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
                              : "text-[#A8A29E] hover:bg-white/[0.06] hover:text-[#FAF8F5]"
                          )}
                        >
                          {timing.label}
                        </button>
                      );
                    })}
                  </div>
                  <p className="px-0.5 font-mono text-[10px] text-[#A8A29E]">
                    {activeTiming.note}
                  </p>
                </div>
              </div>

              {/* Matched Stack Strip */}
              <div className="relative z-10 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[#A8A29E]">
                  {copy.stackLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeMode.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#F5CC65]/22 bg-white/[0.05] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#FAF8F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Card: Warm Cream Live Blueprint & Brief Preview */}
            <div
              id={`help-panel-${activeMode.id}`}
              role="tabpanel"
              aria-labelledby={`help-tab-${activeMode.id}`}
              className="flex flex-col justify-between gap-5 rounded-[22px] border border-[#D8CFC2] bg-[#FAF8F5] p-6 text-[#161413] shadow-[0_18px_40px_-24px_rgba(22,20,19,0.22)] sm:p-8 lg:col-span-7"
            >
              <div className="flex flex-col gap-5">
                {/* Top Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
                    [ {activeMode.number} / {activeMode.tab.toUpperCase()} ]
                  </span>
                  <span className="rounded-full border border-[#E6E0D8] bg-[#F3EFEA] px-3 py-1 font-mono text-[10px] font-medium text-[var(--ink-secondary)]">
                    {copy.bestForLabel}: {activeMode.bestFor}
                  </span>
                </div>

                {/* Headline & Summary */}
                <div className="flex flex-col gap-2">
                  <h3 className="font-sans text-xl leading-[1.18] font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[1.6rem]">
                    {activeMode.headline}
                  </h3>
                  <p className="text-sm leading-[1.66] text-[var(--ink-secondary)] sm:text-[15px]">
                    {activeMode.summary}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--ink-muted)]">
                    {copy.deliverablesLabel}
                  </span>
                  <ul className="flex flex-col gap-2" role="list">
                    {activeMode.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-[#E6E0D8] bg-white px-4 py-2.5 text-sm leading-snug text-[var(--ink-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-crimson)]"
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Brief Preview Tray */}
                <div className="flex flex-col gap-2.5 rounded-2xl border border-[#E6E0D8] bg-[#F3EFEA]/85 p-3.5 sm:p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1" aria-hidden="true">
                        <span className="size-2 rounded-full bg-[#D9411E]" />
                        <span className="size-2 rounded-full bg-[#E5B44A]" />
                        <span className="size-2 rounded-full bg-[#CFC6B8]" />
                      </span>
                      <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[#57534E]">
                        {copy.previewLabel}
                      </span>
                    </div>
                    <span className="rounded-full border border-[#D8CFC2] bg-[#FAF8F5] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--accent-crimson)]">
                      {activeTiming.label}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5 rounded-xl border border-[#E6E0D8] bg-[#FAF8F5] px-3.5 py-3 font-mono text-[11px] leading-relaxed">
                    <div className="flex items-baseline gap-2.5">
                      <span className="w-11 shrink-0 text-[9.5px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
                        {copy.toLabel}
                      </span>
                      <span className="truncate text-[var(--ink-primary)]">
                        {email}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2.5 border-b border-[var(--border-hairline)] pb-1.5">
                      <span className="w-11 shrink-0 text-[9.5px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
                        {copy.subjectLabel}
                      </span>
                      <span className="truncate font-semibold text-[var(--ink-primary)]">
                        {activeMode.mailSubject}
                      </span>
                    </div>
                    <p className="line-clamp-2 pt-0.5 text-[11px] text-[var(--ink-secondary)]">
                      {firstSummaryLine}{" "}
                      <span className="font-semibold text-[var(--accent-crimson)]">
                        {copy.timingPrefix} {activeTiming.label} ({activeTiming.note})
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Footer Bar */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#E6E0D8] pt-4">
                <a
                  href={mailHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#161413] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-crimson)]/50"
                >
                  <span>
                    {copy.sendEmailPrefix}: {activeMode.tab}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D8CFC2] bg-white px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-crimson)] hover:text-[var(--accent-crimson)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-crimson)]/40"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--status-open)]" />
                      <span>{copy.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>{copy.copyEmail}</span>
                    </>
                  )}
                </button>

                {activeMode.id === "fulltime" && cvUrl ? (
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 font-mono text-xs font-medium text-[var(--accent-crimson)] hover:underline"
                  >
                    <span>{copy.downloadCv}</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-2 font-mono text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-crimson)]"
                  >
                    <span>{copy.jumpPrinter}</span>
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}

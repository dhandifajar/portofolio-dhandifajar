"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface AtmosphericCtaBannerProps {
  copy: Dictionary["bannerCta"];
  email: string;
  cvUrl: string | null;
}

export function AtmosphericCtaBanner({
  copy,
  email,
  cvUrl,
}: AtmosphericCtaBannerProps) {
  const [activeId, setActiveId] = useState(copy.modes[0]?.id ?? "fulltime");
  const [copied, setCopied] = useState(false);

  const activeMode =
    copy.modes.find((mode) => mode.id === activeId) ?? copy.modes[0];

  const mailHref = `mailto:${email}?subject=${encodeURIComponent(
    activeMode.mailSubject
  )}&body=${encodeURIComponent(activeMode.mailBody)}`;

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
    <section id="help" className="bg-[#EAE3D8] py-14 sm:py-16">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <AnimatedContent distance={28} duration={0.7} threshold={0.12}>
          <div className="relative isolate overflow-hidden rounded-[24px] border border-[#7F140A] bg-gradient-to-br from-[#C42D18] via-[#A82414] to-[#580E07] p-6 text-[#FAF8F5] shadow-[0_24px_64px_-28px_rgba(88,14,7,0.45)] sm:rounded-[28px] sm:p-10 lg:p-12">
            {/* Subtle drafting dot texture & warm editorial corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,248,245,0.13) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_14%,rgba(245,204,101,0.18)_0%,transparent_48%)]"
            />

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Editorial Headline + Interactive Role/Scope Selector + Live Pager */}
              <div className="flex flex-col gap-6 lg:col-span-5">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#FFE4DF]">
                    {copy.eyebrow}
                  </span>

                  <h2 className="font-sans text-[2rem] leading-[1.06] font-bold tracking-[-0.03em] sm:text-[2.5rem]">
                    <span className="block">{copy.titleSans}</span>
                    <span className="font-serif text-[1.16em] font-normal italic text-[#F5CC65]">
                      {copy.titleSerif}
                    </span>
                  </h2>

                  <p className="max-w-[420px] text-sm leading-[1.62] text-[#FFE4DF]/85 sm:text-[15px]">
                    {copy.subtitle}
                  </p>
                </div>

                {/* 4 Interactive Scope / Role Selector Tabs */}
                <div
                  role="tablist"
                  aria-label={copy.eyebrow}
                  className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
                >
                  {copy.modes.map((mode) => {
                    const isActive = mode.id === activeMode.id;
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
                          "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200",
                          isActive
                            ? "border-[#FAF8F5] bg-[#FAF8F5] text-[#161413] shadow-[0_10px_24px_-8px_rgba(22,20,19,0.45)]"
                            : "border-white/20 bg-black/15 text-[#FAF8F5] hover:border-white/40 hover:bg-white/12"
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "font-mono text-[11px] font-semibold",
                              isActive
                                ? "text-[var(--accent-crimson)]"
                                : "text-[#F5CC65]"
                            )}
                          >
                            [ {mode.number} ]
                          </span>
                          <span className="text-sm font-bold tracking-[-0.01em]">
                            {mode.tab}
                          </span>
                        </span>
                        <ArrowUpRight
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-200",
                            isActive
                              ? "translate-x-0.5 -translate-y-0.5 text-[var(--accent-crimson)]"
                              : "text-white/55 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Live Theme-Matched Obsidian & Crimson Retro Pager */}
                <div className="hidden pt-2 lg:flex lg:justify-start">
                  <div className="cta-float-pager w-[205px] drop-shadow-[0_18px_24px_rgba(22,20,19,0.42)]">
                    <svg
                      viewBox="0 0 260 166"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-auto w-full"
                      aria-hidden="true"
                    >
                      <rect
                        x="18"
                        y="18"
                        width="224"
                        height="136"
                        rx="28"
                        fill="#0B0A09"
                      />
                      <rect
                        x="232"
                        y="52"
                        width="14"
                        height="52"
                        rx="7"
                        fill="#D9411E"
                      />
                      <rect
                        x="14"
                        y="10"
                        width="224"
                        height="134"
                        rx="28"
                        fill="#161413"
                        stroke="#D9411E"
                        strokeWidth="2.5"
                      />
                      <rect
                        x="34"
                        y="32"
                        width="184"
                        height="70"
                        rx="12"
                        fill="#0E0D0C"
                        stroke="#3A3532"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="42"
                        y="40"
                        width="168"
                        height="54"
                        rx="7"
                        fill="#8E9D7B"
                      />
                      <text
                        x="54"
                        y="63"
                        fill="#1A2216"
                        fontSize="14"
                        fontWeight="700"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        letterSpacing="0.8"
                      >
                        {activeMode.pagerLine1}
                      </text>
                      <text
                        x="54"
                        y="83"
                        fill="#2A3323"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        letterSpacing="0.6"
                      >
                        {activeMode.pagerLine2}
                      </text>
                      <rect x="44" y="114" width="38" height="16" rx="8" fill="#292524" />
                      <circle cx="63" cy="122" r="3" fill="#D9411E" />
                      <rect x="108" y="114" width="44" height="16" rx="8" fill="#292524" />
                      <rect x="166" y="114" width="44" height="16" rx="8" fill="#292524" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right Column: Dynamic Warm Cream Dossier Panel */}
              <div
                id={`help-panel-${activeMode.id}`}
                role="tabpanel"
                aria-labelledby={`help-tab-${activeMode.id}`}
                className="flex flex-col gap-6 rounded-[20px] border border-white/25 bg-[#FAF8F5] p-6 text-[#161413] shadow-[0_20px_48px_-16px_rgba(22,20,19,0.45)] sm:p-8 lg:col-span-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
                    [ {activeMode.number} / {activeMode.tab.toUpperCase()} ]
                  </span>
                  <span className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[10px] font-medium text-[var(--ink-secondary)]">
                    {copy.bestForLabel}: {activeMode.bestFor}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  <h3 className="font-sans text-xl leading-[1.2] font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[1.6rem]">
                    {activeMode.headline}
                  </h3>
                  <p className="text-sm leading-[1.68] text-[var(--ink-secondary)] sm:text-[15px]">
                    {activeMode.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--ink-muted)]">
                    {copy.deliverablesLabel}
                  </span>
                  <ul className="flex flex-col gap-2.5" role="list">
                    {activeMode.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-sm leading-snug text-[var(--ink-primary)]"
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

                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[var(--ink-muted)]">
                    {copy.stackLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeMode.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Functional Actions */}
                <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-5">
                  <a
                    href={mailHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#161413] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)]"
                  >
                    <span>
                      {copy.sendEmailPrefix}: {activeMode.tab}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-crimson)] hover:text-[var(--accent-crimson)]"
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
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}

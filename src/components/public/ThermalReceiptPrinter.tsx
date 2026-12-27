"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Printer, Scissors } from "lucide-react";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface ThermalReceiptPrinterProps {
  email: string;
  isOpenToWork: boolean;
  copy: Dictionary["receipt"];
}

function ZigZagEdge({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 280 10"
      preserveAspectRatio="none"
      className={cn("block h-2.5 w-full", flip && "rotate-180")}
      aria-hidden="true"
    >
      <path
        d="M0 10 L7 0 L14 10 L21 0 L28 10 L35 0 L42 10 L49 0 L56 10 L63 0 L70 10 L77 0 L84 10 L91 0 L98 10 L105 0 L112 10 L119 0 L126 10 L133 0 L140 10 L147 0 L154 10 L161 0 L168 10 L175 0 L182 10 L189 0 L196 10 L203 0 L210 10 L217 0 L224 10 L231 0 L238 10 L245 0 L252 10 L259 0 L266 10 L273 0 L280 10 Z"
        fill="#FAF8F5"
      />
    </svg>
  );
}

export function ThermalReceiptPrinter({
  email,
  isOpenToWork,
  copy,
}: ThermalReceiptPrinterProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<"idle" | "printing" | "printed" | "torn">(
    "idle"
  );
  const [copied, setCopied] = useState(false);

  const startPrint = useCallback(() => {
    setCopied(false);
    setStatus("printing");
    window.setTimeout(() => {
      setStatus("printed");
    }, 850);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const t = window.setTimeout(() => setStatus("printed"), 0);
      return () => window.clearTimeout(t);
    }

    const el = rootRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startPrint();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [startPrint]);

  const handleTearOff = async () => {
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
    setStatus("torn");
  };

  const receiptVisible = status === "printing" || status === "printed";

  return (
    <div
      ref={rootRef}
      className="flex w-full flex-col items-center select-none"
    >
      <div className="relative w-full max-w-[304px] rounded-t-2xl border border-[#3A3532] bg-gradient-to-b from-[#2B2725] to-[#1D1A18] px-5 pt-4 pb-3 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-2 w-2 rounded-full transition-colors",
                status === "printing"
                  ? "bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]"
                  : status === "torn"
                  ? "bg-[#D9411E]"
                  : "bg-[#22C55E] shadow-[0_0_8px_rgba(34,197,94,0.65)]"
              )}
            />
            <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#A8A29E]">
              DF-THERMAL 80MM
            </span>
          </div>
          <button
            type="button"
            onClick={startPrint}
            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.06] px-2 py-1 font-mono text-[9px] font-medium text-[#E7E5E4] transition-colors hover:border-[#F27A5E]/60 hover:text-white cursor-pointer"
          >
            <Printer className="h-2.5 w-2.5" />
            <span>{status === "torn" ? copy.reprint : copy.print}</span>
          </button>
        </div>

        <div className="h-2.5 w-full rounded-full border border-black/80 bg-[#0B0A09] shadow-inner" />
      </div>

      <div className="relative w-full max-w-[276px] overflow-hidden -mt-1.5 pb-2">
        <div
          className={cn(
            "origin-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
            status === "idle" && "-translate-y-full opacity-0",
            status === "printing" && "translate-y-0 opacity-100",
            status === "printed" && "translate-y-0 opacity-100",
            status === "torn" && "translate-y-8 rotate-[2deg] opacity-0 pointer-events-none"
          )}
        >
          <div className="bg-[#FAF8F5] text-[#161413] shadow-[0_20px_36px_rgba(0,0,0,0.4)]">
            <div className="h-2 w-full bg-gradient-to-b from-black/25 to-transparent" />

            <div className="flex flex-col gap-2.5 px-5 pt-3 pb-4 font-mono text-[10px]">
              <div className="text-center">
                <p className="text-xs font-bold tracking-[0.06em] text-[#161413]">
                  DHANDI FAJAR &mdash; SWE
                </p>
                <p className="mt-0.5 text-[9px] text-[#78716C]">
                  {copy.headerSub}
                </p>
              </div>

              <div className="border-t border-dashed border-[#A8A29E]" />

              <dl className="flex flex-col gap-1.5 text-[10px]">
                {[
                  [copy.role, "Fullstack SWE"],
                  ["FRONTEND", "Next.js / TS / UI"],
                  ["BACKEND", "Node / APIs / RLS"],
                  ["DATABASE", "Postgres / Supabase"],
                  [copy.status, isOpenToWork ? copy.open : copy.busy],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between gap-2">
                    <dt className="text-[#78716C]">{label}</dt>
                    <dd
                      className={cn(
                        "font-semibold",
                        label === copy.status && isOpenToWork
                          ? "text-[#15803D]"
                          : "text-[#161413]"
                      )}
                    >
                      {val}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="border-t border-dashed border-[#A8A29E]" />

              <div className="flex items-center justify-between text-[10px]">
                <span className="font-bold text-[#161413]">EMAIL</span>
                <span className="truncate font-semibold text-[#A82414]">
                  {email}
                </span>
              </div>

              <div className="flex items-center justify-between rounded bg-[#F3EFEA] px-2.5 py-1.5 text-[10px] font-bold">
                <span>{copy.total}</span>
                <span className="text-[#A82414]">{copy.ready}</span>
              </div>

              <div
                className="flex h-7 w-full items-stretch justify-between pt-1"
                aria-hidden="true"
              >
                {[3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3, 1, 2, 3, 1, 2].map(
                  (w, i) => (
                    <span
                      key={i}
                      className="bg-[#161413]"
                      style={{ width: `${w}px` }}
                    />
                  )
                )}
              </div>

              <p className="text-center text-[8.5px] tracking-[0.14em] text-[#78716C]">
                ID-2026-DHANDI-FAJAR
              </p>

              <button
                type="button"
                onClick={handleTearOff}
                className="mt-1 flex w-full items-center justify-center gap-1.5 border-t-2 border-dashed border-[#A82414]/60 pt-2.5 text-[10px] font-bold tracking-[0.06em] text-[#A82414] transition-colors hover:text-[#681107] cursor-pointer"
              >
                <Scissors className="h-3 w-3" />
                <span>{copy.tearHint}</span>
              </button>
            </div>

            <ZigZagEdge flip />
          </div>
        </div>

        {status === "torn" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/40 bg-[#15803D]/20 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#86EFAC]">
              <Check className="h-3.5 w-3.5" />
              <span>{copied ? copy.tornCopied : copy.tornDone}</span>
            </div>
            <button
              type="button"
              onClick={startPrint}
              className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] text-[#FAF8F5] transition-colors hover:border-[#F27A5E] hover:text-[#F27A5E] cursor-pointer"
            >
              {copy.reprint}
            </button>
          </div>
        )}

        {!receiptVisible && status === "idle" && (
          <div className="flex h-20 items-center justify-center">
            <button
              type="button"
              onClick={startPrint}
              className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono text-xs text-[#FAF8F5] transition-colors hover:border-[#F27A5E] cursor-pointer"
            >
              {copy.print}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

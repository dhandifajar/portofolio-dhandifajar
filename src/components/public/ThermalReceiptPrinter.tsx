"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { Check, Printer, Scissors } from "lucide-react";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

export interface ConfirmedMessageReceipt {
  receiptCode: string;
  senderName: string;
  senderEmail: string;
  company?: string;
  topicLabel: string;
  messageSnippet: string;
  sentAt: string;
}

export interface ThermalReceiptPrinterHandle {
  printConfirmation: (receipt: ConfirmedMessageReceipt) => void;
}

interface ThermalReceiptPrinterProps {
  ref?: Ref<ThermalReceiptPrinterHandle>;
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
  ref,
  email,
  isOpenToWork,
  copy,
}: ThermalReceiptPrinterProps) {
  const printTimerRef = useRef<number | null>(null);
  const tearTimerRef = useRef<number | null>(null);
  const [status, setStatus] = useState<
    "idle" | "printing" | "printed" | "tearing" | "torn"
  >("idle");
  const [printKey, setPrintKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [activeReceipt, setActiveReceipt] = useState<ConfirmedMessageReceipt | null>(
    null
  );

  const clearTimers = useCallback(() => {
    if (printTimerRef.current !== null) {
      window.clearTimeout(printTimerRef.current);
      printTimerRef.current = null;
    }
    if (tearTimerRef.current !== null) {
      window.clearTimeout(tearTimerRef.current);
      tearTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const startPrint = useCallback(() => {
    clearTimers();
    setCopied(false);
    setPrintKey((prev) => prev + 1);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setStatus("printed");
      return;
    }

    setStatus("printing");
    printTimerRef.current = window.setTimeout(() => {
      setStatus("printed");
      printTimerRef.current = null;
    }, 2200);
  }, [clearTimers]);

  useImperativeHandle(
    ref,
    () => ({
      printConfirmation: (receipt: ConfirmedMessageReceipt) => {
        setActiveReceipt(receipt);
        startPrint();
      },
    }),
    [startPrint]
  );

  const handleManualPrint = () => {
    setActiveReceipt(null);
    startPrint();
  };

  const handleTearOff = async () => {
    if (status !== "printed") return;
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

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setStatus("torn");
      return;
    }

    setStatus("tearing");
    tearTimerRef.current = window.setTimeout(() => {
      setStatus("torn");
      tearTimerRef.current = null;
    }, 780);
  };

  const buttonLabel =
    status === "printing"
      ? copy.printing
      : status === "idle"
        ? copy.print
        : copy.reprint;

  return (
    <div className="flex w-full flex-col items-center select-none">
      {/* Printer Housing */}
      <div
        className={cn(
          "relative z-10 w-full max-w-[304px] rounded-t-2xl border border-[#3A3532] bg-gradient-to-b from-[#2B2725] to-[#1D1A18] px-5 pt-4 pb-3 shadow-[0_18px_40px_rgba(0,0,0,0.45)]",
          status === "printing" && "thermal-printer-buzz"
        )}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-2 w-2 rounded-full transition-colors",
                status === "printing"
                  ? "animate-pulse bg-[#F59E0B] shadow-[0_0_8px_#F59E0B]"
                  : status === "tearing" || status === "torn"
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
            onClick={handleManualPrint}
            disabled={status === "printing" || status === "tearing"}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/[0.06] px-2.5 py-1 font-mono text-[9px] font-medium text-[#E7E5E4] transition-colors hover:border-[#F27A5E]/60 hover:text-white disabled:cursor-wait disabled:opacity-60"
          >
            <Printer className="h-2.5 w-2.5" />
            <span>{buttonLabel}</span>
          </button>
        </div>

        {/* Thermal Paper Slot */}
        <div className="h-2.5 w-full rounded-full border border-black/80 bg-[#0B0A09] shadow-inner" />
      </div>

      {/* Fixed-height Output Dispenser Bay (zero layout jump) */}
      <div className="relative -mt-1.5 h-[412px] w-full max-w-[276px] overflow-hidden rounded-b-2xl border-x border-b border-white/10 bg-[#0E0D0C]/55 shadow-[inset_0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-[2px]">
        {status === "idle" && (
          <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 px-5 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3.5 inset-y-4 rounded-xl border border-dashed border-white/12"
            >
              <span className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[#F27A5E]/55" />
              <span className="absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[#F27A5E]/55" />
              <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#F27A5E]/55" />
              <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#F27A5E]/55" />
            </div>

            <span className="relative z-10 font-mono text-[9.5px] tracking-[0.1em] text-[#A8A29E]">
              {copy.idlePrompt}
            </span>
            <button
              type="button"
              onClick={handleManualPrint}
              className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D9411E] px-5 py-2.5 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-white shadow-[0_10px_24px_-6px_rgba(217,65,30,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#B83214]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{copy.viewCandidateCard}</span>
            </button>
          </div>
        )}

        {(status === "printing" ||
          status === "printed" ||
          status === "tearing") && (
          <>
            {status === "tearing" && (
              <div
                aria-hidden="true"
                className="thermal-stub-fade pointer-events-none absolute inset-x-0 top-0 z-20"
              >
                <div className="h-2.5 w-full bg-[#FAF8F5] shadow-sm">
                  <div className="h-1.5 w-full bg-gradient-to-b from-black/25 to-transparent" />
                </div>
                <ZigZagEdge flip />
                <div className="thermal-rip-slash -mt-1.5 h-[2px] w-full bg-gradient-to-r from-[#D9411E] via-[#F27A5E] to-[#FAF8F5]" />
              </div>
            )}

            <div
              key={printKey}
              className={cn(
                status === "tearing"
                  ? "thermal-paper-tear pointer-events-none origin-top-left"
                  : "thermal-paper-feed origin-top"
              )}
            >
              {status === "tearing" && <ZigZagEdge />}
              <div className="bg-[#FAF8F5] text-[#161413] shadow-[0_20px_36px_rgba(0,0,0,0.4)]">
                {status !== "tearing" && (
                  <div className="h-2 w-full bg-gradient-to-b from-black/25 to-transparent" />
                )}

                {activeReceipt ? (
                  <div className="flex flex-col gap-2.5 px-5 pt-3 pb-4 font-mono text-[10px]">
                    <div className="text-center">
                      <p className="text-xs font-bold tracking-[0.06em] text-[#161413]">
                        {copy.msgDispatched}
                      </p>
                      <p className="mt-0.5 text-[9px] font-semibold text-[#A82414]">
                        #{activeReceipt.receiptCode} &middot; {activeReceipt.sentAt}
                      </p>
                    </div>

                    <div className="border-t border-dashed border-[#A8A29E]" />

                    <dl className="flex flex-col gap-1.5 text-[10px]">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="shrink-0 text-[#78716C]">{copy.msgFrom}</dt>
                        <dd className="truncate font-semibold text-[#161413]">
                          {activeReceipt.senderName}
                        </dd>
                      </div>
                      {activeReceipt.company ? (
                        <div className="flex items-center justify-between gap-2">
                          <dt className="shrink-0 text-[#78716C]">
                            {copy.msgCompany}
                          </dt>
                          <dd className="truncate font-semibold text-[#161413]">
                            {activeReceipt.company}
                          </dd>
                        </div>
                      ) : null}
                      <div className="flex items-center justify-between gap-2">
                        <dt className="shrink-0 text-[#78716C]">
                          {copy.msgReplyTo}
                        </dt>
                        <dd className="truncate font-semibold text-[#A82414]">
                          {activeReceipt.senderEmail}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="shrink-0 text-[#78716C]">{copy.msgTopic}</dt>
                        <dd className="truncate font-semibold text-[#161413]">
                          {activeReceipt.topicLabel}
                        </dd>
                      </div>
                    </dl>

                    <div className="rounded bg-[#F3EFEA] px-2.5 py-2 text-[9.5px] leading-snug text-[#44403C]">
                      <span className="mb-0.5 block text-[8.5px] font-bold tracking-[0.06em] text-[#78716C]">
                        {copy.msgNote}
                      </span>
                      <p className="line-clamp-2 break-words">
                        {activeReceipt.messageSnippet}
                      </p>
                    </div>

                    <div className="flex items-center justify-between rounded bg-[#ECFDF3] px-2.5 py-1.5 text-[10px] font-bold text-[#15803D]">
                      <span>{copy.status}</span>
                      <span>{copy.msgDelivered}</span>
                    </div>

                    <div
                      className="flex h-6 w-full items-stretch justify-between pt-1"
                      aria-hidden="true"
                    >
                      {[
                        3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3,
                        1, 2, 3, 1, 2,
                      ].map((w, i) => (
                        <span
                          key={i}
                          className="bg-[#161413]"
                          style={{ width: `${w}px` }}
                        />
                      ))}
                    </div>

                    <p className="text-center text-[8.5px] tracking-[0.12em] text-[#78716C]">
                      {activeReceipt.receiptCode}-DHANDI-FAJAR
                    </p>

                    <button
                      type="button"
                      onClick={handleTearOff}
                      disabled={status !== "printed"}
                      className="mt-0.5 flex w-full cursor-pointer items-center justify-center gap-1.5 border-t-2 border-dashed border-[#A82414]/60 pt-2.5 text-[10px] font-bold tracking-[0.06em] text-[#A82414] transition-all hover:text-[#681107] disabled:cursor-wait disabled:opacity-40"
                    >
                      <Scissors className="h-3 w-3" />
                      <span>
                        {status === "printing" ? copy.printing : copy.msgTearHint}
                      </span>
                    </button>
                  </div>
                ) : (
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
                        ["WEB / APP", "Next.js · Flutter"],
                        ["BACKEND", "Laravel · Node · API"],
                        ["DATA / AI", "Postgres · Gemini AI"],
                        [copy.status, isOpenToWork ? copy.open : copy.busy],
                      ].map(([label, val]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between gap-2"
                        >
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

                    <div className="flex items-center justify-between gap-2 text-[10px]">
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
                      {[
                        3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3,
                        1, 2, 3, 1, 2,
                      ].map((w, i) => (
                        <span
                          key={i}
                          className="bg-[#161413]"
                          style={{ width: `${w}px` }}
                        />
                      ))}
                    </div>

                    <p className="text-center text-[8.5px] tracking-[0.14em] text-[#78716C]">
                      ID-2026-DHANDI-FAJAR
                    </p>

                    <button
                      type="button"
                      onClick={handleTearOff}
                      disabled={status !== "printed"}
                      className="mt-1 flex w-full cursor-pointer items-center justify-center gap-1.5 border-t-2 border-dashed border-[#A82414]/60 pt-2.5 text-[10px] font-bold tracking-[0.06em] text-[#A82414] transition-all hover:text-[#681107] disabled:cursor-wait disabled:opacity-40"
                    >
                      <Scissors className="h-3 w-3" />
                      <span>
                        {status === "printing" ? copy.printing : copy.tearHint}
                      </span>
                    </button>
                  </div>
                )}

                <ZigZagEdge flip />
              </div>
            </div>
          </>
        )}

        {status === "torn" && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/40 bg-[#15803D]/20 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#86EFAC]">
              <Check className="h-3.5 w-3.5" />
              <span>{copied ? copy.tornCopied : copy.tornDone}</span>
            </div>
            <button
              type="button"
              onClick={handleManualPrint}
              className="cursor-pointer rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] text-[#FAF8F5] transition-colors hover:border-[#F27A5E] hover:text-[#F27A5E]"
            >
              {copy.reprint}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

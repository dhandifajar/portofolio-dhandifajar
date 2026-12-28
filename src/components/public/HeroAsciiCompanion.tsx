"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMascotBehavior } from "@/hooks/useMascotBehavior";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface HeroAsciiCompanionProps {
  messages: string[];
  ariaLabel: string;
}

export function HeroAsciiCompanion({
  messages,
  ariaLabel,
}: HeroAsciiCompanionProps) {
  const reducedMotion = useReducedMotion();
  const { wrapperRef, gaze, isBlinking, isVisibleRef } =
    useMascotBehavior<HTMLDivElement>({
      rootMargin: "40px",
      maxCenterWidth: 96,
      blinkBaseMs: 3400,
      initialVisible: true,
    });

  const isHoveredRef = useRef(false);
  const happyTimerRef = useRef<number | null>(null);
  const startTimerRef = useRef<number | null>(null);
  const cycleIntervalRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);

  const [isHappy, setIsHappy] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  const clearCycleInterval = useCallback(() => {
    if (cycleIntervalRef.current !== null) {
      window.clearInterval(cycleIntervalRef.current);
      cycleIntervalRef.current = null;
    }
  }, []);

  const advanceMessage = useCallback(
    (force = false) => {
      if (messages.length === 0) return;
      if (!force && (!isVisibleRef.current || isHoveredRef.current || document.hidden)) {
        return;
      }

      setIsPulsing(true);
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
      pulseTimerRef.current = window.setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % messages.length);
        setIsPulsing(false);
      }, 150);
    },
    [isVisibleRef, messages.length]
  );

  const startAutoCycle = useCallback(() => {
    clearCycleInterval();
    if (reducedMotion || messages.length <= 1) return;
    cycleIntervalRef.current = window.setInterval(() => {
      advanceMessage(false);
    }, 4800);
  }, [advanceMessage, clearCycleInterval, messages.length, reducedMotion]);

  useEffect(() => {
    let seenPreloader = true;
    try {
      seenPreloader =
        window.sessionStorage.getItem("df_hello_preloader_seen") === "1";
    } catch {
      seenPreloader = true;
    }

    const initialDelay = reducedMotion ? 450 : seenPreloader ? 450 : 2050;
    startTimerRef.current = window.setTimeout(() => {
      setBubbleOpen(true);
      startAutoCycle();
    }, initialDelay);

    return () => {
      clearCycleInterval();
      if (startTimerRef.current !== null) {
        window.clearTimeout(startTimerRef.current);
      }
      if (happyTimerRef.current !== null) {
        window.clearTimeout(happyTimerRef.current);
      }
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, [clearCycleInterval, reducedMotion, startAutoCycle]);

  const handleClick = () => {
    setBubbleOpen(true);
    setIsHappy(true);
    advanceMessage(true);

    if (happyTimerRef.current !== null) {
      window.clearTimeout(happyTimerRef.current);
    }
    happyTimerRef.current = window.setTimeout(() => {
      setIsHappy(false);
    }, 900);

    startAutoCycle();
  };

  const eyesLine = isHappy
    ? "│  (^)─(^)  │"
    : isBlinking
      ? "│  (─)─(─)  │"
      : gaze === "left"
        ? "│ (• )─(• ) │"
        : gaze === "right"
          ? "│ ( •)─( •) │"
          : "│  (•)─(•)  │";

  const mouthLine = isHappy ? "│    ╰─╯    │" : "│     ▽     │";
  const activeMessage = messages[messageIndex] ?? messages[0] ?? "";

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none relative z-20 -mb-[7px] flex w-full items-end justify-center sm:justify-start sm:pl-4"
    >
      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onFocus={() => {
          isHoveredRef.current = true;
        }}
        onBlur={() => {
          isHoveredRef.current = false;
        }}
        aria-label={ariaLabel}
        className="pointer-events-auto group relative flex cursor-pointer flex-col items-center gap-2.5 text-left focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-crimson)] sm:flex-row sm:items-end sm:gap-3"
      >
        <span
          role="status"
          aria-live="polite"
          className={cn(
            "relative order-1 inline-flex max-w-[270px] items-center gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-[11px] font-medium leading-snug text-[var(--ink-primary)] shadow-[0_10px_24px_-10px_rgba(22,20,19,0.18)] transition-all duration-300 sm:order-2 sm:mb-4 sm:max-w-[320px] sm:rounded-bl-sm sm:text-[11.5px]",
            bubbleOpen && !isPulsing
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-1.5 scale-95 opacity-0"
          )}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-terracotta)]"
          />
          <span>{activeMessage}</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-r border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] sm:bottom-2.5 sm:-left-[6px] sm:translate-x-0 sm:border-r-0 sm:border-b sm:border-l"
          />
        </span>

        <div
          className={cn(
            "order-2 transition-transform duration-200 ease-out sm:order-1",
            isHappy ? "-translate-y-1.5 scale-[1.04]" : "group-hover:-translate-y-1"
          )}
        >
          <div className="mascot-peek-bob relative">
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -top-2 -right-5 rotate-12 select-none font-mono text-xs font-extrabold leading-none text-[var(--accent-terracotta)] transition-transform duration-200",
                isHappy
                  ? "-translate-y-1 scale-125"
                  : "group-hover:-translate-y-0.5 group-hover:scale-110"
              )}
            >
              [!]
            </span>

            <div className="rounded-t-[16px] border-x-[1.5px] border-t-[1.5px] border-[#D9411E]/80 bg-[#161413] px-2.5 pt-2 pb-1.5 shadow-[0_-6px_18px_rgba(22,20,19,0.12)]">
              <pre
                aria-hidden="true"
                className="select-none font-mono text-[9px] leading-[1.16] tracking-tight text-[#FAF8F5] sm:text-[10px]"
              >
                {"  /\\_____/\\  \n"}
                {"╭─┘       └─╮\n"}
                <span className="font-semibold text-[#F27A5E]">
                  {eyesLine}
                  {"\n"}
                </span>
                {mouthLine}
              </pre>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none -mt-1 flex w-full items-center justify-between px-0.5"
            >
              <span className="-rotate-6 select-none rounded border-[1.5px] border-[#D9411E] bg-[#161413] px-1 py-0.5 font-mono text-[8px] font-bold leading-none text-[#FAF8F5] shadow-sm">
                [===]
              </span>
              <span className="rotate-6 select-none rounded border-[1.5px] border-[#D9411E] bg-[#161413] px-1 py-0.5 font-mono text-[8px] font-bold leading-none text-[#FAF8F5] shadow-sm">
                [===]
              </span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

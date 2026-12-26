"use client";

import { useCallback, useEffect, useState } from "react";

interface FloatingCursorKeywordProps {
  words: string[];
  hintLabel: string;
}

type CursorPhase = "idle" | "approaching" | "clicking" | "leaving";

export function FloatingCursorKeyword({
  words,
  hintLabel,
}: FloatingCursorKeywordProps) {
  const [index, setIndex] = useState(0);
  const [cursorPhase, setCursorPhase] = useState<CursorPhase>("idle");
  const [rippleKey, setRippleKey] = useState(0);

  const cycleWord = useCallback(() => {
    setRippleKey((k) => k + 1);
    setIndex((prev) => (prev + 1) % words.length);
  }, [words.length]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let alive = true;
    const timers: number[] = [];

    const runCycle = () => {
      if (!alive) return;
      setCursorPhase("approaching");

      timers.push(
        window.setTimeout(() => {
          if (!alive) return;
          setCursorPhase("clicking");
          cycleWord();
        }, 900)
      );

      timers.push(
        window.setTimeout(() => {
          if (!alive) return;
          setCursorPhase("leaving");
        }, 1250)
      );

      timers.push(
        window.setTimeout(() => {
          if (!alive) return;
          setCursorPhase("idle");
        }, 2050)
      );
    };

    const initialTimer = window.setTimeout(runCycle, 1800);
    const interval = window.setInterval(runCycle, 3400);

    return () => {
      alive = false;
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [cycleWord]);

  const handleManualClick = () => {
    setCursorPhase("clicking");
    cycleWord();
    window.setTimeout(() => setCursorPhase("idle"), 260);
  };

  const cursorTransform =
    cursorPhase === "approaching"
      ? "translate(-18px, -16px) scale(1)"
      : cursorPhase === "clicking"
      ? "translate(-18px, -16px) scale(0.86)"
      : cursorPhase === "leaving"
      ? "translate(22px, 18px) scale(0.98)"
      : "translate(18px, 16px) scale(0.96)";

  return (
    <span className="relative inline-flex items-center align-baseline">
      <button
        type="button"
        onClick={handleManualClick}
        title={hintLabel}
        aria-label={`${words[index]} — ${hintLabel}`}
        className="group relative inline-flex items-center justify-center border-[1.5px] border-[var(--accent-crimson)] bg-[var(--accent-soft)]/70 px-3.5 sm:px-5 py-0.5 sm:py-1 text-[var(--accent-crimson)] cursor-pointer transition-colors hover:bg-[var(--accent-soft)] min-w-[205px] sm:min-w-[300px] lg:min-w-[360px]"
      >
        <span
          className="pointer-events-none absolute -top-1 -left-1 h-2 w-2 border-[1.5px] border-[var(--accent-crimson)] bg-white"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 border-[1.5px] border-[var(--accent-crimson)] bg-white"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-1 -left-1 h-2 w-2 border-[1.5px] border-[var(--accent-crimson)] bg-white"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-1 -right-1 h-2 w-2 border-[1.5px] border-[var(--accent-crimson)] bg-white"
          aria-hidden="true"
        />

        <span
          key={words[index]}
          aria-live="polite"
          className="keyword-pop inline-block font-sans font-bold tracking-[-0.03em] leading-[1.02]"
        >
          {words[index]}
        </span>

        {rippleKey > 0 && (
          <span
            key={rippleKey}
            className="cursor-ripple pointer-events-none absolute right-[24px] bottom-[18px] h-7 w-7 rounded-full border-2 border-[var(--accent-crimson)] bg-[var(--accent-crimson)]/15"
            aria-hidden="true"
          />
        )}

        <span
          className="pointer-events-none absolute -right-4 -bottom-5 z-20 flex items-start gap-0.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: cursorTransform }}
          aria-hidden="true"
        >
          <svg
            width="24"
            height="26"
            viewBox="0 0 24 26"
            fill="none"
            className="drop-shadow-[0_4px_10px_rgba(22,20,19,0.28)]"
          >
            <path
              d="M3 2L20 12.2L11.8 14.2L8.4 22.5L3 2Z"
              fill="#161413"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          <span className="mt-3 rounded-full bg-[var(--accent-crimson)] px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white shadow-sm">
            DF
          </span>
        </span>
      </button>
    </span>
  );
}

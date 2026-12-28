"use client";

import { useEffect, useRef, useState } from "react";
import { useMascotBehavior } from "@/hooks/useMascotBehavior";
import { cn } from "@/lib/utils";

interface AsciiPeekingCharacterProps {
  quips: string[];
  ariaLabel: string;
}

export function AsciiPeekingCharacter({
  quips,
  ariaLabel,
}: AsciiPeekingCharacterProps) {
  const { wrapperRef, gaze, isBlinking } = useMascotBehavior<HTMLDivElement>({
    rootMargin: "80px",
    blinkBaseMs: 3200,
    initialVisible: false,
  });

  const happyTimerRef = useRef<number | null>(null);
  const speechTimerRef = useRef<number | null>(null);

  const [isHappy, setIsHappy] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showSpeech, setShowSpeech] = useState(false);
  const [quipIndex, setQuipIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (happyTimerRef.current !== null) {
        window.clearTimeout(happyTimerRef.current);
      }
      if (speechTimerRef.current !== null) {
        window.clearTimeout(speechTimerRef.current);
      }
    };
  }, []);

  const handleClick = () => {
    if (quips.length > 0) {
      setQuipIndex((prev) => (prev + 1) % quips.length);
    }
    setIsHappy(true);
    setShowSpeech(true);

    if (happyTimerRef.current !== null) {
      window.clearTimeout(happyTimerRef.current);
    }
    happyTimerRef.current = window.setTimeout(() => {
      setIsHappy(false);
    }, 950);

    if (speechTimerRef.current !== null) {
      window.clearTimeout(speechTimerRef.current);
    }
    speechTimerRef.current = window.setTimeout(() => {
      setShowSpeech(false);
    }, 2600);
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
  const activeQuip = quips[quipIndex] ?? "";
  const speechVisible = (isHovered || showSpeech) && Boolean(activeQuip);

  return (
    <div
      ref={wrapperRef}
      className="pointer-events-none relative z-20 mx-auto -mb-[14px] flex w-full max-w-[1200px] justify-center px-5"
    >
      <button
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label={ariaLabel}
        className={cn(
          "pointer-events-auto group relative flex flex-col items-center cursor-pointer transition-transform duration-300 ease-out focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9411E]",
          isHappy ? "-translate-y-2.5 scale-[1.03]" : "hover:-translate-y-2"
        )}
      >
        <span
          role="status"
          aria-live="polite"
          className={cn(
            "pointer-events-none mb-2 inline-flex items-center whitespace-nowrap rounded-full border border-[#F27A5E]/55 bg-[#161413] px-3 py-1 font-mono text-[11px] font-medium text-[#FAF8F5] shadow-[0_10px_24px_rgba(22,20,19,0.28)] transition-all duration-200",
            speechVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          )}
        >
          {activeQuip}
        </span>

        <div className="mascot-peek-bob relative">
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -top-2.5 -right-7 rotate-12 select-none font-mono text-lg sm:text-xl font-extrabold leading-none text-[#D9411E] transition-transform duration-200",
              isHappy
                ? "-translate-y-1.5 scale-125"
                : "group-hover:-translate-y-1 group-hover:scale-110"
            )}
          >
            [!]
          </span>

          <div className="rounded-t-[20px] border-x-2 border-t-2 border-[#D9411E]/75 bg-[#161413] px-4 pt-2.5 pb-2 shadow-[0_-10px_28px_rgba(22,20,19,0.16)]">
            <pre
              aria-hidden="true"
              className="select-none font-mono text-[11px] sm:text-[12.5px] leading-[1.18] tracking-tight text-[#FAF8F5]"
            >
              {"  /\\_____/\\  \n"}
              {"╭─┘       └─╮\n"}
              <span className="text-[#F27A5E] font-semibold">
                {eyesLine}
                {"\n"}
              </span>
              {mouthLine}
            </pre>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none -mt-1 flex w-full items-center justify-between px-1"
          >
            <span className="-rotate-6 select-none rounded-md border-2 border-[#D9411E] bg-[#161413] px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold leading-none text-[#FAF8F5] shadow-md">
              [===]
            </span>
            <span className="rotate-6 select-none rounded-md border-2 border-[#D9411E] bg-[#161413] px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold leading-none text-[#FAF8F5] shadow-md">
              [===]
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

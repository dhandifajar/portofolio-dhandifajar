"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AsciiPeekingCharacterProps {
  quips: string[];
  ariaLabel: string;
}

type Gaze = "left" | "center" | "right";

export function AsciiPeekingCharacter({
  quips,
  ariaLabel,
}: AsciiPeekingCharacterProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const isVisibleRef = useRef(false);
  const blinkTimerRef = useRef<number | null>(null);
  const blinkResetRef = useRef<number | null>(null);
  const happyTimerRef = useRef<number | null>(null);
  const speechTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  const [gaze, setGaze] = useState<Gaze>("center");
  const [isBlinking, setIsBlinking] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showSpeech, setShowSpeech] = useState(false);
  const [quipIndex, setQuipIndex] = useState(0);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const clearBlinkTimers = () => {
      if (blinkTimerRef.current !== null) {
        window.clearTimeout(blinkTimerRef.current);
        blinkTimerRef.current = null;
      }
      if (blinkResetRef.current !== null) {
        window.clearTimeout(blinkResetRef.current);
        blinkResetRef.current = null;
      }
    };

    const scheduleBlink = () => {
      if (prefersReduced || !isVisibleRef.current) return;
      const delay = 3200 + Math.random() * 2000;
      blinkTimerRef.current = window.setTimeout(() => {
        if (!isVisibleRef.current) return;
        setIsBlinking(true);
        blinkResetRef.current = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced || !isVisibleRef.current) return;
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const target = wrapperRef.current;
        if (!target) return;
        const rect = target.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const dx = e.clientX - centerX;
        const next: Gaze = dx < -80 ? "left" : dx > 80 ? "right" : "center";
        setGaze((prev) => (prev === next ? prev : next));
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isVisibleRef.current = visible;
        if (visible) {
          scheduleBlink();
        } else {
          clearBlinkTimers();
        }
      },
      { rootMargin: "80px" }
    );
    io.observe(el);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      clearBlinkTimers();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      if (happyTimerRef.current !== null)
        window.clearTimeout(happyTimerRef.current);
      if (speechTimerRef.current !== null)
        window.clearTimeout(speechTimerRef.current);
    };
  }, []);

  const handleClick = () => {
    if (quips.length > 0) {
      setQuipIndex((prev) => (prev + 1) % quips.length);
    }
    setIsHappy(true);
    setShowSpeech(true);

    if (happyTimerRef.current !== null)
      window.clearTimeout(happyTimerRef.current);
    happyTimerRef.current = window.setTimeout(() => {
      setIsHappy(false);
    }, 950);

    if (speechTimerRef.current !== null)
      window.clearTimeout(speechTimerRef.current);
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
        {/* Speech Bubble Pill */}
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

        {/* Peeking Mascot Body */}
        <div className="mascot-peek-bob relative">
          {/* Tilted Exclamation Accent */}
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

          {/* ASCII Face Silhouette */}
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

          {/* Gripping ASCII Paws resting on the checkered seam */}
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

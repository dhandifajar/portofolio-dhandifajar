"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import TechText from "@/components/reactbits/TechText";

interface FloatingCursorKeywordProps {
  words: string[];
  hintLabel: string;
}

export function FloatingCursorKeyword({
  words,
  hintLabel,
}: FloatingCursorKeywordProps) {
  const [index, setIndex] = useState(0);
  const [fontSize, setFontSize] = useState(64);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const updateSizing = () => {
      const w = window.innerWidth;
      if (w < 640) setFontSize(38);
      else if (w < 1024) setFontSize(54);
      else setFontSize(64);
    };
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);

    updateSizing();
    syncMotion();

    window.addEventListener("resize", updateSizing, { passive: true });
    mq.addEventListener("change", syncMotion);
    return () => {
      window.removeEventListener("resize", updateSizing);
      mq.removeEventListener("change", syncMotion);
    };
  }, []);

  const currentWord = words[index] ?? words[0];

  const handleCycle = () => {
    setIndex((prev) => (prev + 1) % words.length);
  };

  return (
    <span className="relative inline-flex items-center align-baseline">
      <span className="relative inline-flex h-[58px] w-[235px] items-center justify-center border-[1.5px] border-[var(--accent-crimson)] bg-[var(--accent-soft)]/70 sm:h-[78px] sm:w-[340px] lg:h-[88px] lg:w-[405px]">
        <span
          className="pointer-events-none absolute -top-1 -left-1 z-10 h-2 w-2 border-[1.5px] border-[var(--accent-crimson)] bg-white"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -top-1 -right-1 z-10 h-2 w-2 border-[1.5px] border-[var(--accent-crimson)] bg-white"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-1 -left-1 z-10 h-2 w-2 border-[1.5px] border-[var(--accent-crimson)] bg-white"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute -bottom-1 -right-1 z-10 h-2 w-2 border-[1.5px] border-[var(--accent-crimson)] bg-white"
          aria-hidden="true"
        />

        <span className="sr-only" aria-live="polite">
          {currentWord}
        </span>

        <TechText
          text={currentWord}
          fontFamily='"Plus Jakarta Sans", system-ui, sans-serif'
          fontWeight={700}
          fontSize={fontSize}
          letterSpacing={-0.04}
          color="#A82414"
          accentColor="#A82414"
          align="center"
          reveal="area"
          reach={95}
          softness={0.55}
          dashLength={4}
          dashGap={2.5}
          strokeWidth={1.6}
          lineStyle="dashed"
          selection={true}
          labels={false}
          draggable={!reducedMotion}
          sweep={!reducedMotion}
          speed={0.9}
          clickKick={!reducedMotion}
          intro={reducedMotion ? "none" : "metrics"}
          introDuration={1.1}
          guides={false}
          specks={10}
          className="h-full w-full"
        />

        <button
          type="button"
          onClick={handleCycle}
          title={hintLabel}
          aria-label={`${hintLabel} (${currentWord})`}
          className="absolute -bottom-3.5 right-3 z-20 inline-flex items-center gap-1 rounded-full border border-[var(--accent-crimson)]/40 bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] text-[var(--accent-crimson)] shadow-sm transition-colors hover:bg-[var(--accent-crimson)] hover:text-white cursor-pointer"
        >
          <RefreshCw className="h-2.5 w-2.5" />
          <span>{String(index + 1).padStart(2, "0")}/{String(words.length).padStart(2, "0")}</span>
        </button>
      </span>
    </span>
  );
}

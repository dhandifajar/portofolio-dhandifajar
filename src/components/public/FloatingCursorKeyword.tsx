"use client";

import { useEffect, useRef, useState } from "react";
import TechText from "@/components/reactbits/TechText";

interface FloatingCursorKeywordProps {
  words: string[];
  hintLabel: string;
}

export function FloatingCursorKeyword({
  words,
  hintLabel,
}: FloatingCursorKeywordProps) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const isVisibleRef = useRef(true);
  const isHoveredRef = useRef(false);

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

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { rootMargin: "40px" }
    );
    io.observe(el);

    let timer: number | null = null;
    if (!reducedMotion && words.length > 1) {
      timer = window.setInterval(() => {
        if (isVisibleRef.current && !isHoveredRef.current && !document.hidden) {
          setIndex((prev) => (prev + 1) % words.length);
        }
      }, 3400);
    }

    return () => {
      io.disconnect();
      if (timer !== null) window.clearInterval(timer);
    };
  }, [reducedMotion, words.length]);

  const currentWord = words[index] ?? words[0];

  return (
    <span
      ref={wrapperRef}
      onPointerEnter={() => {
        isHoveredRef.current = true;
      }}
      onPointerLeave={() => {
        isHoveredRef.current = false;
      }}
      title={hintLabel}
      className="relative inline-flex items-center align-baseline"
    >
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
          introDuration={0.9}
          guides={false}
          specks={10}
          className="h-full w-full"
        />
      </span>
    </span>
  );
}
